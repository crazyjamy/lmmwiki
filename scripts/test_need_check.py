import unittest
from pathlib import Path
from need_check import LIST, MARK, TOTAL, badges, fill, find, is_live


class NeedCheckTest(unittest.TestCase):
    def test_name_comes_from_marked_cell(self):
        row = f'| <a id="t-1"></a>**[놀기](a.md)** {MARK}<br>T-1 | 규칙 |\n| 2026 | 외형 [제안](b.md) {MARK} | 근거 |\n- 항목 {MARK}'
        self.assertEqual(find(row), ['놀기', '외형 제안', '항목'])

    def test_two_marks_in_one_line_fail(self):
        with self.assertRaises(SystemExit):
            find(f'{MARK} {MARK}')

    def test_list_total_and_empty(self):
        pages = [(Path('/w/wiki/design/a.md'), '색상', ['가', '나'])]
        out = fill(f'{TOTAL}건\n{LIST}', pages, Path('/w/wiki'))
        self.assertIn('2건', out)
        self.assertIn('| [나](design/a.md#need-check-2) | 색상 |', out)
        self.assertIn('지금은 없다', fill(LIST, [], Path('/w/wiki')))

    def test_badges_are_numbered(self):
        self.assertIn('id="need-check-2"', badges('<code>확인 필요</code><code>확인 필요</code>'))

    def test_done_marks_are_not_counted(self):
        self.assertEqual(find('| 항목 `완료` | 결과 |'), [])
        self.assertEqual(badges('<code>완료</code>'), '<span class="is-done">완료</span>')

    def test_history_is_ignored(self):
        self.assertFalse(is_live(Path('a-history.md'), {'메뉴': 'x', '목차': '이력'}))
        self.assertFalse(is_live(Path('log.md'), {'메뉴': 'x'}))
        self.assertTrue(is_live(Path('a.md'), {'메뉴': 'x'}))


if __name__ == '__main__':
    unittest.main()
