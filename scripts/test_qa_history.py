from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from qa_history import render_qa

OPEN = '''<!-- qa-summary -->
<!-- qa-index -->

<a id="issues"></a>

| QA-010 | P1 · UI | 수정 중 | 내용 |

<a id="plans"></a>

| QA-002 | P0 · BAL | 점검 중 | 내용 |
| QA-002-1 | 골드 | 확인 |

<a id="recent-qa"></a>
'''


class HistoryTest(unittest.TestCase):
    def test_across_months(self):
        with TemporaryDirectory() as tmp:
            folder = Path(tmp)
            source = '<!-- qa-recent -->'
            self.assertIn('아직 종료', render_qa(folder, 'qa.md', source))
            for month in ['2026-12', '2027-01']:
                path = folder / f'qa-{month}.md'
                link = '' if month == '2026-12' else '[이전](qa-2026-12.md#closed-qa-00{i}-2026-12-0{i})'
                path.write_text('---\n목차: 월별\n---\n# 이력\n' + ''.join(
                    f'## {month}-0{i} · QA-00{i} · 검증\n' + link.format(i=i) + '\n' for i in [3, 2, 1]))
            recent = render_qa(folder, 'qa.md', source).splitlines()
            self.assertEqual(len(recent), 5)
            self.assertIn('2027-01-03', recent[0])
            self.assertIn('2026-12-02', recent[-1])
            for row in recent:
                name, anchor = row.split('](')[1].split(')')[0].split('#')
                self.assertIn(f'id="{anchor}"', render_qa(folder, name, ''))
            months = render_qa(folder, 'qa.md', '<!-- qa-months -->').splitlines()
            self.assertEqual(len(months), 2)
            self.assertIn('2027년 1월', months[0])
            self.assertIn('3건 · [QA-001](qa-2027-01.md#closed-qa-001-2027-01-01)', months[0])
            month = render_qa(folder, 'qa-2027-01.md', '')
            self.assertIn('**이번 달 해결 3건** · [QA-001](#closed-qa-001-2027-01-01)', month)
            self.assertLess(month.index('이번 달 해결'), month.index('## 2027-01-03'))
            path.write_text('## 2026-12-15 · QA-009 · 검증')
            with self.assertRaises(ValueError):
                render_qa(folder, 'qa.md', source)

    def test_reopen_requires_previous_link(self):
        with TemporaryDirectory() as tmp:
            folder = Path(tmp)
            record = '## 2026-12-01 · QA-010 · 첫 해결\n'
            path = folder / 'qa-2026-12.md'
            path.write_text(record)
            with self.assertRaises(ValueError):
                render_qa(folder, 'qa.md', OPEN)
            link = '[이전](qa-2026-12.md#closed-qa-010-2026-12-01)'
            render_qa(folder, 'qa.md', OPEN.replace('수정 중', link))
            path.write_text('## 2026-12-02 · QA-010 · 다른 원인\n' + record)
            with self.assertRaises(ValueError):
                render_qa(folder, 'qa.md', '')

    def test_index_and_next_number(self):
        with TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder / 'qa-2026-12.md').write_text(
                '---\n목차: 월별\n---\n# 이력\n## 2026-12-20 · QA-015 · 검증\n## 2026-12-18 · QA-001 · 검증\n')
            page = render_qa(folder, 'qa.md', OPEN)
            self.assertIn('**진행 1건** · P0 0건 · P1 1건 · P2 0건 · 점검 계획 1건 · 누적 해결 기록 2건', page)
            self.assertIn('진행 [QA-010](#issues)', page)
            self.assertIn('점검 계획 [QA-002](#plans)', page)
            self.assertNotIn('QA-002-1](', page)
            self.assertIn('[2026년 12월 해결 2건](#qa-months)', page)
            self.assertIn('**다음 번호 QA-016**', page)
            empty = render_qa(folder, 'qa-2027-01.md', '') if (folder / 'qa-2027-01.md').exists() else ''
            self.assertEqual(empty, '')
            with self.assertRaises(ValueError):
                render_qa(folder, 'qa.md', OPEN.replace('| QA-002 | P0', '| QA-010 | P0'))
            (folder / 'qa-2027-01.md').write_text('---\n목차: 월별\n---\n# 이력\n')
            self.assertIn('종료한 항목이 없다', render_qa(folder, 'qa-2027-01.md', ''))


if __name__ == '__main__':
    unittest.main()
