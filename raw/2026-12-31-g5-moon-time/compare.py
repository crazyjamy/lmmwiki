import csv,statistics
def load(n):
 return list(csv.DictReader(open(str(n)+'.csv')))
base=load(90)
for n in [90,75,70,60]:
 a=load(n)
 assert len(a)==len(base)==180
 for r,b in zip(a,base):
  assert all(r[k]==b[k] for k in ('n','sch','seed','date'))
  assert r['dg']==r['db']=='0' and r['dm']=='0/0/0'
 print(n,'changes',[(k,sum(r[k]!=b[k] for r,b in zip(a,base))) for k in ['lv','gold','sparkles','giftOK','craft','discovered','firstMoa']])
 for size in [3,6,12,30,50]:
  q=[r for r in a if r['n']==str(size) and r['sch']=='3']
  print(size,[statistics.median(int(r['lv']) for r in q if r['date']==str(day)) for day in [30,90,180]],*[statistics.median(int(r[k]) for r in q if r['date']=='180') for k in ('gold','sparkles','giftOK','craft')])
