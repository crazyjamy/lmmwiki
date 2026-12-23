// Preview only. The room image, badges and wallet are intentionally static.
const scenes=[
 ['골드 수령',2,7,'모아 · 뿌듯함','골드를 모두 받으면 모아가 가슴을 펴요. 금빛은 수령 숫자가 보인 뒤에 번져요.'],
 ['탐험 복귀',0,1,'루미 · 기쁨','돌아온 별을 맞이하고 방으로 돌아오면 루미가 날개를 펴고 두 손을 모아요.'],
 ['임무 보상',1,7,'나리 · 뿌듯함','보상을 받고 임무 창을 닫으면 나리가 윙크해요. 고리의 빛을 이마의 별이 뒤따라요.'],
 ['별 합치기',2,3,'모아 · 놀람','합쳐진 별이 먼저 눈에 들어오도록 한 박자 뒤에 모아만 두 손으로 입을 가려요.'],
 ['다시 접속',0,0,'루미 · 인사','자리를 비웠다 돌아온 순간 루미만 한 손을 흔들어요. 세 요정이 동시에 움직이지 않아요.'],
 ['잠시 대기',1,6,'나리 · 심심함','받을 보상이 없고 8초간 조작이 없었다고 가정해요. 나리 혼자 고리 위의 별빛을 굴려요.']
];
const zoom=[$('#moon'),$('#planet'),$('#large')];
const scrub=$('input');
let current=0;
function paint(i,t,k){
 if(i===2)drawMoa(t,k);
 else drawCompanions(t,k,1-.95*pulse(t,2.98,.085),i);
}
function renderScene(){
 const [,who,k]=scenes[current];
 const delay=current===3?440:current===0?220:0;
 const t=3.2*clamp((ms-delay)/(Number(scrub.max)-delay));
 paint(who,t,k);
 scrub.value=ms;
}
function tick(now){
 if(last)ms=Math.min(Number(scrub.max),ms+(now-last)*(slow ? .5 : 1));
 last=now;
 renderScene();
 if(ms>=Number(scrub.max))return runScene(false);
 frame=requestAnimationFrame(tick);
}
function runScene(play){
 cancelAnimationFrame(frame);last=0;paused=!play;
 $('#pause').textContent=play?'일시정지':'재생';
 if(play)frame=requestAnimationFrame(tick);
}
function scene(index){
 current=index;
 const [,who,k,title,desc]=scenes[index];
 const viewport=$('.viewport');
 viewport.scrollTop=who===0?0:viewport.scrollHeight*(who===1 ? .87 : .75)-viewport.clientHeight*.5;
 $('h2').textContent=title;
 $('p').textContent=desc;
 zoom.forEach((el,i)=>{el.hidden=i!==who;paint(i,0,0)});
 document.querySelectorAll('nav button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
 scrub.max=index===5?3300:2700;
 const delay=index===3?440:index===0?220:0;
 ms=reduced.matches?Math.round(delay+actions[k][4]*(Number(scrub.max)-delay)/3200):0;
 renderScene();runScene(!reduced.matches);
}
scenes.forEach(([label],i)=>{
 const b=document.createElement('button');
 b.textContent=label;b.onclick=()=>scene(i);$('nav').append(b);
});
['#tiny','#moonMini','#planetMini'].forEach((id,i)=>$(id).onclick=()=>scene(i));
$('#again').onclick=()=>{ms=0;renderScene();runScene(true)};
$('#pause').onclick=()=>{if(ms>=Number(scrub.max))ms=0;runScene(paused)};
$('#slower').onclick=e=>{slow=!slow;e.target.setAttribute('aria-pressed',String(slow))};
scrub.oninput=()=>{runScene(false);ms=Number(scrub.value);renderScene()};
reduced.addEventListener('change',()=>scene(current));
scene(0);
