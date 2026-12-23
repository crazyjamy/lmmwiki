const get=id=>document.getElementById(id);
const guides={
 fairy:['room-fairy','fairyCollect','gold','골드 모두 받기','모아는 눈을 접어 웃으며 한 손을 두 번 흔들어요.','모아는 별을 품고 웃다가 한 손을 들어 인사해요.'],
 keeper:['keeper-character','adventureDoor','return','탐험 보상 받기','루미는 두 손을 모으고 고개를 살짝 기울여요.','루미는 돌아온 별을 반기며 가슴 쪽으로 두 손을 모으고 한 번 더 끄덕여요.'],
 nari:['quest-guide','roomQuestGuide','mission','임무 보상 받기','나리는 수줍게 웃다가 눈을 반짝이며 몸을 앞으로 기울여요.','나리는 박수와 윙크를 마친 뒤 눈을 반짝이며 한 번 더 웃어요.']
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const scene=document.querySelector('section'),warm=scene.querySelector('.warm'),bar=get('scrub');
let who='fairy',reward=false,slow=false,animations=[],position=0,request=0,last=0,preview=true;
const duration=2700;
function face(svg){
 const slot=svg.querySelector('.fairy-expression');
 const layer=document.createElementNS(svg.namespaceURI,'g');
 layer.setAttribute('class','new-face');
 if(slot.hasAttribute('transform'))layer.setAttribute('transform',slot.getAttribute('transform'));
 const eyes={
  fairy:'<path d="M-9 0Q-6 -5.4 -3 0M3 0Q6 -5.4 9 0" stroke="#501738" stroke-width="2.1" stroke-linecap="round" fill="none"/>',
  keeper:'<path d="M-9 -.8Q-6 2.8 -3 -.8M3 -.8Q6 2.8 9 -.8" stroke="#301d4d" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
  nari:[-6,6].map(x=>'<g transform="translate('+x+' 0)"><ellipse rx="2.55" ry="3.4" fill="#32194e"/><path d="M0 -2.5L.55 -.9 2 -.5 .55 0 0 1.7 -.55 0 -2 -.5 -.55 -.9Z" fill="#fffac2"/></g>').join('')
 };
 layer.innerHTML=eyes[who]+(who==='keeper'?'<path d="M-2.5 3Q0 6 2.5 3" fill="none" stroke="#301d4d" stroke-width="1.4" stroke-linecap="round"/>':'<path d="M-2.7 2.7Q0 4.3 2.7 2.7C2.7 8 -2.7 8 -2.7 2.7" fill="#561c49"/><ellipse cy="5.7" rx="1.4" ry=".72" fill="#ff869b"/>')+
  [-10,10].map(x=>'<ellipse cx="'+x+'" cy="3.7" rx="3.1" ry="1.7" fill="#ff6388" opacity=".6"/>').join('');
 slot.after(layer);
}
function enhance(svg){
 face(svg);
 if(reduced.matches)return;
 function move(selector,frames){
  const target=svg.querySelector(selector);
  const animation=target.animate(frames.map(f=>({...f,easing:'ease-in-out'})),{duration,fill:'both'});
  animation.pause();
 }
 const rest={translate:'0 0',rotate:'0deg'};
 if(who==='fairy'){
  move('.fairy-pose',[rest,{translate:'0 1px',rotate:'-2deg'},{translate:'0 -3px',rotate:'-5deg'},{translate:'0 -1px',rotate:'3deg'},rest]);
  const hand=reward?{translate:'3px 1px',rotate:'-42deg'}:rest;
  const up={translate:'7px -3px',rotate:'-106deg'};
  move('.moa-right',[hand,hand,up,{translate:'6px -1px',rotate:'-46deg'},up,hand,hand]);
 }else if(who==='keeper'){
  move('.fairy-pose',[rest,{translate:'0 -1px',rotate:'-3deg'},{translate:'0 2px',rotate:'-9deg'},{translate:'0 -1px',rotate:'-4deg'},rest]);
  if(!reward){
   move('.lumi-left',[rest,{translate:'4px -2px'},{translate:'4px -2px'},rest]);
   move('.lumi-right',[rest,{translate:'-4px -2px'},{translate:'-4px -2px'},rest]);
   move('.lumi-star',[{scale:1},{scale:1.2},{scale:1}]);
  }
 }else{
  move('.fairy-pose',[rest,{translate:'0 1px',rotate:'-3deg'},{translate:'0 -3px',rotate:'6deg'},{translate:'0 2px',rotate:'3deg'},rest]);
  if(!reward){
   move('.nari-gem',[{scale:1},{scale:1.4},{scale:1}]);
   for(const half of svg.querySelectorAll('.nari-ring')){
    half.animate([{translate:'0 -5px'},{translate:'0 1px',offset:.27},{translate:'0 1px',offset:.84},{translate:'0 -5px'}],
     {duration,fill:'both',easing:'ease-in-out'}).pause();
   }
  }
 }
}
function seek(ms){
 position=Math.min(duration,Math.max(0,ms));
 for(const anim of animations)anim.currentTime=position;
 const nariClap=who==='nari'&&reward;
 warm.classList.toggle('expressive',position>=(nariClap?2230:640)&&position<(nariClap?2680:2300));
 bar.value=position;
 document.querySelector('output').textContent=(position/1000).toFixed(2)+' / 2.70초';
}
function pause(){
 cancelAnimationFrame(request);request=0;
 get('pause').textContent=position>=duration?'다시 재생':'재생';
}
function tick(now){
 seek(position+(now-last)*(slow ? .5 : 1));last=now;
 if(position>=duration)pause();else request=requestAnimationFrame(tick);
}
function play(){
 if(reduced.matches)return;
 if(preview||position>=duration)seek(0);
 preview=false;
 last=performance.now();get('pause').textContent='일시정지';
 request=requestAnimationFrame(tick);
}
function show(){
 pause();
 const [cls,id,event,label,visitNote,rewardNote]=guides[who];
 for(const b of document.querySelectorAll('[data-id]'))b.setAttribute('aria-pressed',String(b.dataset.id===who));
 get('reward').textContent=label;
 get('reward').setAttribute('aria-pressed',String(reward));
 get('visit').setAttribute('aria-pressed',String(!reward));
 get('note').textContent=(reward?rewardNote:visitNote)+(reduced.matches?' 동작 줄이기 설정에 따라 정지 표정을 표시해요.':'');
 const art=get(who).content.cloneNode(true);
 for(const box of scene.querySelectorAll('.art')){
  const svg=art.firstElementChild;
  box.className='art '+cls;box.replaceChildren(svg);
  const d=fairyDirector(0);d.signal(reward?event:'welcome',0);
  updateFairies({getElementById:key=>key===id?box:null},d,0);
  if(box.parentElement===warm)enhance(svg);
 }
 animations=scene.getAnimations({subtree:true});
 for(const a of animations)a.pause();
 bar.disabled=get('pause').disabled=get('slow').disabled=get('again').disabled=reduced.matches;
 preview=true;
 seek(who==='nari'&&reward?2410:1010);
 pause();
}
for(const b of document.querySelectorAll('[data-id]'))b.onclick=()=>{who=b.dataset.id;show()};
get('visit').onclick=()=>{reward=false;show()};
get('reward').onclick=()=>{reward=true;show()};
get('pause').onclick=()=>request?pause():play();
get('again').onclick=()=>{pause();seek(0);play()};
get('slow').onclick=e=>{slow=!slow;e.currentTarget.setAttribute('aria-pressed',String(slow))};
get('small').onclick=e=>e.currentTarget.setAttribute('aria-pressed',String(scene.classList.toggle('small')));
bar.oninput=()=>{preview=false;seek(Number(bar.value));pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
reduced.addEventListener('change',show);show();
