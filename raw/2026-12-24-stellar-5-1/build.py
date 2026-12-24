from pathlib import Path
import os
src=Path(os.environ['WIKI'])/'raw/2026-12-24-stellar-postcards/home-postcards.html'
s=src.read_text()
def sub(a,b):
 global s
 assert s.count(a)==1,a
 s=s.replace(a,b)
sub('stellar-410-original-card-v1','stellar-51-find-v1')
sub('별이 머무는 곳 · 공개판 엽서','별이 머무는 곳 · 다시 찾은 친구')
sub('4-10 · 체험 설정','5-1 · 체험 설정')
sub('</style><main>', '''#findStar{border-radius:22px;padding:0 10px;font-size:13px;color:var(--blue);background:#192838}
#findStar svg{display:inline-block;height:16px;width:16px;vertical-align:middle;margin:0 4px 0 0}
#results{display:grid;gap:6px}.segment{display:flex;gap:5px}.segment button{flex:1;font-size:13px;padding:4px}
#body .twin{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding-top:15px}.twin .orbit{width:min(24vw,100px);margin:14px auto 26px}
#body .twin button{width:100%}.twin article{min-width:0;text-align:center}
#findtext{min-height:44px}.caption{color:#b9cce4;font-size:13px;text-align:center}.hint{color:#f8d998;font-size:13px}
@media(max-width:350px){#findStar{padding:0 7px}#findStar svg{display:none}.twin .orbit{margin-bottom:18px}}
</style><main>''')
sub("+btn('notes',ic('journal'))", """+btn('findStar','<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M12 12L18 18"/></svg>별 찾기')+btn('notes',ic('journal'))""")
sub("['골드','반짝이','생활 수첩','체험 설정']","['골드','반짝이','별 찾기','생활 수첩','체험 설정']")
sub("function animate(d,v,fx=true){\n const el=q('.orbit'),node=q('.pose'),kind='own'", """function animate(d,v,fx=true,el=q('.orbit')){
 const node=el?.querySelector('.pose'),kind='own'""")
sub("function candidates(list){show('어느 별을 부를까요?',list.map(d=>item('pick'+d.uid,d)).join(''))}", """function candidates(list){show('어느 별을 부를까요?',list.map(d=>item('pick'+d.uid,d,'Lv.'+M.level(d.xp))).join('')+btn('findMore','다른 별 찾기','flat'))}""")
sub("const list=places.filter(p=>p.d.uid===id||Math.abs(x-p.x)<=22&&Math.abs(y-p.y)<=22).map(p=>p.d)", """const list=places.filter(p=>p.d.uid===id||Math.abs(x-p.x)<=22&&Math.abs(y-p.y)<=22).sort((l,r)=>Math.hypot(x-l.x,y-l.y)-Math.hypot(x-r.x,y-r.y)).map(p=>p.d)""")
i=s.index('function coins(){');j=s.index('function storage(){',i)
s=s[:i]+"""function coins(){
 const ds=home().map(d=>[d,M.goldProduction(s,d,now()).amount]).filter(x=>x[1]).sort(([a],[b])=>Number(b===focus())-Number(a===focus()))
 const total=ds.reduce((v,x)=>v+x[1],0)
 const explain=s.fairyOwned?'모아가 지금 받을 수 있는 골드를 한 번에 모아요.':'아래에서 고른 한 별의 골드만 받아요. 다른 별의 골드는 남아 있어요.'
 show('골드 받기',box('<b>'+explain+'</b><small>골드를 받아도 보고 있던 별은 그대로예요. 별마다 최대 30분치가 쌓여요.</small>')+
 (ds.length?(s.fairyOwned?btn('allgold','모아와 '+ds.length+'마리 모두 받기 · 기본 '+fmt(total),'primary')+'<small>한 별만 받으려면 아래에서 고르세요.</small>':'')+ds.map(([d,v])=>item('gold'+d.uid,d,'이 별만 '+fmt(v)+'골드 받기')).join(''):'<p>아직 골드가 모이고 있어요.</p>')+(!s.fairyOwned?btn('hire','모아 만나기 · 반짝이 80'):'')+btn('back','그만 보기','flat'))
}
""" +s[j:]
sub("return done(r.ok?'골드 +'+fmt(r.amount):", "return done(r.ok?(id==='allgold'?'모아와 모두 받았어요':name(other)+' 한 별만 받았어요')+' · 골드 +'+fmt(r.amount):")
sub("btn('travel2','루미의 탐험 수첩')","btn('moreFriends','다른 별 찾기')+btn('travel2','루미의 탐험 수첩')")
sub("if(id==='config')return settings()", """if(['findStar','findMore','moreFriends'].includes(id))return finder()
 if(id==='blind')return trial()
 if(id==='again')return trial(true)
 if(id==='left'||id==='right'||id==='unsure')return reveal(id)
 if(id==='config')return settings()""")
sub("function settings(){", Path('finder.js').read_text()+"\nfunction settings(){")
sub("btn('reset','이 조건으로 새로 시작','primary')", "btn('reset','이 조건으로 새로 시작','primary')+btn('blind','움직임으로 다시 찾기')")
Path('find-5-1.html').write_text(s)
def original(html):
 return html[html.index(" const root=q('#album')"):html.index("function playWith(")]
assert original(s)==original(src.read_text())
