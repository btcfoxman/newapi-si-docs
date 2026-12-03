# NewAPIs documentation

- Site: https://docs.newapi.si. Website links use https://www.newapi.si; API examples use https://api.newapi.si.
- The complete original tools/newapi_docs_build/build_docs.py pipeline is the source of truth. Its supporting inputs are captured under sources/reference-root. Edit generators or source inputs, then regenerate; do not hand-edit generated language trees.
- build_docs_si.py is the one-command entry point, adapted from the existing new-api-docs build_docs pipeline. Local invocation dispatches GitHub Actions. --push publishes validated output to main; Mintlify follows main.
- Builds, translation and full validation run on the GitHub Actions runner. Never build or install dependencies on a production server.
- Keep CN as source; preserve six translations, per-text caches, explicit endpoint MDX and tag/navigation alignment.
- Preserve the exact interface inventory from the reference build_docs pipeline and sources/reference-manifest.json. Never replace it with a raw relay.json-only export or arbitrarily add/remove interfaces. Presentation edits may simplify redundant compatibility prose but must preserve schemas and examples. Do not expose credentials or private operational data.
- Validate Mintlify, links, API contracts and public output before publishing. Keep API secrets out of source, generated output and logs.
- Preserve upstream attribution and licenses.
- Before changing Mintlify integrations, read current guidance with mint instructions (or npx mint@4.3.125 instructions).
