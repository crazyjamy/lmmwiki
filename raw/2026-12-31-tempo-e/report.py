import json,statistics,csv,sys
from pathlib import Path
from collections import Counter
allrows=[]
for name in ['full-','full-mixed-']:
 rows=json.loads(Path(name+'actual.json').read_text())
 old=list(csv.DictReader(open('../2026-12-31-star-tempo-full-economy/'+name+'E.csv')))
 assert len(rows)==len(old)
 diff=Counter()
 for a,b in zip(rows,old):
  assert [str(a[k]) for k in ['n','seed','style','date','sch']]==[b[k] for k in ['n','seed','style','date','sch']]
  for key in ('lv','gold','sparkles','discovered','giftOK','craft','obs','slotBlocked'):
   if str(a[key])!=b[key]:diff[key]+=1
  assert not any(a['balance']) and not a['dg'] and not a['db'] and a['dm']=='0/0/0'
 print(name,len(rows),diff)
 allrows+=rows
with open('summary.csv','w') as f:
 keys=[k for k in allrows[0] if k not in ['keys','initial','balance','parts','ledger']]
 out=csv.DictWriter(f,fieldnames=keys,extrasaction='ignore',lineterminator='\n');out.writeheader();out.writerows(allrows)
with open('materials.csv','w') as f:
 w=csv.writer(f,lineterminator='\n'); w.writerow(['style','n','sch','seed','date','part','initial','in','out','final','delta'])
 for a in allrows:
  for i,pair in enumerate(a['keys']):
   inc,spent=map(sum,zip(*(v[i] for v in a['parts'].values())))
   w.writerow([a[k] for k in ['style','n','sch','seed','date']]+['.'.join(pair),a['initial'][i],inc,spent,a['initial'][i]+inc-spent,a['balance'][i]])
for n in [3,6,12,30,50]:
 for sch in ['1','3','5','weekend']:
  rows=[r for r in allrows if r['style']=='balanced' and r['n']==n and r['sch']==sch]
  print(n,sch,[statistics.median(r['lv'] for r in rows if r['date']==d) for d in [30,90,180]],*[statistics.median(r[k] for r in rows if r['date']==180) for k in ['gold','sparkles','giftOK','craft','discovered','slotBlocked']])
