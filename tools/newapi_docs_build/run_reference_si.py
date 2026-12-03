"""Invoke the unmodified reference orchestrator with presentation-only hooks."""
import copy
import json
import re
from pathlib import Path
import build_docs


def concise_description(text):
    # Preserve code fences and examples byte-for-byte. Remove only redundant
    # prose about old wrapper aliases; the corresponding schema fields remain.
    parts = re.split(r'(```[\s\S]*?```)', text)
    for index in range(0,len(parts),2):
        value = parts[index]
        value = re.sub(r'旧信封仍兼容：[^。\n]*。', '', value)
        value = re.sub(r'旧\s+`?contents/settings/options`?\s*信封仅作兼容。', '', value)
        value = re.sub(r'旧\s+与\s+`model_name`\s*模式仍是历史兼容接口。', '', value)
        parts[index] = re.sub(r'\n{3,}','\n\n',value)
    return ''.join(parts)


def presentation(obj):
    if isinstance(obj,dict):
        return {key:concise_description(value) if key=='description' and isinstance(value,str) else presentation(value) for key,value in obj.items()}
    if isinstance(obj,list):
        return [presentation(value) for value in obj]
    return obj


def contract_without_descriptions(obj):
    if isinstance(obj,dict):
        return {key:contract_without_descriptions(value) for key,value in obj.items() if key!='description'}
    if isinstance(obj,list):
        return [contract_without_descriptions(value) for value in obj]
    return obj


original_export = build_docs.export_public_openapi
original_guides = build_docs.gen_cn_docs_pages


def export_with_presentation(**kwargs):
    baseline = original_export(**kwargs)
    snapshot = Path(__file__).parent/'.generated/si-original-contract.json'
    snapshot.write_text(json.dumps(baseline,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    result = presentation(copy.deepcopy(baseline))
    assert contract_without_descriptions(result)==contract_without_descriptions(baseline), 'Schema or example changed during copy editing'
    kwargs['output'].write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    return result


def guides_with_presentation(output_dir, openapi_path):
    original_guides(output_dir,openapi_path)
    for path in (output_dir/'cn').rglob('*.mdx'):
        text = concise_description(path.read_text(encoding='utf-8'))
        text = text.replace('如有安全疑问，请发送邮件至 support@aiid.edu.kg。',
                            '如有安全疑问，请通过[联系与反馈](https://www.newapi.si/about)获取帮助。')
        path.write_text(text,encoding='utf-8')


if __name__=='__main__':
    build_docs.export_public_openapi = export_with_presentation
    build_docs.gen_cn_docs_pages = guides_with_presentation
    build_docs.main()
