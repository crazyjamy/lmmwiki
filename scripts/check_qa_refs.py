"""발급 직전 위키 기준점과 공개·테스트 게임의 QA 참조를 확인한다."""
import re
import subprocess
import sys
from pathlib import Path
from qa_history import closed_records, open_items, qa_number

ROOT = Path(__file__).resolve().parents[1]


def git(repo, *args):
    return subprocess.check_output(['git', '-C', str(repo), *args], text=True).strip()


def check(game):
    git(ROOT, 'fetch', 'origin')
    git(game, 'fetch', 'origin')
    if git(ROOT, 'merge-base', 'origin/main', 'HEAD') != git(ROOT, 'rev-parse', 'origin/main'):
        raise SystemExit('최신 origin/main을 포함한 위키에서 번호를 다시 계산하세요')
    folder = ROOT / 'wiki'
    known = {n for _, _, n, _ in open_items((folder / 'qa.md').read_text())}
    known.update(r['number'] for *_, records in closed_records(folder) for r in records)
    missing = set()
    for ref in ('origin/main', 'origin/codex/vercel-preview'):
        sha = git(game, 'rev-parse', ref)
        result = subprocess.run(['git', '-C', str(game), 'grep', '-nI', '-E', 'QA-[0-9]{3,}', sha,
                                 '--', 'web', 'tests', 'scripts', 'ios', 'android', 'mobile'],
                                capture_output=True, text=True)
        if result.returncode not in (0, 1):
            raise SystemExit(result.stderr)
        for line in result.stdout.splitlines():
            for number in re.findall(r'QA-(\d{3,})', line):
                if int(number) not in known:
                    missing.add(f'{ref} {line.split(":",3)[1:3]} QA-{number}')
        print(ref, sha)
    if missing:
        raise SystemExit('위키 미등록 참조\n' + '\n'.join(sorted(missing)))
    print('미등록 참조 0건 · 다음 후보', qa_number(max(known, default=0)+1))


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('사용법: python3 scripts/check_qa_refs.py dustgame경로')
    check(Path(sys.argv[1]))
