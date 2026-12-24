import csv,json,statistics as st,math
data=list(map(json.loads,open('measure.jsonl')))
def p95(a):return sorted(a)[math.ceil(.95*len(a))-1]
def agg(rows):
 scans=[d for r in rows for d in r['scan']]
 frames=[x for r in rows for x in r['frames']]
 total=len(scans)*25
 return [len(rows),len(rows[0]['scan']),rows[0]['before'],round(st.median(d['size'] for d in scans),1),sum(d['mid']!=d['uid'] for d in scans),len(scans),round(100*sum(d['other'] for d in scans)/total,1),round(100*sum(25-d['other']-d['own'] for d in scans)/total,1),round(p95(frames),1),sum(x>25 for x in frames),len(frames),round(st.median(r['taskPct'] for r in rows),1),round(st.median(r['tap']['ms'] for r in rows),1),sum(str(r['target'])==r['tap']['selected']==r['tap']['down'] for r in rows),*[round(st.median(x for r in rows for x in r['scene'][key])*1000,2) for key in ('full','subset')]]
with open('summary.csv','w') as f:
 out=csv.writer(f,lineterminator='\n')
 out.writerow('width,n,mode,runs,visible,gold300,artWidth,centerMiss,centers,otherPct,emptyPct,frameP95,over25,frames,taskPct,tap2rafMs,tapOK,sceneUs,subsetUs'.split(','))
 for key in dict.fromkeys((r['width'],r['n'],r['mode']) for r in data):
  out.writerow([*key,*agg([r for r in data if (r['width'],r['n'],r['mode'])==key])])
