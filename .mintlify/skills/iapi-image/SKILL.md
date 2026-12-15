---
name: iapi-image
description: Generate and edit images with IAPI, including asynchronous Responses API image tasks.
license: Proprietary
compatibility: Requires Node.js 18+ and an IAPI key.
metadata:
  author: IAPI
  version: "1.0.0"
---

# IAPI Image

Use this skill when the user asks to create or inspect IAPI image tasks.

## Configuration

- Read the API key only from `IAPI_API_KEY`.
- Read the base URL from `IAPI_BASE_URL`; default to `https://api.iapi.si`.
- Discover models through `/v1/models`; do not rely on a hardcoded model list.
- Never print the API key, full base64 media, or binary payloads.

## Commands

- `models`: List available models. Calls `GET /v1/models`.
- `generate`: Generate images. Calls `POST /v1/images/generations`.
- `edit`: Edit images from references. Calls `POST /v1/images/edits`.
- `responses-create`: Create an asynchronous image task. Calls `POST /v1/responses`.

```bash
node scripts/iapi-image.mjs <command> [options]
```

Use `--json request.json` for request bodies and `--id <task_id>` for status commands. Creation and status checks are separate operations. Before a billable request, confirm cost-sensitive parameters with the user. Full documentation: https://docs.iapi.si.

## CLI setup

If the scripts directory is missing, run this in the skill directory. Verify the checksum before running the CLI.

```bash
mkdir -p scripts &&
curl -fsSL -H 'Accept: application/vnd.github.raw+json' https://api.github.com/repositories/1481697686/git/blobs/a3dbcd73568a9516186117cbccd9502146915fd0 -o scripts/iapi-image.mjs &&
echo 'b7206e89458afb88605929f1077822d6211e1eac4d41f25c52e4c719d7f946ff  scripts/iapi-image.mjs' | shasum -a 256 -c -
```
