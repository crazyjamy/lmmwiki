"""배포 이력 목록의 최신 공개 번호와 현행 버전을 적은 문서를 비교한다.

- 공개 번호의 원본은 wiki/release-history.md 목록의 맨 위 줄이다.
- save-release.md, 저장소 첫 화면(README.md), 위키 목차(index.md)가 다르면 어긋난 곳을 모두 돌려준다.
- qa.md의 `<!-- qa-release -->`는 빌드할 때 최신 공개 번호 링크로 바뀐다.
"""
import re

LISTED = re.compile(r'^\| \[(\d+)\]\(([^)]+)\) \|.*\[([0-9a-f]{7,40})\]\(', re.M)
RELEASE_MARK = '<!-- qa-release -->'


def latest_release(root):
    """배포 이력 목록에서 가장 큰 공개 번호의 (번호, 이력 링크, 커밋)을 돌려준다."""
    rows = LISTED.findall((root / 'wiki/release-history.md').read_text(encoding='utf-8'))
    if not rows:
        raise ValueError('배포 이력 목록에서 공개 번호를 찾지 못함')
    return max(rows, key=lambda row: int(row[0]))


def stale_releases(root):
    """최신 공개 번호와 다른 현행 표기를 '파일 · 위치: 적힌 값' 목록으로 돌려준다."""
    number, _, commit = latest_release(root)
    places = [
        ('wiki/save-release.md', '기준 날짜', r'^- 기준 날짜:.*?공개 (\d+)', False),
        ('wiki/save-release.md', '공개 게임 행', r'^\| \[공개 게임\].*?\[공개 (\d+) · ([0-9a-f]{7,40})\]', True),
        ('README.md', '현행 공개 기준', r'^- 현행 공개 기준:.*?\[공개 (\d+) · ([0-9a-f]{7,40})\]', True),
        ('wiki/index.md', '기준 날짜', r'^- 기준 날짜:.*?공개 (\d+)', False),
    ]
    wrong = []
    for name, place, pattern, has_commit in places:
        found = re.search(pattern, (root / name).read_text(encoding='utf-8'), flags=re.M)
        if not found:
            wrong.append(f'{name} · {place}: 공개 번호 없음')
        elif found.group(1) != number:
            wrong.append(f'{name} · {place}: 공개 {found.group(1)}')
        elif has_commit and found.group(2)[:7] != commit[:7]:
            wrong.append(f'{name} · {place}: {found.group(2)[:7]}')
    return wrong


def render_release(root, markdown):
    if RELEASE_MARK not in markdown:
        return markdown
    number, link, _ = latest_release(root)
    return markdown.replace(RELEASE_MARK, f'[공개 {number}]({link})')
