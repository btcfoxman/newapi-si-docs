"""Adaptation of the existing build_docs pipeline, isolated from new-api-docs."""
from concurrent.futures import ThreadPoolExecutor
from collections import defaultdict
import json
from pathlib import Path
import shutil
import subprocess

from common import read_json, write_json
from export_public_openapi import export, METHODS
from gen_i18n_pages import generate_i18n_pages
from translate_openapi_display_text import translate_openapi_display_text
from gen_openapi_pages import generate_api_reference_pages
from gen_index import generate as generate_index
from gen_test_docs_html import generate_test_docs_html
from translation_runtime import BatchTranslator

LANGUAGES = ['cn', 'en', 'zh-tw', 'fr', 'ja', 'ru', 'vi']


class Collector:
    """Batch existing per-text translation calls without changing their cache keys."""
    def __init__(self):
        self.groups = defaultdict(dict)

    def translate_texts(self, texts, target_language, domain='docs', context=None, **kwargs):
        group = self.groups[(target_language, domain)]
        for text in texts:
            group[text] = context or {}
        return texts

    def save_cache(self):
        pass


def translate_language(root, lang):
    print(f'Translating {lang}', flush=True)
    cache_root = root / 'sources/translation-cache'
    seed = {'version': 1, 'items': {}}
    for cache in sorted(cache_root.glob('*.json')):
        seed['items'].update(read_json(cache).get('items', {}))
    cache_path = root / '.build' / f'cache-{lang}.json'
    write_json(cache_path, seed)
    translator = BatchTranslator.from_env_or_args(cache_path, timeout=180, max_retries=2,
                                                   batch_max_items=32, batch_max_chars=7500,
                                                   allow_cache_only=True)
    cn_spec = root / 'api-reference/cn/openapi.json'
    collector = Collector()
    # First pass collects exact masked strings; second pass consumes the cache.
    translate_openapi_display_text(cn_spec, root, collector, [lang])
    generate_i18n_pages(root, collector, [lang])
    for (target, domain), texts in collector.groups.items():
        translator.translate_texts(list(texts), target_language=target, domain=domain,
                                   context={'format': 'NewAPIs developer documentation', 'lang_path': lang})
    translate_openapi_display_text(cn_spec, root, translator, [lang])
    generate_i18n_pages(root, translator, [lang])
    print(f'Completed {lang}', flush=True)
    return translator.cache['items']


def validate(root, spec, manifest):
    operations = {(method, path) for path, item in spec['paths'].items() for method in item if method in METHODS}
    assert operations, 'Empty public API'
    for lang in LANGUAGES:
        translated = read_json(root / f'api-reference/{lang}/openapi.json')
        actual = {(method, path) for path, item in translated['paths'].items() for method in item if method in METHODS}
        assert actual == operations, f'Translation changed API contract: {lang}'
        assert manifest['languages'][lang]['page_count'] == len(operations)
        tag_names = {tag['name'] for tag in translated['tags']}
        for item in translated['paths'].values():
            for op in item.values():
                assert set(op['tags']) <= tag_names
    def check_nav(node):
        if isinstance(node, dict):
            for key, value in node.items():
                if key == 'pages':
                    for page in value:
                        if isinstance(page, str):
                            assert (root / (page + '.mdx')).is_file(), page
                check_nav(value)
        elif isinstance(node, list):
            for value in node:
                check_nav(value)
    check_nav(read_json(root / 'docs.json'))
    for base in [root / lang for lang in LANGUAGES] + [root / 'api-reference']:
        for path in base.rglob('*'):
            if path.suffix not in {'.mdx', '.json'}:
                continue
            text = path.read_text(encoding='utf-8')
            for forbidden in ['aiid.edu.kg', 'OverseasAPI', '119.29.24.33', '/data/docker', '[[KEEP_', 'sk-live-', 'http://localhost']:
                assert forbidden not in text, f'Invalid public content: {path.relative_to(root)} / {forbidden}'
    assert '119.29.24.33' not in (root / 'test_docs.data.js').read_text(encoding='utf-8-sig')
    print(f'Validated {len(operations)} operations in {len(LANGUAGES)} languages', flush=True)


def build(root: Path, source: Path):
    spec = export(source)
    # Delete only known generated directories, with explicit workspace containment.
    for name in LANGUAGES + ['api-reference', 'public']:
        target = (root / name).resolve()
        assert target.parent == root.resolve()
        if target.exists():
            shutil.rmtree(target)
    shutil.copytree(root / 'sources/cn', root / 'cn')
    shutil.copytree(root / 'sources/api-reference/cn', root / 'api-reference/cn')
    shutil.copytree(root / 'sources/assets', root / 'public/assets')
    shutil.copyfile(root / 'sources/style.css', root / 'style.css')
    write_json(root / 'api-reference/cn/openapi.json', spec)
    with ThreadPoolExecutor(max_workers=6) as pool:
        caches = list(pool.map(lambda lang: translate_language(root, lang), LANGUAGES[1:]))
    combined = {'version': 1, 'items': {}}
    for items in caches:
        combined['items'].update(items)
    write_json(root / 'sources/translation-cache/si.json', combined)
    manifest = generate_api_reference_pages(root, LANGUAGES, root / '.build')
    generate_index(root)
    generate_test_docs_html(spec, root / 'test_docs.data.js')
    validate(root, spec, manifest)
    sha = subprocess.check_output(['git', '-C', str(source), 'rev-parse', 'HEAD'], text=True).strip()
    write_json(root / 'build-info.json', {'source_repository': 'btcfoxman/newapi-si', 'source_sha': sha,
                                        'languages': LANGUAGES, 'endpoint_pages': manifest['page_count']})
    print('Generated source revision: ' + sha, flush=True)
