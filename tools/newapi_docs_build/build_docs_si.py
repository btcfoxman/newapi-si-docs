"""Run the complete reference build_docs pipeline, then apply IAPI branding."""
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys

from si_catalog import publish_catalog

LANGUAGES = ['cn', 'en', 'zh-tw', 'fr', 'ja', 'ru', 'vi']
GENERATED_DIRS = LANGUAGES + ['api-reference', 'public', '.mintlify']
METHODS = {'get', 'post', 'put', 'patch', 'delete', 'head', 'options'}


def brand(text):
    replacements = {
        'NewAPIs': 'IAPI', 'NEWAPIS': 'IAPI',
        'https://www.newapi.si': 'https://iapi.si',
        'https://api.newapi.si': 'https://api.iapi.si',
        'docs.newapi.si': 'docs.iapi.si',
        'https://docs.aiid.edu.kg': 'https://docs.iapi.si',
        'https://api.aiid.edu.kg': 'https://api.iapi.si',
        'https://aiid.edu.kg/console': 'https://iapi.si/dashboard/overview',
        'https://aiid.edu.kg/register': 'https://iapi.si/sign-up',
        'https://aiid.edu.kg': 'https://iapi.si',
        'mailto:support@aiid.edu.kg': 'https://iapi.si/about',
        'OverseasAPI': 'IAPI', 'Overseas API': 'IAPI',
        '出海营': 'IAPI', '出海營': 'IAPI',
    }
    for before, after in replacements.items():
        text = text.replace(before, after)
    return re.sub(r'(?<![A-Za-z0-9_])NewAPI(?![A-Za-z0-9_])', 'IAPI', text)


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')


def operations(spec):
    return sorted(method.upper()+' '+path for path,item in spec['paths'].items() for method in item if method in METHODS)


def build(root: Path):
    if os.environ.get('GITHUB_ACTIONS') != 'true':
        raise SystemExit('Generation is restricted to the GitHub Actions runner.')
    manifest = read_json(root/'sources/reference-manifest.json')
    for name, expected in manifest['files'].items():
        # Translation caches are incremental outputs, not immutable inputs.
        if name.startswith('sources/translation-cache/'):
            continue
        assert hashlib.sha256((root/name).read_bytes().replace(b'\r\n',b'\n')).hexdigest() == expected, 'Reference source changed without capture: '+name
    workspace = root/'.build/reference'
    output = root/'.build/site'
    for target in [workspace, output]:
        assert target.resolve().is_relative_to((root/'.build').resolve())
        if target.exists():
            shutil.rmtree(target)
    shutil.copytree(root/'sources/reference-root', workspace)
    generator = workspace/'tools/newapi_docs_build'
    shutil.copytree(root/'tools/newapi_docs_build', generator, dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns('__pycache__', '*.pyc', 'build_docs_si.py'))
    for name in ['i18n_cache_openapi.json', 'i18n_cache_pages.json']:
        target = generator/'.generated'/name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(root/'sources/translation-cache'/name, target)
    output.mkdir(parents=True)
    # The original pipeline retains these hand-maintained guides in its output
    # tree. Seed them before generation so clean CI builds preserve that behavior.
    shutil.copytree(root/'sources/reference-pages', output, dirs_exist_ok=True)
    print('Running the complete reference build_docs.py pipeline', flush=True)
    subprocess.run([sys.executable, str(generator/'run_reference_si.py'), '--output', str(output)],
                   cwd=workspace, check=True)
    baseline = read_json(generator/'.generated/si-original-contract.json')
    assert operations(baseline) == manifest['operations'], 'Reference interface inventory drifted; review the original build_docs sources before publication.'
    cn = read_json(output/'api-reference/cn/openapi.json')
    assert operations(cn) == manifest['operations'], 'Presentation edits changed the interface inventory'
    for page in manifest['guide_pages'] + manifest['api_overview_pages']:
        assert (output/page).exists(), 'Missing reference page: '+page
    for lang in LANGUAGES:
        spec = read_json(output/f'api-reference/{lang}/openapi.json')
        assert operations(spec) == manifest['operations'], 'Translated interface inventory differs: '+lang
    # Brand generated content after translation so the existing fine-grained
    # caches remain useful and the reference generators stay unchanged.
    for path in output.rglob('*'):
        if path.is_file() and path.suffix in {'.mdx', '.md', '.json', '.mjs', '.js', '.css'}:
            text = brand(path.read_text(encoding='utf-8'))
            if 'skills' in path.relative_to(output).parts:
                text = text.replace('newapi-', 'iapi-').replace('NEWAPI_', 'IAPI_')
            path.write_text(text, encoding='utf-8')
    shutil.copytree(root/'sources/assets', output/'public/assets', dirs_exist_ok=True)
    config = read_json(output/'docs.json')
    config['name'] = 'IAPI'
    config['description'] = 'IAPI documentation'
    config['favicon'] = {'light':'/public/assets/logo.webp', 'dark':'/public/assets/logo.webp'}
    config['logo'] = {'light':'/public/assets/logo.webp', 'dark':'/public/assets/logo.webp'}
    config['seo'] = {'metatags':{'canonical':'https://docs.iapi.si'}}
    config['navigation']['languages'].sort(key=lambda item: item['language'] != 'en')
    languages = config['navigation']['languages']
    assert {item['language'] for item in languages} == {'en', 'cn', 'zh-Hant', 'fr', 'ja', 'ru', 'vi'}
    assert languages[0]['tabs'][0]['groups'][0]['pages'][0] == 'api-reference/en/conventions'
    for language in languages:
        socials = language.setdefault('footer', {}).setdefault('socials', {})
        socials['telegram'] = 'https://t.me/iapi_si'
    bundle = (generator/'test_docs.data.js').read_text(encoding='utf-8-sig')
    (output/'test_docs.data.js').write_text(brand(bundle),encoding='utf-8')
    models = publish_catalog(root, output, config)
    write_json(output/'docs.json', config)
    from tripo_docs import publish
    publish(output)
    models = sorted(set(models) | {"sd3d-3.0", "tripo-p2", "tripo-v3.1", "hyper-rodin-2.5"})
    for family in ('image', 'video'):
        slug = 'iapi-' + family
        package = output/'.mintlify/skills'/slug
        assert f'name: {slug}' in (package/'SKILL.md').read_text(encoding='utf-8')
        script = package/'scripts'/f'{slug}.mjs'
        help_text = subprocess.run(['node', str(script), 'help'], check=True, capture_output=True, text=True)
        assert script.name in help_text.stderr + help_text.stdout
    for lang in LANGUAGES:
        assert operations(read_json(output/f'api-reference/{lang}/openapi.json')) == sorted(manifest['operations'] + manifest['tripo_operations'])
    for path in output.rglob('*'):
        if path.is_file() and path.suffix in {'.mdx','.md','.json','.mjs','.js'}:
            text = path.read_text(encoding='utf-8')
            if 'skills' in path.relative_to(output).parts:
                assert 'newapi' not in (str(path.relative_to(output)) + text).lower(), path
            for forbidden in ['aiid.edu.kg','OverseasAPI','NewAPIs','docs.newapi.si','api.newapi.si','www.newapi.si','119.29.24.33','/data/docker','[[KEEP_']:
                assert forbidden not in text, f'Invalid public output: {path.relative_to(output)} / {forbidden}'
    # Publish only the completed output; old source-independent pages disappear
    # together, including interfaces introduced by the previous SI exporter.
    for name in GENERATED_DIRS:
        target = root/name
        assert target.resolve().parent == root.resolve()
        if target.exists():
            shutil.rmtree(target)
        if (output/name).exists():
            shutil.copytree(output/name,target)
    for name in ['docs.json','style.css','test_docs.data.js']:
        shutil.copyfile(output/name,root/name)
    for name in ['i18n_cache_openapi.json','i18n_cache_pages.json']:
        shutil.copyfile(generator/'.generated'/name,root/'sources/translation-cache'/name)
    summary = read_json(generator/'.generated/build_summary.json')
    write_json(root/'build-info.json', {
        'source_generator':'tools/newapi_docs_build/build_docs.py',
        'reference_manifest_sha256':hashlib.sha256((root/'sources/reference-manifest.json').read_bytes()).hexdigest(),
        'languages':LANGUAGES, 'operations':sorted(manifest['operations'] + manifest['tripo_operations']),
        'endpoint_pages':summary['api_reference_pages']['page_count'],
        'reference_guide_pages':len(manifest['guide_pages']),
        'interface_inventory_match':True, 'available_models':models,
    })
    print(f"Preserved all {len(manifest['operations'])} reference operations and {len(manifest['guide_pages'])} CN guide pages",flush=True)
