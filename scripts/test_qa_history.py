from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from qa_history import render_qa


class HistoryTest(unittest.TestCase):
    def test_across_months(self):
        with TemporaryDirectory() as tmp:
            folder = Path(tmp)
            source = '<!-- qa-recent -->'
            self.assertIn('아직 종료', render_qa(folder, 'qa.md', source))
            for month in ['2026-12', '2027-01']:
                path = folder / f'qa-{month}.md'
                path.write_text('---\n목차: 월별\n---\n# 이력\n' + ''.join(
                    f'## {month}-0{i} · QA-00{i} · 검증\n' for i in [3, 2, 1]))
            recent = render_qa(folder, 'qa.md', source).splitlines()
            self.assertEqual(len(recent), 5)
            self.assertIn('2027-01-03', recent[0])
            self.assertIn('2026-12-02', recent[-1])
            for row in recent:
                name, anchor = row.split('](')[1].split(')')[0].split('#')
                self.assertIn(f'id="{anchor}"', render_qa(folder, name, ''))
            self.assertEqual(render_qa(folder, 'qa-history.md', '<!-- qa-months -->').count('3건'), 2)
            path.write_text('## 2026-12-15 · QA-009 · 검증')
            with self.assertRaises(ValueError):
                render_qa(folder, 'qa.md', source)


if __name__ == '__main__':
    unittest.main()
