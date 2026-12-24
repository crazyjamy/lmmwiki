import csv
rows=list(csv.DictReader(open('points.csv')))
assert len(rows)==144
out=csv.writer(open('summary.csv','w',newline=''),lineterminator='\n')
out.writerow('width,n,mode,points,direct,choice,wrong,reward,blocked,blank,over4,max,centerReach,centerDirect'.split(','))
for w in [0,320,390,820]:
 for n in [0,3,20,50]:
  for mode in 'ABCD':
   block=[r for r in rows if (not w or int(r['width'])==w) and (not n or int(r['n'])==n) and r['mode']==mode]
   values=[sum(int(x[k]) for x in block) for k in 'direct choice wrong reward blocked blank over4 max centerReach centerDirect'.split()]
   values[7]=max(int(x['max']) for x in block)
   out.writerow([w,n,mode,sum(values[:6]),*values])
