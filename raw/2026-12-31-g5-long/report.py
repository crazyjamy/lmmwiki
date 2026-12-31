import csv,statistics
def rows(m):
 a=list(csv.DictReader(open(m+'.csv')))
 assert len(a)==180 and all(r['dg']==r['db']=='0' and r['dm']=='0/0/0' for r in a)
 return a
base=rows('short')
print('mode,lvDiff,maxDiff,n,date,level,trips,stock0,stock1,stock2,gift,craft,gold,sparkles')
for m in ('short','half','two','mixed','need','alternate/mixed','alternate/need'):
 a=rows(m)
 assert all(all(x[k]==y[k] for k in ('date','seed','n','sch')) for x,y in zip(a,base))
 diffs=[abs(int(x['lv'])-int(y['lv'])) for x,y in zip(a,base)]
 for n in (3,6,12,30,50):
  for day in (30,90,180):
   q=[r for r in a if r['sch']=='3' and int(r['n'])==n and int(r['date'])==day]
   print(m,sum(v!=0 for v in diffs),max(diffs),n,day,*[statistics.median(int(r[k]) for r in q) for k in ('lv','tripCount','stock0','stock1','stock2','giftOK','craft','gold','sparkles')],sep=',')
