---
name: iapi-video
description: Create and query video generation tasks with IAPI.
license: Proprietary
compatibility: Requires Node.js 18+ and an IAPI key.
metadata:
  author: IAPI
  version: "1.0.0"
---

# IAPI Video

Use this skill when the user asks to create or inspect IAPI video tasks.

## Configuration

- Read the API key only from `IAPI_API_KEY`.
- Read the base URL from `IAPI_BASE_URL`; default to `https://api.iapi.si`.
- Discover models through `/v1/models`; do not rely on a hardcoded model list.
- Never print the API key, full base64 media, or binary payloads.

## Commands

- `models`: List available models. Calls `GET /v1/models`.
- `sora-create`: Create a video task. Calls `POST /v1/videos`.
- `sora-status`: Query a video task. Calls `GET /v1/videos/{task_id}`.
- `sora-content`: Download completed video content. Calls `GET /v1/videos/{task_id}/content`.

```bash
node scripts/iapi-video.mjs <command> [options]
```

Use `--json request.json` for request bodies and `--id <task_id>` for status commands. Creation and status checks are separate operations. Before a billable request, confirm cost-sensitive parameters with the user. Full documentation: https://docs.iapi.si.

## CLI setup

If the scripts directory is missing, run this in the skill directory. Verify the checksum before running the CLI.

```bash
mkdir -p scripts &&
curl -fsSL -H 'Accept: application/vnd.github.raw+json' https://api.github.com/repositories/1481697686/git/blobs/aa6c30536e139802e0f14520dd4e9b98c0929c90 -o scripts/iapi-video.mjs &&
echo 'ca317770ba2b17ff0566321b7ebaa8469e8aedb4b47942a813ae44f096aa1395  scripts/iapi-video.mjs' | shasum -a 256 -c -
```
