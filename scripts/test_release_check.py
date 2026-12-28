from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from release_check import latest_release, render_release, stale_releases

ROW = '| [{n}](release-history-2026-12.md#public{n}) | 내용 | 12-27 · [{c}](https://example.com/{c}) |\n'


class ReleaseTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        (self.root / 'wiki').mkdir()
        self.write('wiki/release-history.md', ROW.format(n=100, c='aaaaaaa') + ROW.format(n=99, c='bbbbbbb'))
        self.current(100, 'aaaaaaa')

    def write(self, name, text):
        (self.root / name).write_text(text, encoding='utf-8')

    def current(self, n, c):
        self.write('wiki/save-release.md', f'- 기준 날짜: 2026-12-27 · [공개 {n}](x)\n| [공개 게임](x) | [공개 {n} · {c}](x) |\n')
        self.write('README.md', f'- 현행 공개 기준: main **[공개 {n} · {c}](x)**\n')
        self.write('wiki/index.md', f'- 기준 날짜: 2026-12-27 · 공개 {n}\n')

    def test_same_release(self):
        self.assertEqual(latest_release(self.root)[0], '100')
        self.assertEqual(stale_releases(self.root), [])

    def test_old_release_lists_every_place(self):
        self.current(99, 'bbbbbbb')
        self.assertEqual(len(stale_releases(self.root)), 4)

    def test_wrong_commit_and_missing_number(self):
        self.current(100, 'bbbbbbb')
        self.assertEqual(len(stale_releases(self.root)), 2)
        self.write('wiki/index.md', '- 기준 날짜: 2026-12-27\n')
        self.assertIn('wiki/index.md · 기준 날짜: 공개 번호 없음', stale_releases(self.root))

    def test_qa_mark(self):
        self.assertEqual(render_release(self.root, '공개 <!-- qa-release -->'),
                         '공개 [공개 100](release-history-2026-12.md#public100)')


if __name__ == '__main__':
    unittest.main()
