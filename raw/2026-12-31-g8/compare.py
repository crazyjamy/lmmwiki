import csv,statistics,sys
from pathlib import Path
root=Path(sys.argv[1])
tables={'public':root/'2026-12-31-star-tempo-full-economy/full-base.csv','one':root/'2026-12-31-tempo-e/summary.csv','none':'none.csv','all':'all.csv','guidedOne':'guidedOne.csv','guidedAll':'guidedAll.csv'}
cols='lv active stored discovered lv6 gold sparkles giftOK craft wishTry wishOK wishSparkles firstMoa slotBlocked'.split()
with open('comparison.csv','w',newline='') as out:
 w=csv.writer(out,lineterminator='\n');w.writerow(['mode','n','sch','date',*cols])
 for mode,path in tables.items():
  rows=[r for r in csv.DictReader(open(path)) if r.get('style','balanced')=='balanced']
  assert len(rows)==180
  assert all(float(r['dg'])==float(r['db'])==0 and r['dm']=='0/0/0' for r in rows)
  for n in ['3','6','12','30','50']:
   for sch in ['1','3','5','weekend']:
    for date in ['30','90','180']:
     sample=[r for r in rows if (r['n'],r['sch'],r['date'])==(n,sch,date)]
     assert {r['seed'] for r in sample}=={'23','71','139'} and len(sample)==3
     vals=[round(statistics.median(float(r[k]) for r in sample),3) if all(r[k] for r in sample) else '' for k in cols]
     w.writerow([mode,n,sch,date,*vals])
