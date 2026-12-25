const el=id=>document.getElementById(id), key='stellar81.discovery.v1',D=pub.DUSTS
const parts={group:pub.GROUPS,rarity:pub.RARITIES,essence:pub.ESSENCES}
let run,s,timer
function save(){try{localStorage.setItem(key,JSON.stringify(run))}catch{el('space').textContent+=' · 이번 화면에서만 유지'}}
function reset(n,hard=false){
 s=pub.createState()
 s.roomLevel=n===1?1:25
 for(let i=1;i<=n&&n>1;i++){
  s.dusts.push({...s.dusts[0],uid:s.nextUid++,id:D[hard&&i===19?49:(i%n||1)].id,stored:i>=50})
 }
 pub.syncCollection(s)
 run={s,tries:0,fresh:0,last:1,news:'솔라와 함께 보는 하늘',note:'별을 톡 눌러 인사해 보세요'}
 draw()
}
const unseen=()=>D.filter(d=>!pub.knownDust(s,d.id))
const room=()=>pub.roomCapacity(s)+pub.storageCapacity(s)-s.dusts.length
const goalStar=()=>unseen().find(d=>d.id===s.collectionBook.target)||unseen()[0]
function greet(){
 const a=el('portrait').querySelector('.pet-gaze')
 if(!a||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(a,base,3)
 const begin=performance.now()
 function tick(t){
  if(!a.isConnected)return
  if(t-begin>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[1].happy,base,Math.max(0,t-begin)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function draw(){
 clearTimeout(timer)
 const n=50-unseen().length,d=goalStar(),star=s.dusts.find(x=>x.uid===run.last),pending=!!s.pending
 const known=D.find(x=>x.id===star.id),pinned=d&&s.collectionBook.target===d.id
 el('score').textContent='별 도감　'+n+' / 50종'
 el('meter').innerHTML=D.map((_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')
 el('space').textContent='하늘 '+pub.homeCount(s)+' / '+pub.roomCapacity(s)+'　·　보관함 '+pub.storedCount(s)+' / '+pub.storageCapacity(s)
 el('where').textContent=pending?'✦':(star.stored?'보관함':'하늘')+'　·　'+known.name+' #'+star.uid
 el('portrait').innerHTML=pending?'<h1>✧　✦　✧</h1>':svg(catalogue.find(x=>x.id===star.id),'show')
 el('news').textContent=pending?'별빛이 모이고 있어요':run.news
 el('note').textContent=pending?'잠시 뒤에 만나요':run.note
 el('goal').textContent=d?(pinned?'간직한 단서':'다음 단서')+'　'+String(D.indexOf(d)+1).padStart(2,'0')+' · '+d.name:'✦　모든 별을 발견했어요'
 el('hint').textContent=!room()?'하늘과 보관함이 가득 찼어요. 별을 그대로 두고 쉬어 가도 좋아요.':d?pub.recipeHint(d.id,{preview:true}):'같은 모습의 별도 저마다 달라요. 함께 자랄 친구를 만나 보세요.'
 el('clue').textContent=d?'단서 살펴보기':'성장 이야기'
 el('info').textContent='이번 체험　탄생 '+run.tries+' · 새 종 '+run.fresh+'　|　발견 확률 보기 ›'
 for(const id of ['portrait','free','options','clue','info'])el(id).disabled=pending
 el('free').disabled=!pub.checkMix(s,{}).ok
 tripStatus()
 save()
 if(pending)timer=setTimeout(finish,Math.max(0,s.pending.end-Date.now())+5)
}
function finish(){
 const before=unseen().length,res=pub.finishMix(s)
 if(!res)return draw()
 const b=res.dust,fresh=before>unseen().length,name=D.find(d=>d.id===b.id).name
 run.tries++;run.last=b.uid;run.fresh+=Number(fresh)
 if(s.collectionBook.target===b.id)pub.setCollectionTarget(s,null)
 run.news=fresh?name+' · 첫 만남':name+' · 새로운 친구'
 run.note=(fresh?'도감에 한 종이 늘었어요':'같은 모습의 '+s.dusts.filter(x=>x.id===b.id).length+'번째 친구예요')+(b.stored?' · 보관함에 도착':'')
 draw();greet()
}
function start(v){
 if(!pub.mix(s,v).ok)return
 el('sheet').close();draw()
}
function show(html){
 el('panel').innerHTML=html
 if(!el('sheet').open)el('sheet').showModal()
 el('sheet').scrollTop=0
}
function clue(){
 const d=goalStar()
 if(!d){
  const g=pub.collectionGrowthGoal(s)
  return show('<h2>다음 성장 목표</h2><strong>'+g.title+'</strong><p>'+g.description+'</p><small>이 체험에서는 목표까지만 살펴봐요.</small>')
 }
 const pin=s.collectionBook.target===d.id
 show('<h2>'+d.name+'의 단서</h2><p>'+pub.recipeHint(d.id)+'</p><button id="pin">'+(pin?'단서 내려놓기':'이 단서 간직하기')+'</button><button id="manual">직접 조합해 보기</button><small>간직해도 무료 탄생 확률은 그대로예요.</small>')
 el('pin').onclick=()=>{pub.setCollectionTarget(s,pin?null:d.id);el('sheet').close();draw()}
 el('manual').onclick=()=>manual(d)
}
function tripStatus(){
 const q=s.adventures[0],button=el('trip')
 button.hidden=!q
 if(!q)return
 const left=Math.ceil((q.end-Date.now())/1000)
 button.disabled=left>0||!!s.pending
 button.textContent=pub.QUESTS.find(x=>x.id===q.route).name+' · '+(left>0?left+'초 뒤 귀환':'탐험 보상 받기')
}
setInterval(tripStatus,500)
el('trip').onclick=()=>{
 const q=s.adventures[0],d=goalStar()
 if(!q||!pub.claimAdventure(s,q.uid).ok)return
 run.note='탐험에서 돌아왔어요 · 반짝이 '+s.sparkles+'개'
 draw()
 if(d&&d.id===run.tried)manual(d)
}
function manual(d){
 show('<h2>'+d.name+'의 단서</h2><p>'+pub.recipeHint(d.id)+'</p>'+Object.entries(parts).map(([k,a],i)=>'<label>'+['그룹','등급','정수'][i]+'<select id="'+k+'"><option value="">고르기</option>'+a.map(x=>'<option value="'+x.id+'">'+x.name+' · 보유 '+s.materials[k][x.id]+(x.cost?' (정수 '+x.cost+'개 필요)':'')+'</option>').join('')+'</select></label>').join('')+'<p id="match"></p><button id="start">조합하기</button><button id="send" hidden></button><p id="why"></p>')
 function update(){
  const v=Object.fromEntries(Object.keys(parts).map(k=>[k,el(k).value]))
  const r=pub.checkMix(s,v),yes=pub.recipe(v)?.id===d.id,q=yes&&pub.bundleQuote(s,v)
  el('match').textContent=!Object.values(v).every(Boolean)?'세 재료를 선택해 보세요.':!yes?'이 단서와는 다른 조합이에요.':q?q.needs.map(n=>parts[n.key].find(x=>x.id===n.id).name+' '+n.missing+'개 부족').join(' · ')+' · 반짝이 '+s.sparkles+' / '+q.total:r.ok?'단서와 맞아요. 정수 '+r.cost+'개를 써요.':r.message
  const route=pub.QUESTS.find(x=>x.id===pub.essenceRoute(d.essence)),friend=s.dusts.find(x=>x.uid===2)||s.dusts[0]
  el('send').hidden=!q||!!s.adventures.length||!q.needs.some(n=>n.key==='essence')
  el('send').textContent=D.find(x=>x.id===friend.id).name+' · '+route.name+' 탐험 ('+route.duration/1000+'초)'
  el('send').onclick=()=>{
   const result=pub.startAdventure(s,friend.uid,route.id)
   if(!result.ok){el('why').textContent=result.message;return}
   run.tried=d.id
   pub.setCollectionTarget(s,d.id)
   el('sheet').close();draw()
  }
  el('start').disabled=!yes||(!r.ok&&(!q||s.sparkles<q.total))
  el('start').textContent=q?'반짝이 '+q.total+'개로 보충하기':'조합하기'
  el('start').onclick=()=>{if(q){pub.buyBundle(s,v,JSON.stringify(q));save();update()}else start(v)}
 }
 for(const k in parts){el(k).onchange=update;if(run.tried===d.id)el(k).value=d[k]}
 update()
}
function forecast(){
 const m=unseen().length,pool=pub.remainingSpecies(s).length
 if(!m)return show('<h2>도감 50 / 50</h2><p>모든 종을 만났어요. 무료 탄생으로 같은 종의 다른 친구를 만날 수 있어요.</p>')
 show('<h2>무료로 만날 때</h2><p>후보 '+pool+'종 중 처음 만날 별은 '+m+'종<br>새 종 '+(100*m/pool)+'% · '+goalStar().name+' '+100/pool+'%</p><label>하루에 시도할 횟수<select id="daily"><option>1</option><option selected>5</option><option>10</option></select></label><p>새 종을 하나도 못 만날 확률</p><h2 id="forecast"></h2><small>성장 완료와 공간 변화 없이 남은 '+room()+'칸까지만 계산해요. 재료 조합은 제외했어요.</small>')
 const predict=()=>el('forecast').textContent=[1,7].map(days=>{const n=Math.min(room(),days*+el('daily').value),pct=100*(1-m/pool)**n;return days+'일 ('+n+'회) '+(pct>0&&pct<.01?'0.01% 미만':pct.toFixed(2)+'%')}).join(' · ')
 el('daily').onchange=predict;predict()
}
el('options').onclick=()=>{
 show('<h2>어느 밤부터 시작할까요?</h2><p>고르면 이 체험 기록만 초기화해요.</p>'+[1,19,49,50].map(n=>'<button id="n'+n+'">'+n+'종 발견 · '+(n===1?1:n+1)+'마리</button>').join('')+'<button id="hard">49종 발견 · 백색왜성만 남음</button><p>초기 재료 · 성장 완료 0종<br>첫 시작은 은하계 Lv.1, 나머지는 Lv.25</p>')
 el('hard').onclick=()=>{el('sheet').close();reset(49,true)}
 for(const n of [1,19,49,50])el('n'+n).onclick=()=>{el('sheet').close();reset(n)}
}
el('portrait').onclick=()=>{draw();greet();el('note').textContent='작은 별빛으로 인사를 나눴어요'}
el('free').onclick=()=>start({})
el('clue').onclick=clue
el('info').onclick=forecast
el('closeSheet').onclick=()=>el('sheet').close()
try{run=JSON.parse(localStorage.getItem(key))}catch{}
if(run){s=run.s;draw()}else reset(19)
