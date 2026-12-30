"""Render the Markdown wiki and its story review as a static site."""
import html
import json
import os
import re
from pathlib import Path
import subprocess
from urllib.parse import quote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'docs'
STORY = Path('raw/2026-11-24-story-review/star-stories-revised.html')
# 컴포넌트 예시: docs/design-examples/index.html을 원본으로 두고 위키 화면 틀 안의 페이지를 만든다
EXAMPLES_SOURCE = Path('docs/design-examples/index.html')
EXAMPLES = OUTPUT / 'wiki/design/examples.html'
SOURCES = sorted((ROOT / 'wiki').rglob('*.md')) + [ROOT / 'README.md', ROOT / 'AGENTS.md']
REPO = 'https://github.com/crazyjamy/lmmwiki'

def output_path(source):
    if source == Path('wiki/index.md'):
        return OUTPUT / 'index.html'
    return (OUTPUT / source).with_suffix('.html')

def relative_url(destination, target):
    return Path(os.path.relpath(target, destination.parent)).as_posix()


# 왼쪽 사이드바. 위키 문서는 맨 위 정보 블록(분류·순서·메뉴)으로 자동 배치한다.
#
#   ---
#   분류: 디자인 기초
#   순서: 3
#   메뉴: 색상과 명도
#   ---
#
# 분류는 아래 순서로 보여 주고, 목록에 없는 분류는 맨 뒤에 붙는다.
GROUP_ORDER = ['시작하기', '게임 기획', '디자인 기초', '디자인 적용', '운영과 기록']
# Markdown 정보 블록이 없는 페이지(원본 HTML, 저장소 안내 등)
EXTRA_NAV = [
    ('README.md', '시작하기', 3, '저장소 안내'),
    ('stories', '게임 기획', 2, '캐릭터 이야기'),
    ('design-examples', '디자인 적용', 5, '컴포넌트 예시'),
    ('AGENTS.md', '운영과 기록', 6, '위키 관리 규칙'),
]

# 이름에 history가 없는 지난 기록과, 메뉴에서 대신 표시할 문서
PAST_RECORDS = {
    'galaxy-story-review-20261213': 'wiki/galaxy-stories.md',
    'public-galaxy-20261212': 'wiki/design/screens.md',
    'changelog': 'wiki/design/index.md',
}


def split_front_matter(text):
    """맨 위 --- 블록을 읽어 (정보, 본문)으로 나눈다."""
    match = re.match(r'---\n(.*?)\n---\n+', text, re.S)
    if not match:
        return {}, text
    meta = {}
    for line in match.group(1).splitlines():
        key, sep, value = line.partition(':')
        if sep:
            meta[key.strip()] = value.strip()
    return meta, text[match.end():]


def build_nav():
    entries = list(EXTRA_NAV)
    missing = []
    for source in SOURCES:
        meta, _ = split_front_matter(source.read_text(encoding='utf-8'))
        key = source.relative_to(ROOT).as_posix()
        # 월별 QA와 접어 두는 이력은 상위 문서에서 연결한다
        if meta.get('목차') in ('월별', '이력'):
            continue
        if {'분류', '메뉴'} <= meta.keys():
            entries.append((key, meta['분류'], float(meta.get('순서', 99)), meta['메뉴']))
        elif key not in {e[0] for e in EXTRA_NAV}:
            missing.append(key)
    for key in missing:
        print('메뉴에 없는 문서(정보 블록 필요):', key)
    groups = sorted({e[1] for e in entries},
                    key=lambda g: (GROUP_ORDER.index(g) if g in GROUP_ORDER else len(GROUP_ORDER), g))
    return [
        (group, [(key, label) for key, _, _, label in sorted(
            (e for e in entries if e[1] == group), key=lambda e: (e[2], e[3]))])
        for group in groups
    ]


NAV_GROUPS = build_nav()


def collect_checks():
    """현재 문서의 ‘확인 필요’ 표시를 문서별로 모은다."""
    from need_check import find, is_live
    pages = []
    for source in SOURCES:
        meta, body = split_front_matter(source.read_text(encoding='utf-8'))
        items = find(body) if is_live(source, meta) else []
        if items:
            pages.append((source, meta['메뉴'], items))
    return pages


CHECKS = collect_checks()
CHECK_COUNTS = {source.relative_to(ROOT).as_posix(): len(items) for source, _, items in CHECKS}


def check_releases():
    """달별 배포 기록에 있는 공개 번호가 배포 이력 목록에 한 번씩 있는지 확인한다."""
    listed = re.findall(r'^\| \[(\d+)\]\(', (ROOT / 'wiki/release-history.md').read_text(encoding='utf-8'), flags=re.M)
    detailed = [n for p in (ROOT / 'wiki').glob('release-history-*.md')
                for n in re.findall(r'^### .*? · 공개 (\d+) · ', p.read_text(encoding='utf-8'), flags=re.M)]
    wrong = sorted({n for n in detailed if listed.count(n) != 1} | {n for n in listed if listed.count(n) > 1}, key=int)
    if wrong:
        raise SystemExit('배포 이력 목록에 없거나 겹친 공개 번호: ' + ', '.join(wrong))


check_releases()


def check_current_release():
    """현행 버전을 적은 문서가 배포 이력의 최신 공개 번호와 같은지 확인한다(QA-034)."""
    from release_check import latest_release, stale_releases
    wrong = stale_releases(ROOT)
    if wrong:
        raise SystemExit(f'배포 이력의 최신 공개 {latest_release(ROOT)[0]}과 다른 현행 표기: ' + ', '.join(wrong))


check_current_release()

# 사이드바에 소제목을 펼쳐 보이는 문서. 제목이 아주 많은 문서는 오른쪽 목차만 쓴다.
SIDEBAR_SECTIONS_MAX = 30


def nav_target(key):
    if key == 'stories':
        return OUTPUT / 'stories.html'
    if key == 'design-examples':
        return EXAMPLES
    return output_path(Path(key))


def headings(content, level='h2'):
    found = []
    for anchor, text in re.findall(rf'<{level} id="([^"]+)"[^>]*>(.*?)</{level}>', content, re.S):
        label = ' '.join(re.sub(r'<[^>]+>', '', text).split())
        found.append((anchor, html.unescape(label)))
    return found


# 제목 앞 날짜는 'YYYY-MM-DD · 제목'과 'YYYY-MM-DD 제목' 두 형식을 같은 모양으로 보여 준다
DATED = re.compile(r'^(\d{4}-\d{2}-\d{2})(?: · | )(.+)$', re.S)


def date_sections(content):
    """날짜별 기록이 아주 많은 문서는 문장 제목 대신 날짜와 건수만 목차에 둔다."""
    items = [(a, DATED.match(t)) for a, t in re.findall(r'<h[23] id="([^"]+)"[^>]*>(.*?)</h[23]>', content, re.S)]
    days = {}
    for anchor, dated in items:
        if dated:
            days.setdefault(dated.group(1), []).append(anchor)
    return [(anchors[0], f'{int(day[5:7])}월 {int(day[8:])}일 · {len(anchors)}건') for day, anchors in days.items()]


def section_links(items):
    """제목 앞의 날짜가 같은 항목은 날짜 하나 아래에 묶는다."""
    parts, last_date = [], None
    for anchor, text in items:
        dated = DATED.match(text)
        date, label = dated.groups() if dated else (None, text)
        if date and date != last_date:
            parts.append(f'<li class="nav-date">{date}</li>')
        last_date = date
        parts.append(f'<li><a href="#{html.escape(anchor, quote=True)}">{html.escape(label)}</a></li>')
    return ''.join(parts)


def mark_dates(content):
    """본문 h2·h3 앞의 날짜를 보조 정보 줄로 나눈다."""
    return re.sub(
        r'(<h([23]) id="[^"]+"[^>]*>)(\d{4}-\d{2}-\d{2})(?: · | )',
        r'\1<span class="heading-date">\3</span>',
        content,
    )


def link_rows(content):
    """첫 화면 첫 구역 앞의 링크 모음 문단을 칩 목록으로 바꾼다."""
    head, sep, rest = content.partition('<h2')

    def row(match):
        inner = match.group(1)
        links = re.findall(r'<a [^>]+>.*?</a>', inner)
        if not links or re.sub(r'<a [^>]+>.*?</a>|·|\s', '', inner):
            return match.group(0)
        return '<ul class="link-row">' + ''.join(f'<li>{a}</li>' for a in links) + '</ul>'

    return re.sub(r'<p>(.*?)</p>', row, head) + sep + rest


# 첫 화면에 보여 줄 최근 소식 수. 넘친 소식은 접어 둔다.
HOME_RECENT = 10
# 첫 화면에 카드 목록으로 펼쳐 두는 구역. wiki/index.md의 제목을 바꾸면 함께 고친다.
HOME_DOCS = ['게임-기획', '디자인-가이드', '운영과-기록']


def home_layout(content):
    """첫 화면: 문서 목록은 펼쳐 두고, 최근 업데이트는 앞부분만 보인 뒤 접는다.

    wiki/index.md는 새 소식을 '최근 업데이트' 맨 위에 추가하고, 지난 소식은 wiki/index-history.md로 옮긴다.
    """
    from need_check import count_badge
    head, *chunks = re.split(r'(?=<h2 )', content)
    sections = {re.match(r'<h2 id="([^"]+)"', c).group(1): c for c in chunks}
    missing = {'차기-기획', '최근-업데이트', *HOME_DOCS} - sections.keys()
    if missing:
        raise ValueError(f'첫 화면 구역을 찾지 못했습니다: {sorted(missing)}')
    for name in HOME_DOCS:
        sections[name] = sections[name].replace(f'<h2 id="{name}"', f'<h2 id="{name}" class="home-docs"', 1)
        for source, _, items in CHECKS:
            href = relative_url(OUTPUT / 'index.html', output_path(source.relative_to(ROOT)))
            sections[name] = re.sub(rf'(<a href="{re.escape(href)}">.*?</a>)',
                                    lambda m: m.group(1) + count_badge(len(items)), sections[name], count=1)

    def folded(label, body):
        return f'<details class="home-archive"><summary>{label}</summary>\n{body}</details>\n'

    title, end, body = sections['최근-업데이트'].partition('</h2>\n')
    first, close, older = body.partition('</ul>')
    lead, *items = re.split(r'(?=<li>)', first)
    recent = title + end + lead + ''.join(items[:HOME_RECENT]) + close
    if items[HOME_RECENT:]:
        recent += folded('이어지는 소식 펼치기', '<ul>\n' + ''.join(items[HOME_RECENT:]) + '</ul>')
    recent += older
    rest = [n for n in sections if n not in {'처음-읽는-순서', '차기-기획', '최근-업데이트', *HOME_DOCS}]
    return (
        head + sections.get('처음-읽는-순서', '') + ''.join(sections[n] for n in HOME_DOCS)
        + recent + sections['차기-기획'] + ''.join(sections[n] for n in rest)
    )


def page_sidebar(destination, sections=()):
    from need_check import count_badge
    parts = []
    for group, entries in NAV_GROUPS:
        parts.append(f'<h2 class="side-group">{group}</h2><ul>')
        for key, label in entries:
            target = nav_target(key)
            href = relative_url(destination, target)
            current = destination == target
            # 월별 QA 해결 이력은 메뉴에 따로 두지 않고 QA 문서 아래에 속한 것으로 표시한다
            inside = key == 'wiki/qa.md' and re.fullmatch(r'qa-\d{4}-\d\d\.html', destination.name)
            # 기간별 검증 기록은 자료 목록에 속한 것으로 표시한다
            inside = inside or (key == 'wiki/sources.md' and destination.name.startswith('sources-'))
            # 달별 배포 기록은 배포 이력에 속한 것으로 표시한다
            inside = inside or (key == 'wiki/release-history.md' and destination.name.startswith('release-history-'))
            # 접어 두는 이력 문서(bond-history, fairies-art-history 등)도 본 문서에 속한 것으로 표시한다
            inside = inside or (
                target.parent == destination.parent and destination.stem.startswith(target.stem + '-')
                and destination.stem.endswith('-history')
            )
            # 메뉴에서 뺀 지난 기록은 관련 문서에 속한 것으로 표시한다
            inside = inside or PAST_RECORDS.get(destination.stem) == key
            attr = ' aria-current="page"' if current or inside else ''
            parts.append(f'<li><a href="{href}"{attr}>{label}{count_badge(CHECK_COUNTS.get(key, 0))}</a>')
            if current and sections and len(sections) <= SIDEBAR_SECTIONS_MAX:
                parts.append(f'<ul class="side-sections">{section_links(sections)}</ul>')
            parts.append('</li>')
        parts.append('</ul>')
    return (
        '<nav class="wiki-side" id="wiki-side" aria-label="위키 목차">'
        + ''.join(parts) + '</nav>'
    )


def page_toc(sections):
    if len(sections) < 2:
        return ''
    return (
        '<aside class="wiki-toc" aria-label="이 페이지"><p class="toc-title">이 페이지</p><ul>'
        + section_links(sections) + '</ul></aside>'
    )


def page_header(destination):
    home = relative_url(destination, OUTPUT / 'index.html')
    return (
        '<header class="site-header"><nav class="site-nav" aria-label="위키 메뉴">\n'
        f'<a href="{home}" class="wiki-brand">별이 머무는 곳</a>\n'
        '<button type="button" class="side-toggle" aria-controls="wiki-side" aria-expanded="false">목차</button>\n'
        f'<a href="{REPO}">GitHub</a>\n'
        '</nav></header>'
    )


def page_shell(destination, content, main_class='', sections=()):
    script = relative_url(destination, OUTPUT / 'wiki.js')
    return (
        f'{page_header(destination)}\n<div class="wiki-shell">\n'
        f'{page_sidebar(destination, sections)}\n'
        f'<main{main_class}>{content}</main>\n'
        f'{page_toc(sections)}\n</div>\n<script src="{script}" defer></script>'
    )


DESIGN_ANCHORS = {}


def fold_history(content):
    """정보 블록에 '목차: 이력'이 있는 문서는 h3 항목을 접는다. 원본 Markdown은 그대로 둔다."""
    def fold(section):
        # 항목 앞의 앵커는 접힌 본문 밖에 남긴다
        start = r'((?:<p><a id="[^"]+"></a></p>\n)?<h3 id=.*?</h3>)'
        lead, *items = re.split(start, section, flags=re.S)
        result = [lead]
        for title, body in zip(items[::2], items[1::2]):
            at = title.index('<h3')
            result.append(f'{title[:at]}<details class="history"><summary>{title[at:]}</summary>{body}</details>\n')
        return ''.join(result)
    return ''.join(fold(section) for section in re.split(r'(?=<h2 id=)', content))


def policy_cells(content):
    """최근 바뀐 정책: 좁은 화면에서 머리글이 없어도 읽히도록 뒤쪽 칸에 이름을 붙인다."""
    def table(match):
        labels = re.findall(r'<th[^>]*>(.*?)</th>', match.group(0))

        def row(tr):
            index = -1

            def cell(td):
                nonlocal index
                index += 1
                return f'<td data-label="{labels[index]}">{td.group(1)}</td>' if index > 1 else td.group(0)

            return re.sub(r'<td>(.*?)</td>', cell, tr.group(0), flags=re.S)

        return re.sub(r'<tr>.*?</tr>', row, match.group(0), flags=re.S)

    return re.sub(r'<table>.*?</table>', table, content, flags=re.S)


def render(source):
    meta, markdown = split_front_matter((ROOT / source).read_text(encoding='utf-8'))
    if source.parent == Path('wiki') and source.stem.split('-')[0] == 'qa':
        from qa_history import render_qa
        from release_check import render_release
        markdown = render_release(ROOT, render_qa(ROOT / 'wiki', source.name, markdown))
    from need_check import badges, fill, is_live
    markdown = fill(markdown, CHECKS, (ROOT / source).parent)
    document = json.loads(subprocess.check_output(
        ['pandoc', '-f', 'gfm', '-t', 'json'], input=markdown, text=True
    ))
    destination = output_path(source)

    def rewrite(node):
        if isinstance(node, list):
            for child in node:
                rewrite(child)
        elif isinstance(node, dict):
            if node.get('t') in ('Link', 'Image'):
                address = node['c'][-1]
                url = urlsplit(address[0])
                if not url.scheme and not url.netloc and url.path:
                    target = (ROOT / source.parent / url.path).resolve().relative_to(ROOT)
                    if target == STORY:
                        address[0] = relative_url(destination, OUTPUT / 'stories.html')
                    elif target == EXAMPLES_SOURCE:
                        address[0] = relative_url(destination, EXAMPLES)
                    elif ROOT / target in SOURCES:
                        address[0] = relative_url(destination, output_path(target))
                    elif (ROOT / target).is_relative_to(OUTPUT) and (ROOT / target).is_file():
                        address[0] = relative_url(destination, ROOT / target)
                    elif node['t'] == 'Image' and (ROOT / target).is_file():
                        # 위키 폴더의 그림은 GitHub 파일 화면(blob)으로는 표시되지 않으므로 웹 위키 옆에 복사한다
                        copied = OUTPUT / target
                        copied.parent.mkdir(parents=True, exist_ok=True)
                        if not copied.exists() or copied.read_bytes() != (ROOT / target).read_bytes():
                            copied.write_bytes((ROOT / target).read_bytes())
                        address[0] = relative_url(destination, copied)
                    else:
                        kind = 'tree' if (ROOT / target).is_dir() else 'blob'
                        address[0] = f'{REPO}/{kind}/main/{quote(target.as_posix())}'
                    if url.fragment:
                        address[0] += '#' + url.fragment
            for child in node.values():
                rewrite(child)

    rewrite(document)
    content = subprocess.check_output(
        ['pandoc', '-f', 'json', '-t', 'html5', '--wrap=none'],
        input=json.dumps(document, ensure_ascii=False), text=True
    )
    if source == Path('wiki/design/bond-study-history.md'):
        demo = relative_url(destination, OUTPUT / 'design-examples/solar')
        content = content.replace('<!-- star-habitat -->', '<star-habitat></star-habitat>')
        content = content.replace('<!-- star-life -->', '<star-life></star-life>')
        content = content.replace('<!-- star-neighbor -->', '<star-neighbor></star-neighbor>')
        content = content.replace('<!-- star-rest -->', '<star-rest></star-rest>')
        content = content.replace('<!-- star-age -->', '<star-age></star-age>')
        content = content.replace('<!-- star-reply -->', '<star-reply></star-reply>')
        content = content.replace('<!-- star-touch -->', '<star-touch></star-touch>')
        content = content.replace('<!-- star-focus -->', '<star-focus></star-focus>')
        content = content.replace('<!-- star-tempo -->', '<star-tempo></star-tempo>')
        content = content.replace('<!-- star-lift -->', '<star-lift></star-lift>')
        content = content.replace('<!-- star-room -->', '<star-room></star-room>')
        content = content.replace('<!-- star-compact -->', '<star-compact></star-compact>')
        content = content.replace('<!-- star-encounter -->', '<star-encounter></star-encounter>')
        content = content.replace('<!-- star-nebula -->', '<star-nebula></star-nebula>')
        content = content.replace('<!-- star-profiles -->', '<star-profiles></star-profiles>')
        content = content.replace('<!-- star-continuity -->', '<star-continuity></star-continuity>')
        content = content.replace('<!-- star-palette -->', '<star-palette></star-palette>')
        content = content.replace('<!-- star-nursery -->', '<star-nursery></star-nursery>')
        content = content.replace('<!-- star-density -->', '<star-density></star-density>')
        content = content.replace('<!-- solar-radiance -->', '<solar-radiance></solar-radiance>')
        content = content.replace('<!-- star-reactions -->', '<star-reactions></star-reactions>')
        content = content.replace('<!-- star-eyes -->', '<star-eyes></star-eyes>')
        content = content.replace('<!-- star-materials -->', '<star-materials></star-materials>')
        content = content.replace('<!-- solar-depth -->', '<solar-depth></solar-depth>')
        content = content.replace('<!-- star-light -->', '<star-light></star-light>')
        content = content.replace('<!-- solar-glow -->', '<solar-glow></solar-glow>')
        content = content.replace('<!-- star-idle -->', '<star-idle></star-idle>')
        content = content.replace('<!-- star-shapes -->', '<star-shapes></star-shapes>')
        content = content.replace('<!-- solar-sizes -->', '<solar-sizes></solar-sizes>')
        content = content.replace('<!-- solar-growth -->', '<solar-growth></solar-growth>')
        content = content.replace('<!-- solar-five -->', '<solar-compare></solar-compare>')
        content = content.replace('<!-- solar-sheet -->',
            f'<solar-sheet></solar-sheet><script src="{demo}/data.js"></script>'
            f'<script src="{demo}/young.js"></script><script src="{demo}/growth.js"></script>'
            f'<script src="{demo}/sizes.js"></script><script src="{demo}/size-preview.js"></script>'
            f'<script src="{demo}/shapes.js"></script><script src="{demo}/shape-motion.js"></script>'
            f'<script src="{demo}/idle.js"></script><script src="{demo}/glow.js"></script><script src="{demo}/star-light.js"></script>'
            f'<script src="{demo}/materials.js"></script><script src="{demo}/eyes.js"></script><script src="{demo}/depth.js"></script><script src="{demo}/reactions.js"></script><script src="{demo}/radiance.js"></script><script src="{demo}/young-stars.js"></script><script src="{demo}/nursery.js"></script><script src="{demo}/palette.js"></script><script src="{demo}/profile-data.js"></script><script src="{demo}/profiles.js"></script><script src="{demo}/buds.js"></script><script src="{demo}/continuity.js"></script><script src="{demo}/density.js"></script><script src="{demo}/encounter.js"></script><script src="{demo}/nebula.js"></script><script src="{demo}/compact.js"></script><script src="{demo}/room.js"></script><script src="{demo}/lift.js"></script><script src="{demo}/reply.js"></script><script src="{demo}/age.js"></script><script src="{demo}/neighbor.js"></script><script src="{demo}/rest.js"></script><script src="{demo}/habitat.js"></script><script src="{demo}/life.js"></script><script src="{demo}/focus.js"></script><script src="{demo}/compare.js"></script><script src="{demo}/sheet.js"></script>')
    if source == Path('wiki/constellation-stories.md'):
        intro, *entries = re.split(r'<p><a id="(sky-[a-z]{3})"></a></p>\n', content)
        content = intro + ''.join(
            f'<section id="{anchor}">\n<details class="history"><summary>'
            + entry.replace('</h2>', '</h2></summary>', 1) + '</details></section>\n'
            for anchor, entry in zip(entries[::2], entries[1::2])
        )
    if source.parent == Path('wiki/design'):
        for anchor in re.findall(r'id="([^"]+)"', content):
            # 이력에 같은 제목이 남아 있어도 첫 화면의 제목은 첫 화면으로 보낸다
            if source.name == 'index.md':
                DESIGN_ANCHORS[anchor] = destination
            DESIGN_ANCHORS.setdefault(anchor, destination)
    if destination == OUTPUT / 'index.html':
        content = home_layout(link_rows(content))
    if is_live(source, meta):
        content = badges(content)
    if source == Path('wiki/policy-updates.md'):
        content = policy_cells(content)
    sections = headings(content)
    if sum(bool(DATED.match(text)) for _, text in sections) > SIDEBAR_SECTIONS_MAX:
        sections = date_sections(content)
    content = mark_dates(content)
    if meta.get('목차') == '이력':
        content = fold_history(content)
    # 표는 목록 그룹 면(가로 스크롤) 안에서 폭을 꽉 채워 행 구분선이 끊기지 않게 한다
    content = content.replace('<table>', '<div class="table-wrap"><table>').replace('</table>', '</table></div>')
    title = html.escape(markdown.splitlines()[0].removeprefix('# '))
    css = relative_url(destination, OUTPUT / 'wiki.css')
    main_class = ' class="wiki-home"' if destination == OUTPUT / 'index.html' else ''
    if source == Path('wiki/policy-updates.md'):
        main_class = ' class="policy-page"'
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(f'''<!doctype html>
<html lang="ko" class="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · 별이 머무는 곳</title>
<link rel="stylesheet" href="{css}">
</head>
<body>
{page_shell(destination, content, main_class, sections)}
</body></html>
''', encoding='utf-8')

def render_story():
    source = (ROOT / STORY).read_text(encoding='utf-8')
    before, style_open, after = source.partition('<style>')
    _, style_close, after = after.partition('</style>')
    if not style_open or not style_close:
        raise ValueError('Expected inline stylesheet in story source')
    story = before + '<link rel="stylesheet" href="wiki.css">' + after
    story = story.replace('<html lang="ko">', '<html lang="ko" class="dark">', 1)
    body, close, rest = story.partition('</main>')
    _, open_main, inner = body.partition('<body><main>')
    if not open_main or not close:
        raise ValueError('Expected <main> in story source')
    shell = page_shell(OUTPUT / 'stories.html', inner, ' class="story-reader"')
    story = body[:body.index('<body><main>')] + f'<body>\n{shell}' + rest
    (OUTPUT / 'stories.html').write_text(story, encoding='utf-8')


def render_examples():
    """상태별 시각 예시를 위키 화면 틀(목차·이 페이지) 안에 넣는다. 원본 페이지는 그대로 둔다."""
    source_path = ROOT / EXAMPLES_SOURCE
    source = source_path.read_text(encoding='utf-8')
    base = source_path.parent

    def relink(match):
        attr, url = match.group(1), match.group(2)
        parts = urlsplit(url)
        if parts.scheme or parts.netloc or not parts.path:
            return match.group(0)
        target = (base / parts.path).resolve()
        new = relative_url(EXAMPLES, target) + (f'?{parts.query}' if parts.query else '') \
            + (f'#{parts.fragment}' if parts.fragment else '')
        return f'{attr}="{new}"'

    source = re.sub(r'\b(href|src)="([^"]+)"', relink, source)
    styles = ''.join(re.findall(r'<link rel="stylesheet"[^>]+>\n?', source.split('</head>')[0]))
    intro = re.search(r'<header class="examples-header">.*?<p>(.*?)</p>\s*</header>', source, re.S).group(1)
    body = re.search(r'<main id="main">(.*?)</main>', source, re.S).group(1)
    after = source.split('</main>', 1)[1].split('</div>', 1)[1]
    after = after.split('</body>')[0]

    def add_id(match):
        attrs, title = match.group(1), match.group(2)
        if 'id="' in attrs:
            return match.group(0)
        slug = re.sub(r'[^0-9A-Za-z가-힣]+', '-', html.unescape(title)).strip('-').lower()
        return f'<section{attrs} id="ex-{slug}">\n      <h2>{title}</h2>'

    body = re.sub(r'<section([^>]*)>\s*<h2>(.*?)</h2>', add_id, body)
    section_ids = [(a, html.unescape(re.sub(r'<[^>]+>', '', t)))
                   for a, t in re.findall(r'<section[^>]*\sid="([^"]+)"[^>]*>\s*<h2>(.*?)</h2>', body)]
    guide = relative_url(EXAMPLES, OUTPUT / 'wiki/design/components.html')
    content = (
        '<h1>컴포넌트 예시</h1>\n'
        '<p>버튼·탭·카드·진행률·팝업·토스트를 게임과 같은 CSS로 그려, 상태별로 직접 눌러 보며 비교합니다.</p>\n'
        f'<ul><li>기준: {intro}</li>'
        f'<li>사용 기준: <a href="{guide}">컴포넌트와 패턴</a></li></ul>\n'
        f'{body}'
    )
    css = relative_url(EXAMPLES, OUTPUT / 'wiki.css')
    EXAMPLES.write_text(f'''<!doctype html>
<html lang="ko" class="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>컴포넌트 예시 · 별이 머무는 곳</title>
{styles}<link rel="stylesheet" href="{css}">
</head>
<body class="examples-page">
{page_shell(EXAMPLES, content, ' class="component-examples"', section_ids)}
{after}</body></html>
''', encoding='utf-8')


def render_design_redirect():
    """예전 주소 wiki/design-guide.html#… 를 나뉜 디자인 문서로 넘긴다."""
    page = OUTPUT / 'wiki/design-guide.html'
    home = relative_url(page, OUTPUT / 'wiki/design/index.html')
    targets = {a: relative_url(page, d) for a, d in DESIGN_ANCHORS.items()}
    page.write_text(f'''<!doctype html>
<html lang="ko"><head><meta charset="utf-8">
<title>디자인 가이드 · 별이 머무는 곳</title>
<meta name="robots" content="noindex">
<script>
const map = {json.dumps(targets, ensure_ascii=False)};
const id = decodeURIComponent(location.hash.slice(1));
location.replace(id && map[id] ? map[id] + '#' + encodeURIComponent(id) : {json.dumps(home)});
</script></head>
<body><p>디자인 가이드는 <a href="{home}">주제별 문서</a>로 옮겼습니다.</p></body></html>
''', encoding='utf-8')


def check_links():
    """docs/ 안의 상대 링크와 #앵커가 실제로 있는지 확인한다."""
    from urllib.parse import unquote
    ids, broken = {}, []
    pages = [p for p in OUTPUT.rglob('*.html') if p.name != 'design-guide.html']
    for page in pages:
        ids[page] = set(re.findall(r'\sid="([^"]+)"', page.read_text(encoding='utf-8')))
    for page in pages:
        for href in re.findall(r'href="([^"]+)"', page.read_text(encoding='utf-8')):
            url = urlsplit(html.unescape(href))
            if url.scheme or url.netloc or href.startswith('mailto:'):
                continue
            target = (page.parent / unquote(url.path)).resolve() if url.path else page
            if not target.exists():
                broken.append(f'{page.relative_to(OUTPUT)} → {href} (파일 없음)')
            elif url.fragment and target.suffix == '.html':
                if target not in ids:
                    ids[target] = set(re.findall(r'\sid="([^"]+)"', target.read_text(encoding='utf-8')))
                if unquote(url.fragment) not in ids[target]:
                    broken.append(f'{page.relative_to(OUTPUT)} → {href} (앵커 없음)')
    for line in sorted(set(broken)):
        print('깨진 링크:', line)
    print(f'링크 검사: 문제 {len(set(broken))}건')


for source in SOURCES:
    render(source.relative_to(ROOT))
render_story()
render_examples()
render_design_redirect()
(OUTPUT / '.nojekyll').touch()
check_links()
