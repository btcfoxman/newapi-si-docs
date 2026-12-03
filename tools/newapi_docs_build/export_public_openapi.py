"""Export the public relay contract from the selected newapi-si revision."""
import copy
import json
import re
from pathlib import Path

METHODS = {'get', 'post', 'put', 'patch', 'delete', 'head', 'options'}
PREFIXES = ('/v1/', '/v1beta/', '/kling/', '/jimeng/')


def clean(value):
    if isinstance(value, dict):
        return {k: clean(v) for k, v in value.items()
                if not k.startswith('x-apifox') and k not in ('x-run-in-apifox',)}
    if isinstance(value, list):
        return [clean(v) for v in value]
    return value


def export(source: Path):
    raw = json.loads((source / 'docs/openapi/relay.json').read_text(encoding='utf-8'))
    spec = clean(copy.deepcopy(raw))
    spec['info'] = {'title': 'NewAPIs API', 'version': raw['info']['version'],
                    'description': 'NewAPIs 公共 API。接口能力取决于所选模型与账户权限，实际可用模型请查询 `/v1/models`。',
                    'license': {'name': 'AGPL-3.0', 'url': 'https://github.com/QuantumNous/new-api/blob/main/LICENSE'}}
    spec['servers'] = [{'url': 'https://api.newapi.si', 'description': 'NewAPIs'}]
    spec['paths'] = {}
    for path, item in raw['paths'].items():
        if not path.startswith(PREFIXES):
            continue
        operations = {}
        for method, op in item.items():
            if method not in METHODS or not isinstance(op, dict):
                continue
            if '未实现' in str(op.get('tags', [])) or '未实现' in op.get('summary', ''):
                continue
            operations[method] = clean(copy.deepcopy(op))
            operations[method]['summary'] = op.get('summary', '').strip()
        if operations:
            spec['paths'][path] = operations
    # These routes are generic public protocols, not limited to the example model.
    for path, title in [('/v1/images/generations', '生成图像'), ('/v1/images/edits', '编辑图像')]:
        spec['paths'][path]['post']['summary'] = title
        spec['paths'][path]['post']['tags'] = ['图像']
    spec['paths']['/v1beta/models/{model}:generateContent']['post']['summary'] = 'Gemini 内容生成'
    tags = sorted({tag for item in spec['paths'].values() for op in item.values() for tag in op.get('tags', [])})
    spec['tags'] = [{'name': tag} for tag in tags]
    # Remove unused schemas, including schemas for unimplemented Files/Fine-tunes.
    used = set()
    def visit(obj):
        if isinstance(obj, dict):
            ref = obj.get('$ref', '')
            if ref.startswith('#/components/schemas/'):
                name = ref.split('/')[-1]
                if name not in used:
                    used.add(name)
                    visit(spec['components']['schemas'][name])
            for value in obj.values():
                visit(value)
        elif isinstance(obj, list):
            for value in obj:
                visit(value)
    visit(spec['paths'])
    spec['components']['schemas'] = {k: v for k, v in spec['components'].get('schemas', {}).items() if k in used}
    # Apifox exports management-only and nonstandard "combination" schemes in
    # the relay file. Keep only authentication actually used by public routes.
    used_security = {name for entry in spec.get('security', []) for name in entry}
    for item in spec['paths'].values():
        for op in item.values():
            used_security.update(name for entry in op.get('security', []) for name in entry)
    spec['components']['securitySchemes'] = {
        name: scheme for name, scheme in spec['components'].get('securitySchemes', {}).items()
        if name in used_security
    }
    return spec
