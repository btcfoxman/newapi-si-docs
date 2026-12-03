# NewAPIs documentation

Published at https://docs.newapi.si/ through the Mintlify GitHub App (main branch).

## Build and publish

From this repository, with GitHub CLI authenticated:

```powershell
python build_docs_si.py --push
```

Without --push, the workflow validates and uploads an artifact without publishing. Select a source revision with `--source-ref <commit-or-tag>`. Follow progress in [GitHub Actions](https://github.com/btcfoxman/newapi-si-docs/actions).

All builds and validation run on GitHub Actions, never on the application production server. A successful publishing run commits generated output to main; Mintlify then deploys it automatically. Source changes under sources/, tools/, or build_docs_si.py also trigger generation.

## Pipeline

This isolated build_docs_si pipeline adapts the existing tools/newapi_docs_build/build_docs.py approach used by new-api-docs: public OpenAPI export, CN guides, six translations with incremental per-text caches, explicit endpoint MDX, test_docs.data.js, docs.json, Mintlify validation, then GitHub publication. Existing new-api-docs scripts and output are untouched.

The public contract comes from btcfoxman/newapi-si/docs/openapi/relay.json at the resolved source SHA recorded in build-info.json. Unimplemented operations are excluded; old-site private extensions and model presets are not imported. Examples describe protocol support; actual model availability depends on the user's account and configured channels.

Edit sources/cn/, sources/api-reference/cn/, sources/assets/ and the generators. Generated language trees and api-reference/*/openapi.json are not hand-maintained. The logo is the supplied NewAPIs WebP. Retained styling and generation helpers derive from the existing new-api-docs project.

## CI configuration

Repository secret: NEWAPI_DOCS_TRANSLATE_API_KEY.
Repository variables: NEWAPI_DOCS_TRANSLATE_API_BASE and NEWAPI_DOCS_TRANSLATE_MODEL.
GitHub Actions uses contents:write to publish validated output. Failed runs preserve translation cache recovery artifacts. No SSH access or production server credentials are needed.

DNS: docs.newapi.si is a DNS-only CNAME to cname.mintlify.builders, with the verification TXT records required by the Mintlify project. The GitHub App must retain access to btcfoxman/newapi-si-docs.

## Attribution

Application API definitions originate from [QuantumNous/new-api](https://github.com/QuantumNous/new-api), licensed under AGPL-3.0 (see LICENSE-API). The repository retains the Mintlify starter LICENSE for its original template material.
