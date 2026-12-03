#!/usr/bin/env python3
"""One-command NewAPIs docs build. Local commands dispatch the GitHub runner."""
import argparse
import os
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--push', action='store_true', help='Publish validated output to main and Mintlify')
    parser.add_argument('--source-ref', default='main', help='newapi-si source commit, tag or branch')
    parser.add_argument('--run', action='store_true', help=argparse.SUPPRESS)
    parser.add_argument('--source', default='.source/newapi-si', help=argparse.SUPPRESS)
    args = parser.parse_args()
    if args.run:
        if os.environ.get('GITHUB_ACTIONS') != 'true':
            parser.error('Builds run only on GitHub Actions runners. Omit --run to dispatch.')
        sys.path.insert(0, str(ROOT / 'tools/newapi_docs_build'))
        from build_docs_si import build
        build(ROOT, (ROOT / args.source).resolve())
        return
    subprocess.run(['gh', 'workflow', 'run', 'production-docker.yml',
                    '--repo', 'btcfoxman/newapi-si-docs', '--ref', 'main',
                    '-f', 'source_ref=' + args.source_ref,
                    '-f', 'publish=' + str(args.push).lower()], check=True, cwd=ROOT)
    print('Build dispatched: https://github.com/btcfoxman/newapi-si-docs/actions')
    print('Publication: ' + ('main -> https://docs.newapi.si' if args.push else 'artifact only'))


if __name__ == '__main__':
    main()
