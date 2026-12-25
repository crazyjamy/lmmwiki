const sky=['첫빛','물안개'],epoch=Date.UTC(2026,11,25,3),fid='cushion'
let rotation=false,n=20,state,t,mode,focus,paused,slot,event,diary,personal,shown,actors,scene,prior,here
const now=()=>epoch+Math.round(t*1000)
const home=i=>pub.starZone(state.dusts[i])
const placed=()=>state.decorations.includes(fid)
const zone=()=>placed()?pub.propZone(state,fid):-1
const near=i=>!!scene.get(i+1)?.near
const loc=i=>state.roomPositions.dust[i+1]
const bonus=()=>Math.round(pub.cushionBonus(state)*100)
function build(N,m){
 const s=pub.createState(epoch)
 s.roomLevel=25;s.ownedFurniture=[fid];s.furnitureLevels={[fid]:3}
 s.dusts=Array.from({length:N},(_,i)=>{
  const d={...s.dusts[0],uid:i+1,id:species(i).id,nickname:name(i),xp:8}
  d.goldRemaining=pub.goldInterval(s,d);d.goldAt=epoch+d.goldRemaining
  s.roomPositions.dust[d.uid]=i<2?{x:35+i*30,y:48}:{x:8+((i-2)%8)*12,y:14+Math.floor((i-2)/8)*3}
  return d
 })
 s.nextUid=N+1
 s.roomPositions.furniture[fid]={x:50,y:m===1?85:56}
 if(m!==3){
  if(!pub.toggleFurniture(s,fid,epoch).ok)throw Error('설치 실패')
  pub.setPropZone(s,fid,m===2?1:0)
 }
 return s
}
// Six pair slots stay reserved. Two solo slots per block use a fixed cast for comparison.
const solo=[0,1,2,3,0,4,1,5,6,0,7,1]
const pairs=[[0,1],[2,3],[0,4],[1,5],[6,7],[0,1]]
function cast(k){
 if(!rotation)return k%3===2?pairs[Math.floor(k/3)].slice():[solo[k-Math.floor(k/3)]]
 const start=Math.floor(k/3)*4
 return (k%3===2?[start+2,start+3]:[start+k%3]).map(i=>i%n)
}
function action(k,rule='solo'){
 const ids=cast(k)
 if(ids.length===2&&home(ids[0])!==home(ids[1]))ids.pop()
 const id=ids.find(i=>near(i))
 if(id!=null&&(ids.length===1||rule==='priority'))return {ids:[id],kind:'pod',z:home(id)}
 return {ids,kind:ids.length===2?'pair':k%2?'look':'rest',z:home(ids[0])}
}
function update(){
 const k=varied.findLastIndex(v=>v<=t)
 if(k!==slot){slot=k;event=action(k)}
 if(!event.done&&t-varied[k]>=10){
  event.done=true
  if(!event.cancel)diary.push({...event,at:varied[k]+10})
 }
}
function inspect(){
 scene=pub.lifeScene(state)
 pub.observeLife(state,now(),scene)
}
function reset(m=mode){
 mode=m;t=0;slot=-1;here=0;focus=0;paused=false;personal=null;shown='';diary=[];prior=[0,-1]
 state=build(n,m);inspect()
 $('pause').textContent='잠시 멈춤';$('size').textContent='보유 '+n+'마리 ⇄'
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode))
 draw()
}
function visit(z,i=prior[z]){
 if(!pub.viewZone(state,z))return
 here=z
 focus=i>=0&&home(i)===z?i:state.dusts.findIndex((_,j)=>home(j)===z)
 prior[z]=focus;shown='';draw()
}
function choose(i){
 if(personal)return
 focus=i;prior[here]=i;draw()
}
function mount(ids){
 const field=$('field')
 field.replaceChildren()
 actors=[]
 if(!ids.length&&here!==zone())return
 if(zone()===here){
  const pod=document.createElement('div');pod.id='pod';pod.innerHTML=pub.furnitureArt(fid,3)
  pod.style.left='50%';pod.style.top=state.roomPositions.furniture[fid].y+'%';field.append(pod)
 }
 const spark=document.createElement('span');spark.id='spark';field.append(spark)
 const guests=ids.filter(i=>i>=2)
 for(const i of ids){
  const b=document.createElement('button');b.className='actor';b.dataset.id=i
  b.innerHTML='<span class="art">'+svg(species(i),i)+'</span><b>'+name(i)+'</b>'
  b.onclick=()=>choose(i)
  const x=i<2?loc(i).x:((guests.indexOf(i)+.5)*100/guests.length),y=i<2?48:16
  b.style.left=x+'%';b.style.top=y+'%';field.append(b)
  const base=idleGiftFace({shape:'fluff'},3)
  actors.push({b,i,x,y,base,face:i<3?mountGiftFace(b.querySelector('.pet-gaze'),base,3):null})
 }
}
function sentence(e){
 const [i,j]=e.ids
 if(e.kind==='pod')return i===0?'밤이가 포드 쪽으로 데굴 굴러와 씩 웃어요.':'달이가 포드에 살짝 기대어 눈을 감아요.'
 if(e.kind==='pair')return name(i)+' ↔ '+name(j)+'　빛을 주고받아요.'
 if(e.kind==='hand')return name(i)+' 곁에 작은 빛이 내려앉아요.'
 return name(i)+(e.kind==='look'?' · 먼 별을 바라봐요.':' · 둥실 떠서 쉬어요.')
}
function draw(){
 update()
 const local=event.z===here&&!event.cancel
 const ids=new Set([0,1,focus,...(local?event.ids:[])])
 if(ids.size<5)ids.add(2)
 const visible=[...ids].filter(i=>i>=0&&home(i)===here)
 const key=here+'|'+zone()+'|'+visible.join()
 if(key!==shown){shown=key;mount(visible)}
 const u=t-varied[slot],active=personal||local&&u<10&&event
 const f=personal?personal.elapsed/6:Math.min(1,u/10)
 const wave=Math.sin(Math.PI*f),use=active?.kind==='pod'
 const spark=$('spark')
 if(spark){
  spark.hidden=!active
  if(active){
   const [a,b]=active.ids.map(i=>actors.find(o=>o.i===i))
   const q=b?(reduced ? .5 : wave**2):0
   spark.textContent=use?(a.i?'☾':'✧'):active.kind==='rest'?'⋯':'✦'
   spark.style.left=(use?50:a.x+(b?b.x-a.x:0)*q)+'%'
   spark.style.top=(use?39:Math.max(3,a.y+(b?b.y-a.y:0)*q-10))+'%'
  }
 }
 if($('pod'))$('pod').classList.toggle('lit',!!use)
 for(const {b,i,face,base} of actors){
  const on=active&&active.ids.includes(i)
  b.classList.toggle('chosen',focus===i)
  let dx=0,dy=0,angle=0
  if(!reduced){
   dy=2*Math.sin(t*1.3+i)
   if(on&&use){
    const ease=(1-Math.cos(Math.PI*Math.min(1,f*2.4)))/2
    dx=(i?-20:23)*wave;dy=wave*(i?7:-6);angle=i?-16*wave:360*ease
   }else if(on){dy-=wave*6;angle=wave*9}
  }
  b.style.transform='translate('+dx+'%,'+dy+'px)'
  b.querySelector('.art').style.transform='rotate('+angle+'deg)'
  if(face&&on&&f>.45&&f<.75){
   const plan=plans[i===2?1:0][i===1?'calm':'happy']
   face.draw(sampleGiftFace(plan,base,(f-.45)*4800))
  }else face?.reset()
 }
 $('headline').textContent=sky[here]+'　·　'+(zone()===here?'달 착륙 포드 Lv.3':zone()<0?'포드 미설치':'포드는 '+sky[zone()]+'에')
 $('sub').textContent=(rotation?'순환 · ':'집중 · ')+'이곳 '+state.dusts.filter((_,i)=>home(i)===here).length+'마리 중 '+visible.length+'마리 관찰　·　생산 +'+bonus()+'%'
 $('log').textContent=focus<0?'이곳에 사는 별이 없어요':name(focus)+' · '+(focus>1?'친구 관찰 중':near(focus)?'포드 곁에 있어요':'포드와 떨어져 있어요')
 $('read').textContent=active?sentence(active):t>=300?'수첩에서 오늘의 놀이를 살펴보세요.':'잠시 고요한 하늘이에요.'
 $('clock').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 $('fill').style.width=t/3+'%'
 $('play').disabled=focus<0||!!personal||paused||t>=300
 $('move').disabled=!!personal||t>=300||((focus<0||focus>1)&&zone()!==here)
 $('visit').disabled=!!personal
 $('visit').textContent=sky[1-here]+' 보기'
 $('pause').disabled=t>=300
 document.querySelector('main').dataset.sky=here
}
function show(title,body){
 $('heading').textContent=title;$('panel').innerHTML=body;$('close').textContent='하늘로 돌아가기'
 if(!$('sheet').open)$('sheet').showModal()
}
$('close').onclick=()=>$('sheet').close()
$('visit').onclick=()=>visit(1-here)
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'계속 보기':'잠시 멈춤'}
$('play').onclick=()=>{personal={ids:[focus],kind:'hand',elapsed:0,z:here};draw()}
$('size').onclick=()=>{n=70-n;reset()}
$('reset').onclick=()=>reset()
buttons.forEach((b,i)=>b.onclick=()=>reset(i))
$('move').onclick=()=>{
 const target=1-here,options=[]
 const has=zone()===here
 if(focus>=0&&focus<2)options.push(['star',name(focus)+'만'])
 if(has)options.push(['prop','포드만'])
 if(has&&focus>=0&&focus<2)options.push(['both',name(focus)+'와 포드 함께'])
 show('어디로 옮길까요?',options.length?'<p>'+sky[here]+' → '+sky[target]+'</p><select aria-label="옮길 대상" id="which">'+options.map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+'</select><div id="preview" class="note"></div><button class="primary" id="apply">옮기기</button>':'<p>밤이나 달이를 선택하거나 포드가 있는 하늘로 가세요.</p>')
 $('close').textContent='취소'
 if(!options.length)return
 function preview(){
  const v=$('which').value,star=v!=='prop',prop=v!=='star'
  const keys=[...(star?['star-'+(focus+1)]:[]),...(prop?[fid]:[])]
  const next=structuredClone(state)
  if(!pub.transferZone(next,next.dusts,keys,target))return
  const after=pub.lifeScene(next)
  $('preview').innerHTML=[0,1].map(i=>'<p>'+name(i)+' · '+sky[pub.starZone(next.dusts[i])]+' · '+(after.get(i+1).near?'포드 곁':'떨어져 있음')+'</p>').join('')+'<small>생산 +'+bonus()+'% 유지 · 끝낸 놀이와 기억은 남아요.</small>'
  $('apply').onclick=()=>{
   if(!pub.transferZone(state,state.dusts,keys,target))return
   if(!event.done&&((star&&event.ids.includes(focus))||(prop&&event.kind==='pod')))event.cancel=true
   inspect();buttons.forEach(b=>b.setAttribute('aria-pressed','false'))
   $('sheet').close();visit(target,star?focus:prior[target])
  }
 }
 $('which').onchange=preview;preview()
}
$('journal').onclick=()=>{
 const text=diary.slice().reverse().map(e=>'<p>'+Math.round(e.at)+'초 · '+sky[e.z]+'<br>'+sentence(e)+'</p>').join('')
 show('포드에 남은 온기','<button id="rotate">이번 순서 · '+(rotation?'모두 돌아가며':'밤이와 달이 중심')+' ⇄</button><small>누르면 순서를 바꿔 처음부터 비교해요.</small><hr><b>오래된 자리 · 공개판 기억</b><p>'+([0,1].filter(i=>state.life.memories.includes(String(i+1))).map(name).join(' · ')||'아직 없어요')+'</p><small>좋아하는 Lv.3 포드 곁에 있었던 기록이에요.</small><hr><b>이번에 마친 놀이</b>'+ (text||'<p>아직 끝난 놀이가 없어요.</p>'))
 $('rotate').onclick=()=>{rotation=!rotation;$('sheet').close();reset()}
}
function ready(s,at){return s.dusts.reduce((a,d)=>a+pub.goldProduction(s,d,at).amount,0)}
$('gold').onclick=()=>{
 const d=state.dusts[focus],g=d?pub.goldProduction(state,d,now()).amount:0
 show('은하계의 골드','<p>지갑 '+state.gold+' · 미수령 '+ready(state,now())+'</p><p>설치 중에는 모든 공간의 생산량이 9% 늘어요. 포드까지의 거리는 영향을 주지 않아요.</p><div class="note">같은 '+n+'마리의 5분 예상<br>설치 '+ready(build(n,0),epoch+300000)+' · 미설치 '+ready(build(n,3),epoch+300000)+'</div>'+(d?'<button id="claim" '+(g?'':'disabled')+'>'+name(focus)+' 골드 '+g+' 받기</button>':''))
 if(d)$('claim').onclick=()=>{pub.collectGold(state,d.uid,now());$('gold').onclick()}
}
function advance(dt){
 if(personal){
  personal.elapsed+=dt
  if(personal.elapsed>=6){diary.push({...personal,at:t});personal=null}
 }else t=Math.min(300,t+dt)
 draw()
}
let tick=performance.now()
function step(stamp){
 if(!paused&&!document.hidden&&!$('sheet').open&&t<300)advance(Math.min(.2,Math.max(0,(stamp-tick)/1000)))
 tick=stamp;requestAnimationFrame(step)
}
reset(0);requestAnimationFrame(step)
