# NewAPIs documentation

Published at https://docs.newapi.si/ through the Mintlify GitHub App (main branch).

## Build and publish

From this repository, with GitHub CLI authenticated:

```powershell
python build_docs_si.py --push
```

Without --push, the workflow validates and uploads an artifact without publishing. Select a documentation repository branch or tag with `--source-ref <branch-or-tag>`. Follow progress in [GitHub Actions](https://github.com/btcfoxman/newapi-si-docs/actions).

All builds and validation run on GitHub Actions, never on the application production server. A successful publishing run commits generated output to main; Mintlify then deploys it automatically. Source changes under sources/, tools/, or build_docs_si.py also trigger generation.

## Pipeline

The build_docs_si entry point runs the complete original `tools/newapi_docs_build/build_docs.py` and its companion generators in an isolated runner workspace. The original new-api-docs project is untouched. The captured inputs contain the reference relay specification, DTO sources and public model documentation; production configurations and credentials are not imported.

The pipeline retains public contract extraction, model/interface mapping, interface extensions, public OpenAPI export, CN guides, Skills documentation and installable packages, six translations with per-text caches, explicit endpoint MDX, test_docs.data.js, navigation and CSS. It then applies NewAPIs branding and the www.newapi.si / api.newapi.si / docs.newapi.si URLs.

The nine existing CN reference guides that the original pipeline retains without regenerating (base specification, errors, security, SDKs and editor setup) are captured in `sources/reference-pages/`. CI seeds these pages before running the original generators, so clean builds preserve the complete original site.

`sources/reference-manifest.json` pins generator/input hashes and the original interface/page inventory. CI fails if an interface is added or removed, a reference guide disappears, or translated interfaces diverge. The presentation hook only shortens redundant legacy-envelope explanations outside code fences; a structural comparison ensures parameters and examples remain unchanged.

The source of truth is `tools/newapi_docs_build/build_docs.py` with inputs under `sources/reference-root/`. Keep its reference snapshot and manifest together when syncing future original-generator changes. SI branding and the presentation hooks live separately in `build_docs_si.py` and `run_reference_si.py`. The supplied logo remains in `sources/assets/logo.webp`.

## CI configuration

Repository secret: NEWAPI_DOCS_TRANSLATE_API_KEY.
Repository variables: NEWAPI_DOCS_TRANSLATE_API_BASE and NEWAPI_DOCS_TRANSLATE_MODEL.
GitHub Actions uses contents:write to publish validated output. Failed runs preserve translation cache recovery artifacts. No SSH access or production server credentials are needed.

DNS: docs.newapi.si is a DNS-only CNAME to cname.mintlify.builders, with the verification TXT records required by the Mintlify project. The GitHub App must retain access to btcfoxman/newapi-si-docs.

## Attribution

Application API definitions originate from [QuantumNous/new-api](https://github.com/QuantumNous/new-api), licensed under AGPL-3.0 (see LICENSE-API). The repository retains the Mintlify starter LICENSE for its original template material.
