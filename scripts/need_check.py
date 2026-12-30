"""위키 전체의 ‘확인 필요’ 표시를 모으고 빨간 배지로 바꾼다.

원본 Markdown에는 이름 옆에 `확인 필요`를 코드 모양으로 적는다. 지난 기록에는 쓰지 않는다.
"""
import os
import re

MARK = '`확인 필요`'
LIST = '<!-- need-check-list -->'
TOTAL = '<!-- need-check-total -->'


def is_live(source, meta):
    """왼쪽 메뉴에 있는 현재 문서만 센다. 이력, 월별 기록, 변경 기록은 뺀다."""
    return '메뉴' in meta and meta.get('목차') not in ('월별', '이력') and not source.stem.startswith('log')


def plain(text):
    text = re.sub(r'<br\s*/?>.*', '', text)
    text = re.sub(r'<[^>]+>', '', text.replace(MARK, ''))
    return ' '.join(re.sub(r'\[([^]]*)\]\([^)]*\)', r'\1', text).replace('**', '').split()).lstrip('-# ')


def find(markdown):
    """표시가 있는 줄마다 이름을 돌려준다. 표에서는 표시가 있는 칸이 이름이다."""
    found = []
    for line in markdown.splitlines():
        if line.count(MARK) > 1:
            raise SystemExit(f'‘확인 필요’는 한 줄에 하나만 적는다: {line[:80]}')
        if MARK in line:
            cells = line.strip().strip('|').split(' | ') if line.startswith('|') else [line]
            found.append(plain(next(c for c in cells if MARK in c)))
    return found


def fill(markdown, pages, base):
    """pages: (원본 경로, 메뉴 이름, 항목들). base 폴더 기준 링크로 목록을 만든다."""
    total = sum(len(items) for _, _, items in pages)
    rows = [f'| [{name}]({os.path.relpath(source, base)}#need-check-{n}) | {menu} |'
            for source, menu, items in pages for n, name in enumerate(items, 1)]
    table = '\n'.join(['| 확인할 것 | 문서 |', '| --- | --- |', *rows]) if rows else '지금은 없다.'
    return markdown.replace(LIST, table).replace(TOTAL, str(total))


def badges(content):
    """확인 필요는 앵커가 있는 배지로, 완료와 닫음은 줄을 흐리게 하는 표시로 바꾼다."""
    count = 0

    def badge(_):
        nonlocal count
        count += 1
        return f'<span class="need-check" id="need-check-{count}">확인 필요</span>'

    content = re.sub(r'<code>(완료|닫음)</code>', r'<span class="is-done">\1</span>', content)
    return re.sub(r'<code>확인 필요</code>', badge, content)


def count_badge(count):
    return f' <span class="need-check" title="확인 필요 {count}건" aria-label="확인 필요 {count}건">{count}</span>' if count else ''
