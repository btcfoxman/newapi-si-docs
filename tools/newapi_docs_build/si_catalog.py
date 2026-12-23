"""Apply the live IAPI model inventory to the seven reference builds."""
import hashlib
import os
import json
from pathlib import Path
import re
import shutil

import requests

BASE = "https://api.iapi.si"
MODELS = "/v1/models"
CHAT = "/v1/chat/completions"
IMAGE = "/v1/images/generations"
EDIT = "/v1/images/edits"
RESPONSES = "/v1/responses"
VIDEO = "/v1/videos"
STATUS = VIDEO + "/{task_id}"
DOWNLOAD = STATUS + "/content"
MESSAGES = "/v1/messages"
MUSIC = "/suno/submit/music"
TRACK = "/suno/fetch/{task_id}"
TIERS = json.loads((Path(__file__).resolve().parents[2] / "sources/si-tiers.json").read_bytes())
ROUTES = {
    MUSIC: ("music","compose","suno-music"),
    TRACK: ("music","track",None),
    MODELS: ("models", "list", None),
    CHAT: ("chat", "send", "openai"),
    IMAGE: ("image", "create", "image-generation"),
    EDIT: ("image", "edit", "image-edit"),
    RESPONSES: ("image", "responses", "openai-response"),
    VIDEO: ("video", "submit", "openai-video"),
    STATUS: ("video", "query", None),
    DOWNLOAD: ("video", "download", None),
}
FIRST = {MUSIC: "sd-music-1.0-preview", CHAT: "gpt-6-sol", IMAGE: "gpt-image-2", EDIT: "gpt-image-2",
         RESPONSES: "gpt-image-2", VIDEO: "sd-2-5", MESSAGES: "claude-sonnet-4-6"}
REFERENCE = {"vidu-q4", "hailuo-2.3"}
IMAGE_URL = "https://docs.iapi.si/public/assets/logo.webp"
LANGS = ["cn", "en", "zh-tw", "fr", "ja", "ru", "vi"]


def labels(lang):
    result = {}
    for line in Path(__file__).with_name("catalog_copy.txt").read_text("utf8").splitlines():
        if line and not line.startswith("#"):
            key, *values = line.split("|")
            result[key] = dict(zip(LANGS, values, strict=True))[lang]
    return result


def inventory(root):
    snapshot = json.loads((root / "sources/si-models.json").read_bytes())
    if os.getenv("IAPI_DOCS_PREVIEW") == "true":
        return snapshot
    try:
        response = requests.get(BASE + "/api/pricing", headers={"Accept-Language": "en"}, timeout=15)
        response.raise_for_status()
    except requests.RequestException:
        print("Catalog unavailable from runner. Using the reviewed public snapshot.")
        return snapshot
    raw = response.json()
    assert raw["success"] and raw["data"]
    active = {item["model_name"]: sorted(item["available_endpoint_types"])
              for item in raw["data"] if item["available"]}
    # Tripo has its own model matrix and is appended after publish_catalog.
    # Check it independently, keeping the base matrix comparison strict.
    from tripo_docs import MODELS as tripo_models
    for name in tripo_models:
        expected = {"tripo-image", "tripo-query", "tripo-multiview" if name == "sd3d-3.0" else "tripo-text"}
        assert set(active.pop(name, ())) == expected, f"Review public Tripo endpoints for {name}"
    assert active == snapshot, "Refresh sources/si-models.json from /api/pricing before publishing"
    return active


def sample(path, name, t):
    body = {"model": name}
    if path in (CHAT, MESSAGES):
        body["messages"] = [{"role": "user", "content": t["ask"]}]
        if path == MESSAGES:
            body["max_tokens"] = 128
    elif path == RESPONSES:
        body.update(input=t["scene"], tools=[{"type": "image_generation"}], stream=False)
    elif path == EDIT:
        body.update(prompt=t["change"], image=IMAGE_URL)
    elif path == IMAGE:
        body.update(prompt=t["scene"])
    elif path == VIDEO:
        body.update(prompt=t["scene"], duration=6 if name == "hailuo-2.3" else 5)
        if name in REFERENCE:
            body["image_urls"] = [IMAGE_URL]
    elif path == MUSIC:
        body["prompt"] = t["melody"]
        if name == "suno_music":
            body["instrumental"] = True
        else:
            body["duration"] = 30
    if name in TIERS:
        body["resolution"] = TIERS[name]["default"]
    if name == "mj-v8.2":
        body["n"] = 4
    return body


def video_spec(name):
    rule = TIERS[name]
    seconds = {"hailuo-2.3":"6 / 10"}.get(
        name, f'{rule["minimum"]}–{rule["maximum"]}')
    return " / ".join(rule["tiers"]), seconds


def examples(active, t):
    cases = {}
    for path, (_, _, endpoint) in ROUTES.items():
        if endpoint:
            names = [n for n in active if endpoint in active[n]]
            assert FIRST[path] in names
            cases[path] = {n: sample(path, n, t) for n in sorted(names, key=lambda n: (n != FIRST[path], n))}
    assert set().union(*cases.values()) == set(active)
    assert set(cases[EDIT]) <= set(cases[IMAGE])
    return cases


def curl(path, body=None):
    route = path.replace("{task_id}", "$TASK_ID")
    lines = [f'curl "{BASE}{route}"', '-H "Authorization: Bearer $IAPI_API_KEY"']
    if path == MESSAGES:
        lines.append("-H 'anthropic-version: 2023-06-01'")
    if body:
        value = json.dumps(body, ensure_ascii=False).replace("'", "'\\''")
        lines.extend(["-H 'Content-Type: application/json'", f"-d '{value}'"])
    if path == DOWNLOAD:
        lines.append("-L -o video.mp4")
    return "```bash\n" + " \\\n  ".join(lines) + "\n```"


def page(file, title, *blocks):
    file.write_text("---\ntitle: " + json.dumps(title, ensure_ascii=False) + "\n---\n\n" +
                    "\n\n".join(blocks).strip() + "\n", encoding="utf8")


def matrix(active, cases, t, links):
    blocks = [t["choose"]]
    for path in (CHAT, IMAGE, VIDEO, MUSIC):
        category, label, _ = ROUTES[path]
        blocks.append(f'## {t[category]} ({len(cases[path])})')
        blocks.append(f'[{t[label]}]({links[path]}) · `POST {path}`')
        if path in (IMAGE, VIDEO):
            blocks.append(t["tiers"])
        if path == IMAGE:
            blocks.append(t["bundle"])
        if path == VIDEO:
            blocks.append(t["meter"] + " " + ", ".join("`" + m + "`" for m,v in TIERS.items() if v["reference"]))
            table = [f'| ID | {t["size"]} | {t["seconds"]} |', '| --- | --- | --- |']
            for name in sorted(cases[path]):
                size, duration = video_spec(name)
                table.append(f"| `{name}`{' *' if name in REFERENCE else ''} | {size} | {duration} |")
            table.append("\n\\* " + t["ref"])
        else:
            table = [f'| ID | {t["api"]} |', '| --- | --- |']
            for name in sorted(cases[path]):
                routes = [p for p in cases if name in cases[p]]
                if path == IMAGE:
                    routes.insert(0, " / ".join(TIERS[name]["tiers"]))
                if "anthropic" in active[name]:
                    routes.append(MESSAGES)
                table.append(f'| `{name}` | ' + " · ".join(f"`{p}`" for p in routes) + " |")
        blocks.append("\n".join(table))
    return blocks


def cli_download(script):
    # Mintlify distributes SKILL.md only. Pin the CLI to the same Git blob
    # as the published package, even if a newer commit lands on main.
    data = script.read_bytes()
    blob = hashlib.sha1(b"blob %d\0" % len(data) + data, usedforsecurity=False).hexdigest()
    digest = hashlib.sha256(data).hexdigest()
    url = f"https://api.github.com/repositories/1481697686/git/blobs/{blob}"
    return ("mkdir -p scripts &&\n"
            f"curl -fsSL -H 'Accept: application/vnd.github.raw+json' {url} -o scripts/{script.name} &&\n"
            f"echo '{digest}  scripts/{script.name}' | shasum -a 256 -c -")


def guides(output, lang, active, cases, t, links):
    folder = output / lang
    api = output / "api-reference" / lang
    index = f'[{t["models"]}](/{lang}/models)'
    key = "```http\nAuthorization: Bearer $IAPI_API_KEY\n```"
    example = {path: curl(path, items[FIRST[path]]) for path, items in cases.items()}
    claude = curl(MESSAGES, sample(MESSAGES, FIRST[MESSAGES], t))
    task = {"id": "task_example", "object": "video", "model": FIRST[VIDEO], "status": "queued"}
    video = [example[VIDEO], "### " + t["result"], "```json\n" + json.dumps(task, indent=2) + "\n```", t["poll"], "```bash\nTASK_ID='your_task_id'\n```", curl(STATUS), curl(DOWNLOAD)]
    image_job = {**cases[RESPONSES][FIRST[RESPONSES]], "background": True}
    image_poll = [t["background"], curl(RESPONSES, image_job), "```bash\nRESPONSE_ID='resp_...'\n```",
                  curl(RESPONSES + "/$RESPONSE_ID")]
    music = [t["suno"], "### Suno", curl(MUSIC, cases[MUSIC]["suno_music"]),
             "### SeedMusic", example[MUSIC], t["receipt"], "```bash\nTASK_ID='your_task_id'\n```", curl(TRACK)]
    sections = [f'### [{t[label]}]({links[path]})\n\n`{path}`'
                for path, (_, label, _) in ROUTES.items()]
    page(folder / "models.mdx", t["models"], *matrix(active, cases, t, links))
    page(folder / "overview.mdx", "IAPI", index, *sections)
    page(api / "conventions.mdx", t["rules"], t["access"], key, t["choose"], curl(MODELS), index,
         f'## {t["example"]}', example[CHAT], t["retry"])
    for dest in (folder, api):
        page(dest / "quickstart.mdx", t["start"], t["access"], t["first"], curl(MODELS),
             "## " + t["chat"], example[CHAT], "## " + t["image"], example[IMAGE],
             "## " + t["video"], *video, "## " + t["music"], *music, index)
        page(dest / "online-debug.mdx", t["debug"], t["try"],
             *[f'[{t[ROUTES[p][1]]}]({links[p]})' for p in cases], t["retry"])
        page(dest / "ai-codegen.mdx", t["example"], index, "## OpenAI", example[CHAT],
             "## Anthropic Messages", claude, "## " + t["edit"], example[EDIT],
             "## Responses", *image_poll, "## " + t["video"], *video)
    page(folder / "multi-format.mdx", t["format"], index, "## Chat Completions", example[CHAT],
         "## Anthropic Messages", claude, "## " + t["edit"], example[EDIT],
         "## " + t["video"], t["ref"], curl(VIDEO, cases[VIDEO]["vidu-q4"]), t["poll"])
    page(folder / "base-spec.mdx", t["rules"], "`https://api.iapi.si`", key, t["choose"], t["retry"])
    page(folder / "security.mdx", "API Key", t["access"], key, t["secure"])
    errors = folder / "error-codes.mdx"
    errors.write_text(errors.read_text("utf8").rstrip() + "\n\n" + t["retry"] + "\n", encoding="utf8")
    for tool in ("Cursor", "Windsurf"):
        page(folder / f"tools-{tool.lower()}.mdx", tool, t["access"],
             "```text\nBase URL  https://api.iapi.si/v1\nModel     gpt-6-sol\n```", index)
    page(folder / "tools-claude-code.mdx", "Claude Code", t["access"],
         '```bash\nexport ANTHROPIC_BASE_URL=https://api.iapi.si\nexport ANTHROPIC_AUTH_TOKEN="$IAPI_API_KEY"\n'
         'claude --model claude-sonnet-4-6\n```', "## POST /v1/messages", claude)
    for language, code in SDK.items():
        page(folder / f"sdk-{language}.mdx", {"nodejs": "Node.js", "python": "Python", "go": "Go"}[language],
             t["access"], code.replace("PROMPT", json.dumps(t["ask"], ensure_ascii=False)), index)
    skills = folder / "skills"
    install = "```bash\nnpx skills add https://docs.iapi.si --skill iapi-image iapi-video\n```"
    page(skills / "overview.mdx", "IAPI Skills",
         f'[{t["start"]}](/{lang}/skills/quickstart) · [{t["verify"]}](/{lang}/skills/agent-install)',
         f'[`iapi-image`](/{lang}/skills/image) · {t["create"]} · {t["edit"]}',
         f'[`iapi-video`](/{lang}/skills/video) · {t["submit"]} · {t["query"]} · {t["download"]}')
    page(skills / "quickstart.mdx", t["start"], "Node.js 18+", t["access"], install, t["secure"],
         f'[{t["verify"]}](/{lang}/skills/agent-install)')
    checks = []
    for slug in ("iapi-image", "iapi-video"):
        script = output / ".mintlify/skills" / slug / "scripts" / f"{slug}.mjs"
        checks.append(f"## {slug}\n\n```bash\n{cli_download(script)} &&\nnode scripts/{script.name} models\n```")
    page(skills / "agent-install.mdx", t["verify"], t["check"], *checks, index)
    for kind, path, cmd in [("image", IMAGE, "generate"), ("video", VIDEO, "sora-create")]:
        data = json.dumps(cases[path][FIRST[path]], ensure_ascii=False, indent=2)
        page(skills / (kind + ".mdx"), t[kind], f'[{t["verify"]}](/{lang}/skills/agent-install)', t["files"],
             f"```json\n{data}\n```", f"```bash\nnode scripts/iapi-{kind}.mjs {cmd} --json request.json\n```",
             t["poll"] if path == VIDEO else index,
             "```bash\nnode scripts/iapi-video.mjs sora-status --id \"$TASK_ID\"\n"
             "node scripts/iapi-video.mjs sora-content --id \"$TASK_ID\" --out video.mp4\n```"
             if path == VIDEO else f'[{t["edit"]}]({links[EDIT]})')
    (skills / "music.mdx").unlink()

SDK = {
    "python": '''```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["IAPI_API_KEY"], base_url="https://api.iapi.si/v1")
result = client.chat.completions.create(
    model="gpt-6-sol",
    messages=[{"role": "user", "content": PROMPT}],
)
print(result.choices[0].message.content)
```''',
    "nodejs": '''```javascript
import OpenAI from "openai"

const client = new OpenAI({
  apiKey: process.env.IAPI_API_KEY,
  baseURL: "https://api.iapi.si/v1",
})
const result = await client.chat.completions.create({
  model: "gpt-6-sol",
  messages: [{role: "user", content: PROMPT}],
})
console.log(result.choices[0].message.content)
```''',
    "go": '''```go
package main

import (
    "bytes"
    "encoding/json"
    "io"
    "log"
    "net/http"
    "os"
)

func main() {
    data, err := json.Marshal(map[string]any{
        "model": "gpt-6-sol",
        "messages": []map[string]string{{"role": "user", "content": PROMPT}},
    })
    if err != nil { log.Fatal(err) }
    req, err := http.NewRequest("POST", "https://api.iapi.si/v1/chat/completions", bytes.NewReader(data))
    if err != nil { log.Fatal(err) }
    req.Header.Set("Authorization", "Bearer "+os.Getenv("IAPI_API_KEY"))
    req.Header.Set("Content-Type", "application/json")
    res, err := http.DefaultClient.Do(req)
    if err != nil { log.Fatal(err) }
    defer res.Body.Close()
    if res.StatusCode != 200 { log.Fatal(res.Status) }
    if _, err = io.Copy(os.Stdout, res.Body); err != nil { log.Fatal(err) }
}
```''',
}

# Retain request/response shapes and all reference operation IDs. Replace model
# selections and samples only after validating the original inventory.
OLD_COPY = re.compile(
    r"compatib|kompatib|совместим|tương thích|兼容|相容|互換|legacy|"
    r"\b(?:gpt|dall-e|veo|sora|gemini|suno|seedance|seedream|nano-banana|kolors|"
    r"vidu|happyhorse|happywan|kling|magi|wan-|sd-|claude-|muse-|hailuo|minimax|grok-|doubao)", re.I)


def clean_schema(value):
    if isinstance(value, list):
        for item in value:
            clean_schema(item)
    elif isinstance(value, dict):
        for key, item in list(value.items()):
            if key in ("example", "examples", "x-doc-source", "x-doc-drift-summary") or key.startswith("x-drift-"):
                del value[key]
            elif key == "description" and isinstance(item, str) and (len(item) > 210 or OLD_COPY.search(item)):
                del value[key]
            elif key == "default" and isinstance(item, str) and OLD_COPY.search(item):
                del value[key]
            elif key == "enum" and isinstance(item, list) and any(OLD_COPY.search(str(v)) for v in item):
                del value[key]
            else:
                clean_schema(item)


def publish_reference(output, lang, spec, active, cases, t, navigation):
    clean_schema(spec)
    spec["info"] = {"title": "IAPI", "version": spec["info"]["version"]}
    spec["servers"] = [{"url": BASE}]
    groups = {}
    links = {}
    for path, methods in spec["paths"].items():
        for method, op in methods.items():
            if not isinstance(op, dict) or ("operationId" not in op and path not in (MUSIC, TRACK)):
                continue
            route = op["x-mint"]["href"]
            endpoint = output / (route.lstrip("/") + ".mdx")
            assert endpoint.exists(), route
            for status, response in op["responses"].items():
                if "$ref" not in response:
                    response.setdefault("description", "HTTP " + status)
            if path not in ROUTES:
                op.update(summary=method.upper() + " " + path, description=t["hidden"], tags=["IAPI"])
                page(endpoint, op["summary"], t["hidden"], f'[{t["models"]}](/{lang}/models)')
                continue
            category, title, _ = ROUTES[path]
            links[path] = route
            groups.setdefault(category, []).append(route.lstrip("/"))
            op.update(summary=t[title], tags=[t[category]])
            op["description"] = t["poll"] if path in (VIDEO, STATUS, DOWNLOAD) else t["choose"]
            if path in (VIDEO, STATUS):
                example = {"id": "task_example", "model": FIRST[VIDEO], "object": "video",
                           "status": "queued" if path == VIDEO else "in_progress"}
                op["responses"]["200"]["content"]["application/json"]["example"] = example
            if path == VIDEO:
                op["description"] += "\n\n" + ", ".join(sorted(REFERENCE)) + " — " + t["ref"]
            if path in (MUSIC, TRACK):
                op["description"] = (t["suno"] + "\n\n" if path == MUSIC else "") + t["receipt"]
                content = op["responses"]["200"]["content"]["application/json"]
                content["example"] = {"code":"success","message":"","data":"task_example" if path == MUSIC else
                    {"task_id":"task_example","status":"SUCCESS","data":[{"audio_url":"https://example.org/music.mp3"}]}}
            if path == EDIT:
                op["description"] = t["ref"]
            endpoint.write_text("---\ntitle: " + json.dumps(t[title], ensure_ascii=False) +
                                f'\nopenapi: "/api-reference/{lang}/openapi.json {method.upper()} {path}"\n'
                                'generated: true\n---\n', encoding="utf8")
            for content_type, entry in op.get("requestBody", {}).get("content", {}).items():
                schema = entry["schema"]
                if "$ref" in schema:
                    schema = spec["components"]["schemas"][schema["$ref"].split("/")[-1]]
                if path == MUSIC:
                    entry["schema"] = schema = {"type":"object","required":["model"],"anyOf":[{"required":["prompt"]},{"required":["customMode","title","lyrics"]}],"properties":{
                        "model":{"type":"string"},"prompt":{"type":"string","minLength":1,"maxLength":4000},
                        "instrumental":{"type":"boolean"},"customMode":{"type":"boolean"},
                        "title":{"type":"string","maxLength":80},"tags":{"type":"string","maxLength":1000},
                        "lyrics":{"type":"string","maxLength":5000},
                        "duration":{"type":"integer","minimum":30,"maximum":360}}}
                if schema.get("x-muse2-models"):
                    # Keep the individual Muse 2 variants alongside the shared video schema.
                    schema = schema["anyOf"][0]["allOf"][0]
                    if "$ref" in schema:
                        schema = spec["components"]["schemas"][schema["$ref"].split("/")[-1]]
                fields = schema["properties"]
                if path in (IMAGE, EDIT, VIDEO, RESPONSES):
                    fields["resolution"] = {"type":"string","description":t["tiers"],
                                            "enum":sorted({r for m in cases[path] for r in TIERS[m]["tiers"]})}
                if path == RESPONSES:
                    fields["background"] = {"type":"boolean","default":False,"description":t["background"]}
                if path in (IMAGE,EDIT,RESPONSES):
                    fields["n"] = {"type":"integer","enum":[1,4],"description":t["bundle"]}
                if path == VIDEO:
                    fields["audio_urls"] = {"type":"array","items":{"type":"string","format":"uri"}}
                    fields["input_video_seconds"] = {"type":"number","description":t["meter"]}
                fields["model"].update(enum=list(cases[path]), example=FIRST[path])
                if path == VIDEO:
                    fields["image_urls"] = {"type": "array", "items": {"type": "string", "format": "uri"}}
                    fields["video_urls"] = {"type": "array", "items": {"type": "string", "format": "uri"}}
                    fields["duration"] = {"type": "integer", "description": t["seconds"]}
                if content_type == "application/json":
                    if path == EDIT:
                        fields["image"] = {"type": "string", "format": "uri"}
                    entry["examples"] = {name: {"summary": name, "value": body}
                                         for name, body in cases[path].items()}
    assert links.keys() == ROUTES.keys()
    tabs = navigation["tabs"]
    tabs[0]["groups"] = [tabs[0]["groups"][0]] + [
        {"group": t[k], "pages": groups[k]} for k in ("models", "chat", "image", "video", "music")]
    for tab in tabs:
        for group in tab["groups"]:
            group["pages"] = [p for p in group["pages"] if not p.endswith("/skills/music")]
    spec["tags"] = [{"name": t[k]} for k in groups] + [{"name": "IAPI"}]
    guides(output, lang, active, cases, t, links)


def publish_catalog(root, output, config):
    active = inventory(root)
    shutil.rmtree(output / ".mintlify/skills/newapi-music")
    for family in ("image", "video"):
        package = output / f".mintlify/skills/newapi-{family}"
        directory = package.rename(package.with_name(f"iapi-{family}"))
        script = directory / f"scripts/newapi-{family}.mjs"
        script = script.rename(script.with_name(f"iapi-{family}.mjs"))
        prune_skill(directory, script)
        commands = cli_download(script)
        with (directory / "SKILL.md").open("a", encoding="utf8") as skill:
            skill.write("\n## CLI setup\n\nIf the scripts directory is missing, run this in the skill directory. "
                        "Verify the checksum before running the CLI.\n\n```bash\n" + commands + "\n```\n")
    for navigation in config["navigation"]["languages"]:
        lang = navigation["language"].replace("zh-Hant", "zh-tw")
        t = labels(lang)
        cases = examples(active, t)
        file = output / "api-reference" / lang / "openapi.json"
        spec = json.loads(file.read_bytes())
        publish_reference(output, lang, spec, active, cases, t, navigation)
        for response in spec["components"]["responses"].values():
            response.setdefault("description", "HTTP")
        file.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
        declared = set()
        for path, (_, _, endpoint) in ROUTES.items():
            if not endpoint:
                continue
            entry = spec["paths"][path]["post"]["requestBody"]["content"]["application/json"]
            requests_by_model = entry["examples"]
            allowed = {name for name, endpoints in active.items() if endpoint in endpoints}
            assert requests_by_model.keys() == allowed, (lang, path)
            for name, example in requests_by_model.items():
                body = example["value"]
                assert body["model"] == name
                if path == MUSIC:
                    assert ("duration" in body) == (name == "sd-music-1.0-preview")
                if name in REFERENCE:
                    assert body["image_urls"]
                if path == VIDEO:
                    assert body["resolution"] in TIERS[name]["tiers"]
                    assert type(body["duration"]) is int and body["duration"] > 0
            declared.update(allowed)
        matrix_text = (output / lang / "models.mdx").read_text("utf8")
        published = re.findall(r"^\| `([^`]+)`", matrix_text, re.M)
        assert len(published) == len(active) and set(published) == declared == set(active)
        print(f"{lang} · {len(active)} models · {sum(map(len, cases.values()))} examples")
    # The debugging bundle uses the same cases. Drop legacy model selectors,
    # upstream metadata and inactive operations.
    bundle = output / "test_docs.data.js"
    data = json.loads(bundle.read_text("utf8").split("=", 1)[1].strip().rstrip(";"))
    t = labels("en")
    cases = examples(active, t)
    data["OPS"] = [o for o in data["OPS"] if o["path"] in ROUTES]
    for op in data["OPS"]:
        path = op["path"]
        category, title, _ = ROUTES[path]
        clean_schema(op)
        op.update(summary=t[title], tags=[t[category]], description=t["choose"],
                  supported_models=list(cases.get(path, {})), interface_extension={},
                  default_cases=[{"__body": v} for v in cases.get(path, {}).values()] or [{}])
        for key in ("header_params", "query_params", "path_params", "body_params"):
            for param in op[key]:
                param.pop("description", None)
                if param["name"] == "model":
                    param["enum"] = op["supported_models"]
    bundle.write_text("window.TEST_DOCS_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf8")
    return list(active)


def prune_skill(directory, script):
    text = script.read_text("utf8")
    prefix, table = text.split("const COMMANDS = ", 1)
    original, suffix = table.split(";\nconst SLUG", 1)
    commands = {key: value for key, value in json.loads(original).items() if value["path"] in ROUTES}
    script.write_text(prefix + "const COMMANDS = " + json.dumps(commands, indent=2) + ";\nconst SLUG" + suffix, encoding="utf8")
    skill = directory / "SKILL.md"
    lines = []
    for line in skill.read_text("utf8").splitlines():
        match = re.match(r"- `([a-z-]+)`:", line)
        if match and match[1] not in commands:
            continue
        lines.append(line.replace("Sora-compatible and Seedance-compatible video generation", "video generation")
                     .replace("Sora-compatible ", "").replace("a IAPI API key", "an IAPI key"))
    skill.write_text("\n".join(lines) + "\n", encoding="utf8")
