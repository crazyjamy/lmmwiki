"""월별 QA 본문에서 웹 위키의 최근 해결 목록과 월별 색인을 만든다."""
import re
from datetime import date


def render_qa(folder, name, markdown):
    months, records = [], []
    for path in sorted(folder.glob('qa-????-??.md'), reverse=True):
        month = path.stem[3:]
        lines = path.read_text(encoding='utf-8').splitlines()
        count = 0
        anchors = set()
        for i, line in enumerate(lines):
            if not line.startswith('## '):
                continue
            match = re.fullmatch(r'## (\d{4}-\d\d-\d\d) · (QA-\d{3,}) · (.+)', line)
            if not match:
                raise ValueError(f'{path.name} 해결 제목 형식 확인: {line}')
            day, number, title = match.groups()
            if date.fromisoformat(day).isoformat()[:7] != month:
                raise ValueError(f'{path.name}과 해결일 불일치: {day}')
            count += 1
            anchor = f'closed-{number.lower()}-{day}'
            if anchor in anchors:
                raise ValueError(f'{number} {day} 중복 기록')
            anchors.add(anchor)
            records.append((day, f'- {day} · [{number}]({path.name}#{anchor}) · {title}'))
            if path.name == name:
                lines[i] = f'<a id="{anchor}"></a>\n\n{line}'
        months.append(f'- [{month[:4]}년 {int(month[5:])}월]({path.name}) · {count}건')
        if path.name == name:
            body = '\n'.join(lines[lines.index('---', 1)+1:]).lstrip()
            return body if count else body + '\n\n이번 달에 종료한 항목이 없다.'
    records.sort(key=lambda item: item[0], reverse=True)
    recent = '\n'.join(row for _, row in records[:5]) or '아직 종료한 항목이 없다.'
    priorities = re.findall(r'^\| QA-\d+ \| (P[012])', markdown, re.M)
    summary = [f'**진행 {len(priorities)}건**']
    summary.extend(f'P{i} {priorities.count(f"P{i}")}건' for i in range(3))
    summary.append(f'누적 해결 기록 {len(records)}건')
    return (markdown.replace('<!-- qa-summary -->', ' · '.join(summary))
            .replace('<!-- qa-recent -->', recent)
            .replace('<!-- qa-months -->', '\n'.join(months)))
