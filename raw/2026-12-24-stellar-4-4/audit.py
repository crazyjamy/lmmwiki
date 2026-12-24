from pathlib import Path
import json, itertools, csv, re
html=Path('stars-4-4.html').read_text()
a=json.JSONDecoder().raw_decode(html.split('const stars=')[1])[0]
alt={int(i):s for i,s in re.findall(r"(\d+):'([^']+)'",html.split('const alt={')[1].split('}')[0])}
assert len(a)==50 and len(alt)==2
rows=[]
def common(x,y):
 return sum(1 for _ in itertools.takewhile(lambda t:t[0]==t[1],zip(x.split(),y.split())))
for (i,x),(j,y) in itertools.combinations(enumerate(a),2):
 rows.append([x['name'],y['name'],int(x['cue']==y['cue']),common(x['seq'],y['seq']),common(alt.get(i,x['seq']),alt.get(j,y['seq']))])
with open('pairs.csv','w') as f:
 w=csv.writer(f,lineterminator='\n')
 w.writerow(['a','b','sameGroup','commonStart','alternateStart']);w.writerows(rows)
print(len(rows),sum(r[2] for r in rows))
for i in (3,4):print([sum(r[i]>=n for r in rows) for n in range(1,4)])
