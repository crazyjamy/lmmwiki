import json,base64,csv
from pathlib import Path
raw=list(map(json.loads,open('measure.jsonl')))
records=[]
for row in csv.DictReader(open('summary.csv')):
 w,n,m=int(row['width']),int(row['n']),row['mode']
 r=next(t for t in raw if (t['width'],t['n'],t['mode'])==(w,n,m))
 records.append(dict(w=w,n=n,m=m,rate=row['otherPct'],points=r['scan'],img=base64.b64encode(Path(f'{w}-{n}-{m}.png').read_bytes()).decode()))
Path('space-4-2.html').write_text('''<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>별이 머무는 곳 · 공간 비교</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0a1020;color:#f2f4ff;font:15px/1.6 system-ui,sans-serif;word-break:keep-all}main{max-width:900px;display:grid;grid-template-columns:1fr 390px;gap:36px;margin:auto;padding:24px 16px;align-items:start}h1{font-size:27px;line-height:1.35;letter-spacing:-1px;margin:10px 0}small,label,p{color:#b7c2da}b{color:#ffda91}button,select{font:inherit;min-height:44px;cursor:pointer;padding:7px 11px;border:1px solid #495670;border-radius:12px;background:#182138;color:inherit}button[aria-pressed=true],#go{color:#101622;background:#ffdf9f;border-color:transparent}nav{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}article{background:#151e34;border-radius:18px;padding:16px;margin:16px 0}#photo{position:relative;margin:auto;touch-action:manipulation;cursor:crosshair;overflow:hidden;border-radius:20px}img{display:block;width:100%;user-select:none}i{position:absolute;transform:translate(-50%,-50%);width:22px;height:22px;border:2px solid #ff886c;border-radius:50%;pointer-events:none}#goal{width:56px;height:56px;border-radius:50%;flex:none}section{display:flex;align-items:center;gap:10px;flex-wrap:wrap}#result{flex:1;min-width:120px}#note{margin:8px 0}summary{cursor:pointer}input{accent-color:#ffd381}#stage{max-width:100%}
@media(max-width:760px){main{display:flex;flex-direction:column;padding:12px 8px;gap:10px}aside{width:100%}h1{font-size:21px}#stage{margin:auto;width:100%}article{padding:10px;margin:8px 0}button{font-size:14px}nav{margin:8px 0}#stage{overflow:hidden;border-radius:14px}#photo{margin-top:-72%}#photo.short{margin-top:-55%}}
</style>
<main><aside><small>별이 머무는 곳　/　기획 실험 4-2</small><h1>어떤 별을 다시 찾고 싶나요?</h1>
<section><select id="width" aria-label="화면 크기"><option value="390">390 × 844</option><option value="320">320 × 568</option></select><label><input type="checkbox" id="heat"> 다른 별에 닿는 곳 표시</label></section>
<nav></nav><article><b id="metric"></b><div id="note"></div></article>
<section><button id="go">별 찾기</button><div id="goal" hidden></div><div id="result" aria-live="polite">시작하면 그림 속 같은 별을 눌러 보세요.</div></section>
<details><summary>측정 방법과 한계</summary><p>공개 78의 가상 저장으로 촬영한 정지 화면입니다. 모바일에서는 상단 하늘을 일부 생략합니다. 원본 화면 너비보다 좁으면 축소됩니다. 붉은 원은 별 중심 기준 가로·세로 ±12px의 25지점 중 하나 이상이 이웃 별에 닿은 경우입니다. 수치는 전체 검사 지점 중 이웃에 닿은 비율로 사람의 오탭률과 다릅니다.</p><p>별 찾기는 현재 그림에서 가장 가까운 별의 중심 18px 이내로 판정합니다. 첫 선택까지의 시간과 빗나간 횟수는 이 화면에서만 확인합니다. 실제 게임의 터치 판정과 다릅니다. 가려진 별은 정답 보기로 확인하세요. 저장과 통신은 없습니다.</p></details>
</aside><div id="stage"><div id="photo"><img alt="공개판 은하계 비교용 화면" draggable="false"><div id="marks"></div></div></div></main>
<script>
const rows=DATA, q=s=>document.querySelector(s), names=['전체 50','공간 분산','주변 강조','3만 표시','6만 표시','20마리','6마리','3마리','1마리']
let index=0,row,target,start,miss,first
function ring(p,color){let el=document.createElement('i');el.style.left=p.x/row.w*100+'%';el.style.top=p.y/(row.w===390?844:568)*100+'%';if(color)el.style.borderColor=color;q('#marks').append(el)}
function mark(){q('#marks').replaceChildren();if(q('#heat').checked)row.points.filter(p=>p.other).forEach(p=>ring(p))}
function show(){
 row=rows.filter(r=>r.w==q('#width').value)[index];target=null;q('#goal').hidden=true;q('#go').textContent='별 찾기';q('#result').textContent='시작하면 그림 속 같은 별을 눌러 보세요.'
 q('#stage').style.maxWidth=row.w+'px';q('#photo').classList.toggle('short',row.w===320);q('img').src='data:image/png;base64,'+row.img
 q('#metric').textContent='보유 '+row.n+' · 화면 '+row.points.length+' · 이웃에 닿음 '+row.rate+'%'
 q('#note').textContent=['한 공간의 별을 모두 표시합니다.','기존 자동 분산으로 세 공간 중 첫 공간을 봅니다. 친구 구성이 달라질 수 있습니다.','선택한 솔라와 가까운 다섯 별을 남기고 나머지를 흐리게 했습니다.','50마리 자리 그대로 가까운 세 마리만 보입니다.','50마리 자리 그대로 가까운 여섯 마리만 보입니다.'][index]||'처음부터 '+row.n+'마리만 사는 공간입니다.'
 q('#note').textContent+=' 중심이 빗나간 별 '+row.points.filter(p=>p.mid!==p.uid).length+'마리.'
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));mark()
}
names.forEach((v,i)=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>{index=i;show()};q('nav').append(b)})
q('#width').onchange=show;q('#heat').onchange=mark
function finish(msg){mark();ring(target,'#7fffdc');target=null;q('#go').textContent='다시 찾기';q('#result').textContent=msg}
q('#go').onclick=()=>{
 if(target)return finish('민트색 원이 찾던 별이에요.')
 q('#heat').checked=false;mark()
 let a=row.points.filter(p=>p.mid===p.uid);if(!a.length)a=row.points
 target=a[Math.floor(Math.random()*a.length)];let el=q('#goal');el.hidden=false
 el.style.background='url('+q('img').src+') '+(28-target.x*2)+'px '+(28-target.y*2)+'px / '+row.w*2+'px auto no-repeat'
 q('#result').textContent='이 별을 찾아보세요.';q('#go').textContent='정답 보기';miss=0;first=null;start=performance.now()
}
q('#photo').onclick=e=>{
 if(!target)return
 let box=q('img').getBoundingClientRect(),x=(e.clientX-box.x)*row.w/box.width,y=(e.clientY-box.y)*row.w/box.width
 let dist=p=>Math.hypot(x-p.x,y-p.y),p=[...row.points].sort((a,b)=>dist(a)-dist(b))[0],t=((performance.now()-start)/1000).toFixed(1)
 first??=t
 if(dist(p)<=18&&p===target)finish('첫 선택 '+first+'초 · 찾기 '+t+'초 · 빗나감 '+miss+'회')
 else q('#result').textContent='다시 찾아볼까요? 빗나감 '+(++miss)+'회'
}
show()
</script></html>'''.replace('DATA',json.dumps(records,separators=(',',':'))))
