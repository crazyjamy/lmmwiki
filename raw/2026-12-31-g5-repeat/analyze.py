import csv,statistics as st
from pathlib import Path
fields='tripCount tripMat2 boughtMat2 giftMat2 craftMat2 designMat2 stock2 stock0 stock1 tripGold production gold sparkles lv craft ornaments giftOK discovered'.split()
def load(file):
 rows=list(csv.DictReader(open(file)))
 assert len(rows)==180
 for r in rows:
  assert r['dg']==r['db']=='0' and r['dm']=='0/0/0'
  assert int(r['stock2'])==sum(int(r[k]) for k in fields[1:3])-sum(int(r[k]) for k in fields[3:6])
 return rows
with open('summary.csv','w') as out:
 w=csv.writer(out,lineterminator='\n');w.writerow(['mode','n','sch','date']+fields)
 for p in sorted(Path('.').glob('70-*.csv')):
  if not Path('90'+p.name[2:]).exists():continue
  a,b=load(p),load('90'+p.name[2:])
  for x,y in zip(a,b): assert all(x[k]==y[k] for k in ('n','sch','seed','date'))
  for group in (b,a):
   for n in ['3','6','12','30','50']:
    for sch in ('1','3','5','weekend'):
     for day in ('30','90','180'):
      q=[x for x in group if (x['n'],x['sch'],x['date'])==(n,sch,day)]
      assert len(q)==3
      vals=[st.median(int(x[k]) for x in q) for k in fields]
      w.writerow([q[0]['mode'],n,sch,day]+vals)
      if (n,sch,day)==('12','3','180'):print(q[0]['mode'],*vals)
  print(p.stem,'level change',sum(x['lv']!=y['lv'] for x,y in zip(a,b)),max(abs(int(x['lv'])-int(y['lv'])) for x,y in zip(a,b)))
