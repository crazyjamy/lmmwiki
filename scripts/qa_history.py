"""월별 QA 본문에서 웹 위키의 QA 요약·번호 색인·최근 해결 목록·월별 색인을 만든다.

- qa.md의 `<!-- qa-summary -->`: 진행·점검 계획·우선순위·누적 해결 건수
- qa.md의 `<!-- qa-index -->`: 진행·점검 계획 번호, 월별 해결 건수, 다음 발급 번호
- qa.md의 `<!-- qa-recent -->`: 최근 해결 5건
- qa.md의 `<!-- qa-months -->`: 달마다 해결 건수와 번호(각 해결 기록으로 연결)
- qa-YYYY-MM.md: 첫 해결 기록 앞에 그 달의 해결 건수와 번호를 자동으로 넣는다
"""
import re
from datetime import date

OPEN_ROW = re.compile(r'^\| (QA-(\d{3,})) \| (P[012])', re.M)
SECTIONS = {'issues': '진행', 'plans': '점검 계획'}


def qa_number(n):
    return f'QA-{n:03d}'


def open_items(markdown):
    """qa.md 표의 번호를 표가 속한 구역(앵커)별로 모은다. 세부 번호(QA-002-1)는 제외한다."""
    items, section = [], None
    for line in markdown.splitlines():
        anchor = re.fullmatch(r'<a id="([^"]+)"></a>', line.strip())
        if anchor:
            section = anchor.group(1)
            continue
        row = OPEN_ROW.match(line)
        if row and section in SECTIONS:
            items.append((section, row.group(1), int(row.group(2)), row.group(3)))
    return items


def closed_records(folder):
    """월별 문서의 해결 기록을 읽어 (달, 파일, 기록) 목록으로 돌려준다. 최신 달이 먼저 온다."""
    months = []
    for path in sorted(folder.glob('qa-????-??.md'), reverse=True):
        month = path.stem[3:]
        lines = path.read_text(encoding='utf-8').splitlines()
        records, anchors = [], set()
        for i, line in enumerate(lines):
            if not line.startswith('## '):
                continue
            match = re.fullmatch(r'## (\d{4}-\d\d-\d\d) · QA-(\d{3,}) · (.+)', line)
            if not match:
                raise ValueError(f'{path.name} 해결 제목 형식 확인: {line}')
            day, number, title = match.groups()
            if date.fromisoformat(day).isoformat()[:7] != month:
                raise ValueError(f'{path.name}과 해결일 불일치: {day}')
            anchor = f'closed-qa-{number}-{day}'
            if anchor in anchors:
                raise ValueError(f'QA-{number} {day} 중복 기록')
            anchors.add(anchor)
            records.append({'line': i, 'day': day, 'number': int(number), 'title': title,
                            'anchor': anchor, 'file': path.name})
        months.append((month, path, lines, records))
    return months


def number_links(records, prefix):
    ordered = sorted(records, key=lambda r: (r['number'], r['day']))
    return ' · '.join(f'[{qa_number(r["number"])}]({prefix}#{r["anchor"]})' for r in ordered)


def month_label(month):
    return f'{month[:4]}년 {int(month[5:])}월'


def render_month(lines, records):
    """월별 문서 본문: 기록마다 앵커를 붙이고, 첫 기록 앞에 그 달의 건수와 번호를 넣는다."""
    lines = list(lines)
    for r in records:
        lines[r['line']] = f'<a id="{r["anchor"]}"></a>\n\n{lines[r["line"]]}'
    body_start = lines.index('---', 1) + 1
    if records:
        summary = f'**이번 달 해결 {len(records)}건** · {number_links(records, "")}\n'
        first = records[0]['line']
        lines[first] = summary + '\n' + lines[first]
    body = '\n'.join(lines[body_start:]).lstrip()
    return body if records else body + '\n\n이번 달에 종료한 항목이 없다.'


def render_qa(folder, name, markdown):
    months = closed_records(folder)
    for month, path, lines, records in months:
        if path.name == name:
            return render_month(lines, records)

    everything = [r for *_, records in months for r in records]
    recent = sorted(everything, key=lambda r: (r['day'], r['number']), reverse=True)[:5]
    recent_text = '\n'.join(
        f'- {r["day"]} · [{qa_number(r["number"])}]({r["file"]}#{r["anchor"]}) · {r["title"]}'
        for r in recent) or '아직 종료한 항목이 없다.'
    month_text = '\n'.join(
        f'- [{month_label(month)}]({path.name}) · {len(records)}건'
        + (f' · {number_links(records, path.name)}' if records else '')
        for month, path, _, records in months)

    items = open_items(markdown)
    # 같은 번호의 재사용은 직전 해결 기록을 명시한 재발에만 허용한다.
    previous = {}
    for _, _, lines, records in reversed(months):
        for i, record in sorted(enumerate(records), key=lambda pair: pair[1]['day']):
            number = qa_number(record['number'])
            end = records[i+1]['line'] if i+1 < len(records) else len(lines)
            body = '\n'.join(lines[record['line']:end])
            if number in previous and '(' + previous[number] + ')' not in body:
                raise ValueError(f'{number} 중복 해결 또는 직전 이력 링크 누락: {previous[number]}')
            previous[number] = record['file'] + '#' + record['anchor']
    seen = set()
    for _, number, _, _ in items:
        if number in seen:
            raise ValueError(f'qa.md 진행 목록·점검 계획에 {number} 중복')
        if number in previous:
            row = next(line for line in markdown.splitlines() if line.startswith('| ' + number + ' | P'))
            if '(' + previous[number] + ')' not in row:
                raise ValueError(f'{number} 재사용 또는 재발 링크 누락: {previous[number]}')
        seen.add(number)
    issues = [i for i in items if i[0] == 'issues']
    plans = [i for i in items if i[0] == 'plans']
    priorities = [i[3] for i in issues]
    summary = [f'**진행 {len(issues)}건**']
    summary.extend(f'P{i} {priorities.count(f"P{i}")}건' for i in range(3))
    summary.append(f'점검 계획 {len(plans)}건')
    summary.append(f'누적 해결 기록 {len(everything)}건')

    used = [i[2] for i in items] + [r['number'] for r in everything]
    next_number = qa_number(max(used, default=0) + 1)
    index = []
    for key, label in SECTIONS.items():
        found = [i for i in items if i[0] == key]
        if found:
            index.append(f'{label} ' + ' · '.join(f'[{i[1]}](#{key})' for i in found))
    for month, path, _, records in months:
        if records:
            index.append(f'[{month_label(month)} 해결 {len(records)}건](#qa-months)')
    index.append(f'**다음 번호 {next_number}**')
    index_text = '**번호 찾기** · ' + ' · '.join(index)

    return (markdown.replace('<!-- qa-summary -->', ' · '.join(summary))
            .replace('<!-- qa-index -->', index_text)
            .replace('<!-- qa-recent -->', recent_text)
            .replace('<!-- qa-months -->', month_text))
