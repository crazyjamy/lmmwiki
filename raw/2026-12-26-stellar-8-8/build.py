import json,re
from pathlib import Path
pages={}
for n in range(1,8):
    page,=Path('..').glob('2026-12-*-stellar-8-'+str(n)+'/sky.html')
    pages[n]=page.read_text()
sky=re.search(r'url\(data:image/png;base64,[^)]+\)',pages[3]).group()
source=Path('sheet.template').read_text()
Path('review.html').write_text(source.replace('SKY',sky).replace('PAGES',json.dumps(pages,ensure_ascii=False).replace('<',r'\u003c')))
