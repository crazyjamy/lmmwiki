const $=id=>document.getElementById(id),M=lab(pub)
const labels={n:{1:'첫 시작',19:'중반 19종',49:'마지막 한 종',50:'전종 성장 완료'},policy:{free:'기본 방문',five:'5분에 탄생 5회',recipe:'첫날 조합',merge:'첫날 합치기',rotate:'돌아가며 탐험',quiet:'함께 쉬기'},skip:{0:'매일 방문',1:'하루 쉬기',7:'7일 쉬기'}}
const config={n:19,policy:'free',skip:0}
let runs,who
function show(html){
 $('panel').innerHTML=html
 if(!$('sheet').open)$('sheet').showModal()
 $('sheet').scrollTop=0
}
function greet(){
 const g=$('hero').querySelector('.pet-gaze')
 if(!g||reduced)return
 const base=idleGiftFace({shape:'fluff'},3),fx=mountGiftFace(g,base,3),start=performance.now()
 function tick(t){
  if(!g.isConnected)return
  if(t-start>=1450){fx.reset();return}
  fx.draw(sampleGiftFace(plans[0][config.n!==1?'happy':'calm'],base,Math.max(0,t-start)))
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
function settings(){
 show('<h2>어떻게 지냈을까?</h2>'+Object.keys(labels).map((key,i)=>['시작할 때','방문마다','첫날 이후'][i]+'<section>'+Object.entries(labels[key]).filter(([k])=>key!=='policy'||(!(config.n===50&&['recipe','merge','five'].includes(k))&&!(config.n===1&&k==='merge'))).map(([k,v])=>'<button data-key="'+key+'" data-val="'+k+'" aria-pressed="'+(k==config[key])+'">'+v+'</button>').join('')+'</section>').join('')+'<small>조건은 두 시간에 함께 적용돼요.</small>')
}
function table(rows){
 const pair=runs.map(r=>r.days[$('range').value-1])
 return '<table><thead><tr><th>누적 · '+pair[0].visits+'회 방문</th><th>30초</th><th>5분</th></tr></thead><tbody>'+Object.entries(rows).map(([k,v])=>{
 const [a,b]=pair.map(d=>d[k].toLocaleString('ko-KR'))
 return '<tr class="'+(a===b?'':'diff')+'"><th>'+v+'</th><td>'+a+'</td><td>'+b+'</td></tr>'
 }).join('')+'</tbody></table>'
}
function draw(){
 const d=runs[0].days[$('range').value-1]
 $('stamp').textContent=d.date.slice(5).replace('-',' / ')+'　·　'+d.day+'일째'+(d.visit?'':'　·　쉬는 날')
 $('voice').textContent=!d.visit?'오늘은 접속하지 않았어요':d.waiting?'30초 뒤엔 아직 여행 중이에요':who+'에게 살짝 인사해 보세요'
 $('name').textContent=who+'　·　Lv.'+d.level
 for(const b of $('jump').children)b.setAttribute('aria-pressed',b.dataset.day==d.day)
 $('dock').innerHTML=table({found:'발견한 종류',complete:'성장 완료 종',born:'태어난 별',stored:'보관 중',returns:'맞이한 귀환',letters:'새 모험 엽서',gold:'늘어난 골드'})
}
function refresh(){
 runs=[30,300].map(seconds=>M.run({...config,seconds}))
 const f=runs[0].friend
 who=f.nickname||'솔라'
 $('hero').innerHTML=svg(catalogue.find(c=>c.id===f.id),'hero')
 $('condition').textContent=Object.keys(config).map(k=>labels[k][config[k]]).join('　·　')
 draw()
}
$('hero').onclick=()=>{
 greet()
 $('voice').textContent=who+'와 눈을 맞췄어요 · 미리보기'
}
$('settings').onclick=settings
$('range').oninput=draw
$('jump').onclick=e=>{if(e.target.dataset.day){$('range').value=e.target.dataset.day;draw()}}
$('back').onclick=()=>$('sheet').close()
$('panel').onclick=e=>{
 if(e.target.id==='reveal')return reveal()
 const {key,val}=e.target.dataset
 if(!key)return
 config[key]=key==='policy'?val:+val
 if(key==='n')config.policy='free'
 refresh();settings()
}
$('more').onclick=()=>show('<h2>지금까지 함께한 날들</h2>'+table({pets:'쓰다듬기',read:'읽은 이야기',home:'방 소속',blocked:'탄생 실패',merged:'합치기',claims:'부탁 수령',thanks:'고마움',passive:'별 생산 수령',available:'미수령 생산량',send:'탐험 출발',people:'탐험한 별',routes:'여행 후일담',story:'별자리 새 장',postcards:'별자리 엽서'})+'<p>이야기와 생산량은 '+who+' 기준이에요. 읽은 수에는 시작 전 기록도 포함돼요.</p>')
$('journal').onclick=()=>show('<h2>기억나는 친구가 있나요?</h2><p>어느 별이 어디에서 무슨 일을 겪었나요? 같은 곳에 다녀온 다른 별과 어떻게 달랐나요?</p><small>떠오른 장면을 기록과 맞춰 보세요. 답은 저장하지 않아요.</small><p><button style="width:100%" id="reveal">일지 펼치기</button></p>')
function reveal(){show('<h2>귀환과 발견 일지</h2>'+runs[0].days.slice(0,+$('range').value).reverse().map((d,i)=>'<details '+(i?'':'open')+'><summary>'+d.day+'일째　·　'+d.date+'</summary>'+runs.map((r,j)=>'<p><strong>'+(j?'5분':'30초')+'</strong><br>'+r.days[d.day-1].notes.join('<br>')+'</p>').join('')+'</details>').join(''))}
$('info').onclick=()=>show('<h2>같은 날, 두 가지 방문</h2><p>공개 86 규칙을 이용한 가상 기록이에요. 매일 밤 9시에 전날 귀환을 먼저 맞고, 한 별의 골드를 걷고 가능한 부탁을 받아요. 한 번 쓰다듬고 무료 탄생과 탐험을 한 번씩 해요. 전종 성장 완료 뒤엔 탄생을 생략해요.</p><p>8초에 출발하고 종료 1초 전에 다시 맞이해요. 끝에 골드를 한 번 더 걷습니다. 새 모험 엽서와 별자리 엽서는 따로 세요.</p><p>첫날 조합은 무료 탄생을 대체해요. 합치기는 달이를 밤이에게 합쳐요. 돌아가며 탐험할 때도 쓰다듬는 별은 같아요. 함께 쉬면 골드와 쓰다듬기만 남아요.</p><p>방 확장과 자동 정리는 없어요. 첫날 뒤 7일을 쉬면 9일째에 돌아와요. 난수는 고정한 한 사례예요. 인사는 기록을 바꾸지 않아요.</p>')
refresh()
