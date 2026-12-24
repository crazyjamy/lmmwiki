import json,re
from pathlib import Path
pages={}
for n in range(3,11):
    page,=Path('../2026-12-24-stellar-5-'+str(n)).glob('*.html')
    pages[n]=page.read_text()
sky=re.search(r'url\(data:image/png;base64,[^)]+\)',pages[3]).group()
source=Path('sheet.template').read_text()
Path('review.html').write_text(source.replace('SKY',sky).replace('PAGES',json.dumps(pages,ensure_ascii=False).replace('<',r'\u003c')))
