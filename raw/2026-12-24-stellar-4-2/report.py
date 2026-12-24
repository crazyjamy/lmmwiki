import json
for s in map(json.loads,open('detail.jsonl')):
 pts=s['points']
 print(s['width'],s['height'],s['n'],s['mode'],sum(x['mid']!=x['uid'] for x in pts),s['covered'],s['tapped'],s['selected'],sum(a!=b for a,b in zip(s['base'],s['spread'])),sum(bool(a[1]) for a in s['base']),sum(bool(a[1]) for a in s['spread']))
