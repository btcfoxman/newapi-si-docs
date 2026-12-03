# NewAPIs documentation

- Site: https://docs.newapi.si. Website links use https://www.newapi.si; API examples use https://api.newapi.si.
- Source pages live in sources/cn and sources/api-reference/cn. Edit generators or these sources, then regenerate; do not hand-edit generated language trees.
- build_docs_si.py is the one-command entry point, adapted from the existing new-api-docs build_docs pipeline. Local invocation dispatches GitHub Actions. --push publishes validated output to main; Mintlify follows main.
- Builds, translation and full validation run on the GitHub Actions runner. Never build or install dependencies on a production server.
- Keep CN as source; preserve six translations, per-text caches, explicit endpoint MDX and tag/navigation alignment.
- Export only implemented public operations from the selected btcfoxman/newapi-si revision. Do not import private routing, provider internals, management APIs or old-site-only model capabilities.
- Validate Mintlify, links, API contracts and public output before publishing. Keep API secrets out of source, generated output and logs.
- Preserve upstream attribution and licenses.
- Before changing Mintlify integrations, read current guidance with mint instructions (or npx mint@4.3.125 instructions).
