'use strict';
const get=id=>document.getElementById(id);
const moa=get('moa'),svg=moa.querySelector('svg'),space=get('space'),sky=get('sky');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const items=[
 ['골드','#ffbe4a',.24,.27,'<circle cx="20" cy="20" r="13" fill="#fba033" stroke="#fff5a9" stroke-width="2"/><circle cx="20" cy="20" r="10" stroke="#d57625" fill="#ffda65"/><path fill="#fff5b7" d="M20 12L22 18L27 20L22 22L20 28L18 22L13 20L18 18Z"/>'],
 ['반짝이','#7edaff',.75,.24,'<path fill="#a4ebff" stroke="#fff" stroke-width="1.5" d="M18 3Q19 17 33 20Q19 22 18 37Q16 23 3 20Q16 18 18 3Z"/><path fill="#fff" d="M31 0L33 6L39 8L33 10L31 16L29 10L23 8L29 6Z"/>'],
 ['새 별','#ffdb81',.72,.74,'<path fill="#ffe58a" stroke="#fff5c6" stroke-width="2" stroke-linejoin="round" d="M17 6Q20 0 23 6L27 12L35 14Q40 15 36 20L31 26L32 34Q32 38 27 36L20 33L13 36Q8 38 8 34L9 26L4 20Q0 15 5 14L13 12Z"/><g fill="#553251"><ellipse cx="15" cy="21" rx="1.6" ry="2.5"/><ellipse cx="25" cy="21" rx="1.6" ry="2.5"/></g><path d="M18 24Q20 27 22 24" stroke="#553251" stroke-linecap="round" fill="none"/>']
];
const art=i=>'<svg aria-hidden="true" viewBox="0 0 40 40">'+items[i][4]+'</svg>';
const buttons=items.map(([name,color,x,y],i)=>{
 const b=document.createElement('button');
 b.className='find';b.dataset.i=i;b.innerHTML=art(i);
 b.style.cssText='--shine:'+color+';left:'+x*100+'%;top:'+y*100+'%';
 b.onclick=()=>{if(!paused&&canStart())begin(i)};
 space.append(b);
 get('score').insertAdjacentHTML('beforeend','<span>'+art(i)+'<b>0</b></span>');
 return b;
});
const counts=[...get('score').querySelectorAll('b')],cargo=get('cargo'),burst=get('burst');
burst.innerHTML='<i></i>'.repeat(9);
function stars(){
 const canvas=sky.querySelector('canvas'),ctx=canvas.getContext('2d');
 canvas.width=sky.clientWidth*2;canvas.height=sky.clientHeight*2;
 let seed=72;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<190;i++){
  ctx.fillStyle='rgba(219,231,255,'+(.15+rand()*.68)+')';
  const x=rand()*canvas.width,y=rand()*canvas.height*.86,r=.45+rand()**3*2;
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  if(r>2.25){ctx.fillRect(x-.5,y-6,1,12);ctx.fillRect(x-5,y-.5,10,1)}
 }
}
new ResizeObserver(stars).observe(sky);
const home=[.32,.71],tau=2*Math.PI;
let level,phase,auto,paused,elapsed,clock,last,target,origin,goal,pos,trip,sequence,large=false;
const ease=u=>u*u*(3-2*u);
function flight(a,b,u){
 if(motion.matches)return u<.5?a:b;
 const t=ease(u),arc=Math.sin(t*Math.PI);
 return [a[0]+(b[0]-a[0])*t+.042*arc*(b[1]>a[1]?1:-1),a[1]+(b[1]-a[1])*t-.09*arc];
}
function place(node,point){
 node.style.left=point[0]*100+'%';node.style.top=point[1]*100+'%';
}
function state(next,mood,text){
 phase=next;elapsed=0;sky.dataset.phase=next;
 showMood(svg,mood,mood==='joy');
 svg.toggleAttribute('data-resting',next==='idle');
 moa.classList.toggle('open',next==='notice'||next==='fly');
 moa.classList.toggle('hug',next==='grab'||next==='celebrate'||next==='return');
 get('status').textContent=text;
 if(get('slow').checked)setSpeed();
}
function canStart(){return phase==='idle'||phase==='wander'}
function begin(i){
 target=i;moa.dataset.kind=i;origin=pos;goal=items[i].slice(2,4);
 trip=Math.max(1250,Math.min(2100,Math.hypot((goal[0]-pos[0])*space.clientWidth,(goal[1]-pos[1])*space.clientHeight)*7));
 buttons[i].classList.add('focus');
 state('notice','surprise',['어? 금빛이다!','반짝! 저기 봐!','저기, 친구가 있어!'][i]);
}
function next(){
 if(phase==='notice')state('fly','eager',['금방 갈게!','조금만 더!','안녕, 작은 별아!'][target]);
 else if(phase==='fly'){
  buttons[target].hidden=true;buttons[target].classList.remove('focus');
  cargo.innerHTML=art(target);cargo.style.setProperty('--shine',items[target][1]);
  state('grab',target===2?'shy':'eager',target===2?'같이 갈래?':'꼭 안았어!');
 }else if(phase==='grab'){
  burst.hidden=motion.matches;
  state('celebrate',['proud','joy','shy'][target],['내가 찾았어!','와아, 반짝인다!','우리 친구 하자.'][target]);
 }else if(phase==='celebrate'){
  burst.hidden=true;origin=pos;
  state('return',target===2?'joy':'proud',target===2?'함께 돌아가자!':'가져다줄게!');
 }else if(phase==='return'){
  cargo.replaceChildren();counts[target].textContent=String(+counts[target].textContent+1);
  counts[target].parentElement.setAttribute('aria-label',items[target][0]+' '+counts[target].textContent+'개');
  buttons[target].hidden=false;
  state('delivered','joy',['골드 +1','반짝이 +1','새 별 +1 · 만나서 반가워!'][target]);
 }else state('idle','calm','어디로 가 볼까?');
}
function stopAuto(){
 auto=false;get('start').textContent='자동 산책';
}
function pause(on){
 paused=on;get('pause').textContent=on?'계속하기':'일시정지';
 for(const a of sky.getAnimations({subtree:true}))on?a.pause():a.play();
}
// Flight is measured in fractions of the play area, independent of zoom.
const part=name=>svg.querySelector('.'+name);
const head=part('flight-head'),flame=part('flame');
const crown=part('crown'),[body,sheen,drop,dust]=crown.children;
const [glow,...embers]=flame.children;
const wisps=[...glow.children];
const leftFoot=part('foot-left'),rightFoot=part('foot-right');
const joints=[head,leftFoot,rightFoot];
let curl,previous,lean,nod,flow,rise,speed,stride,footAngle;
function restJoints(){
 previous=null;lean=nod=flow=rise=speed=stride=footAngle=0;
 curl=.87;
 drawFlame(0);
 for(const joint of joints)joint.removeAttribute('transform');
}
// Interpolate through a symmetric upright silhouette when changing direction.
// The solid crest and its two droplets remain after the heated trail dissipates.
function drawFlame(t){
 const heat=Math.max(0,Math.min(1,(speed-.025)*1.3));
 const side=curl<0?-1:1;
 const k=Math.abs(curl);
 const wave=Math.sin(t*3.2)+.35*Math.sin(t*5.6);
 const tipX=22+k*(28+1.1*wave);
 const tipY=-5+k*4+wave-rise*2;
 const x=(upright,swept)=>upright+(swept-upright)*k;
 crown.setAttribute('transform',side<0?'translate(44 0) scale(-1 1)':'translate(0)');
 body.setAttribute('d',`M4.6 23.5
   C4.6 15 12 9 18 8.8
   C${x(19,30)} 8 ${x(15,19)} 4 ${x(17,25)} 1
   C${x(19,32)} ${x(-1,-5)+wave} ${x(22,47)} ${x(-2,9)+wave} ${tipX} ${tipY}
   C${x(22,50)} ${x(-2,13)+wave} ${x(25,34)} ${x(-1,3)+wave} ${x(27,34)} ${x(1,9)}
   C${x(29,34)} ${x(4,12)} ${x(25,36)} ${x(8,13)} ${x(26,37.5)} ${x(8.8,16)}
   C${x(32,38.6)} ${x(9,18)} 39.4 ${x(15,20)} 39.4 23.5
   C39.4 43.2 4.6 43.2 4.6 23.5Z`);
 sheen.setAttribute('d',`M${x(17,20)} 10 Q${x(16,28)} 8 ${x(19,24)} 4 Q${x(18,23)} 1 ${x(21,31)} ${.6+wave*.7}`);
 drop.setAttribute('cx',tipX-3.8*k);
 drop.setAttribute('cy',tipY-1.8+.5*Math.sin(t*3.4));
 dust.setAttribute('cx',tipX+.6);
 dust.setAttribute('cy',tipY-3.8+.55*Math.cos(t*3.4));
 flame.setAttribute('opacity',ease(heat));
 if(!heat)return;
 const end=22+side*(tipX-22);
 wisps.forEach((wisp,i)=>{
  const u=i/(wisps.length-1);
  const ripple=Math.sin(t*10-u*5);
  wisp.setAttribute('cx',end+side*(u*13-5)*k+u*ripple*1.4);
  wisp.setAttribute('cy',tipY+4-u*(6+rise*3)+ripple);
  wisp.setAttribute('r',6-3.7*u+ripple*.55);
  wisp.setAttribute('opacity',.7-u*.56);
 });
 embers.forEach((spark,i)=>{
  const age=(t*1.65+i*.5)%1;
  spark.setAttribute('cx',end+side*age*12*k+Math.sin(age*4+i*3)*2);
  spark.setAttribute('cy',tipY-age*8);
  spark.setAttribute('r',1.05*(1-age));
  spark.setAttribute('opacity',Math.sin(Math.PI*age)*.85);
 });
}
function animateFlight(dt,t){
 if(motion.matches){if(previous)restJoints();return}
 const dx=previous&&dt?(pos[0]-previous[0])*1000/dt:0;
 const dy=previous&&dt?(pos[1]-previous[1])*1000/dt:0;
 previous=pos;
 const flying=['fly','return','wander','pet'].includes(phase);
 const vx=flying?Math.tanh(dx*4.5):0,vy=flying?Math.tanh(dy*4.5):0;
 const follow=(v,target,ms)=>v+(target-v)*(-Math.expm1(-dt/ms));
 const aim=phase==='notice'?1:phase==='fly' ? .4 : 0;
 const look=aim?aim*Math.tanh((goal[0]-origin[0])*7)+(1-aim)*vx:vx;
 const pitch=aim?aim*Math.tanh((goal[1]-origin[1])*5)+(1-aim)*vy:vy;
 lean=follow(lean,look,105);
 nod=follow(nod,pitch,115);
 speed=follow(speed,Math.min(1,Math.hypot(vx,vy)),150);
 flow=follow(flow,vx,115);
 const wind=Math.min(1,Math.abs(flow)*2.6);
 curl=follow(curl,.87*(1-wind)-Math.sign(flow)*wind,190);
 rise=follow(rise,vy,175);
 stride+=dt*(.0022+speed*.0052);
 const bob=Math.sin(t*2.6);
 head.setAttribute('transform',`translate(${lean*1.05} ${nod*.8+bob*.24}) rotate(${lean*4.5+1.35*bob} 22 35)`);
 drawFlame(t);
 const kick=Math.sin(stride)*(4+speed*15);
 footAngle=follow(footAngle,vx*25,145);
 leftFoot.setAttribute('transform',`rotate(${footAngle+kick} 20 43) translate(0 ${kick*.042})`);
 rightFoot.setAttribute('transform',`rotate(${footAngle-kick} 28 42) translate(0 ${-kick*.042})`);
}
function setSpeed(){
 const rate=get('slow').checked ? .5 : 1;
 for(const a of moa.getAnimations({subtree:true}))a.playbackRate=rate;
}
get('slow').onchange=setSpeed;
function reset(){
 restJoints();
 level=+get('level').value;stopAuto();pause(false);
 clock=0;sequence=0;pos=home;target=-1;burst.hidden=true;cargo.replaceChildren();
 buttons.forEach((b,i)=>{
  b.classList.remove('focus');b.hidden=false;b.disabled=level<3+i;
  b.setAttribute('aria-label',items[i][0]+(b.disabled?' · Lv.'+(3+i)+'부터 가능':' 찾기'));
  counts[i].textContent='0';counts[i].parentElement.setAttribute('aria-label',items[i][0]+' 0개');
 });
 state('idle','calm','어디로 가 볼까?');
 get('tip').textContent=['','','자동 산책을 눌러 보세요. 모아가 주변을 둘러봐요.','골드를 눌러 보세요. 모아가 가슴을 펴고 자랑해요.','반짝이를 눌러 보세요. 모아가 눈을 크게 떴다가 활짝 웃어요.','골드, 반짝이, 새 별을 하나씩 눌러 보세요. 모아가 어떻게 반기는지 비교해 보세요.'][level]+' 모아를 누르면 수줍게 인사해요.';
 render();
}
function pet(){
 if(paused||!canStart())return;
 origin=pos;state('pet','shy','헤헤, 나 불렀어?');
}
moa.onclick=pet;
get('captions').onchange=e=>{get('status').hidden=!e.target.checked};
get('level').onchange=reset;get('reset').onclick=reset;
get('pause').onclick=()=>pause(!paused);
get('start').onclick=()=>{
 if(paused)pause(false);
 if(auto){stopAuto();if(phase==='wander'){origin=pos;state('pet','calm','잠깐 쉴게.')}return}
 auto=true;get('start').textContent='자동 끄기';
 if(phase==='idle')elapsed=1000;
};
get('zoom').onclick=()=>{
 large=!large;get('zoom').setAttribute('aria-pressed',String(large));
 get('zoom').textContent=large?'52px로':'확대';
};
function render(dt=0){
 const t=clock/1000,still=motion.matches;
 const durations={notice:950,fly:trip,grab:720,celebrate:1300,return:trip,delivered:1200,pet:1450};
 if(phase==='idle'&&auto&&elapsed>=1000){
  if(level===2){origin=pos;state('wander','eager','저쪽엔 뭐가 있을까?')}
  else begin((sequence++)%(level-2));
 }
 if(elapsed>=durations[phase])next();
 const u=Math.min(1,elapsed/(durations[phase]||1000));
 const wave=still?0:Math.sin(Math.PI*u);
 let tilt=0,zoom=1,gaze=0,gy=0;
 if(phase==='idle'){
  const drift=still?0:.022*ease(u);
  pos=[home[0]+drift*Math.sin(t*1.15),home[1]+drift*Math.sin(t*1.7)];
 }
 if(phase==='wander'){
  const a=elapsed/880;
  pos=still?home:[.49-.17*Math.cos(a),.51+.20*Math.cos(a*1.5)];
  if(!still)tilt=6*Math.sin(a);
 }
 if(phase==='pet')pos=flight(origin,home,u);
 if(phase==='notice'||phase==='fly'){
  const dir=Math.sign(goal[0]-origin[0]);
  gaze=dir*1.45;gy=Math.sign(goal[1]-origin[1])*.85;
  if(phase==='notice'){tilt=-dir*7*wave;zoom=1+.14*wave}
  else{pos=flight(origin,goal,u);tilt=dir*9*wave}
 }
 if(phase==='grab'){pos=goal;zoom=1-.09*wave}
 if(phase==='celebrate'){
  pos=[goal[0],goal[1]-(target===2?.018:.058)*wave];
  tilt=(target===2?-7:9)*wave;zoom=1+.1*wave;
  place(burst,pos);
  [...burst.children].forEach((e,i)=>{
   const r=15+ease(Math.min(1,u*1.6))*31;
   e.style.transform='rotate('+i*40+'deg) translateY(-'+r+'px)';
   e.style.opacity=String(Math.max(0,1-u*1.4));
  });
 }
 if(phase==='return'){pos=flight(origin,home,u);tilt=Math.sign(home[0]-origin[0])*7*wave}
 if(phase==='delivered')pos=home;
 const scale=(large?1.6:1)*zoom;
 place(moa,pos);
 moa.style.transform='rotate('+tilt+'deg) scale('+scale+')';
 animateFlight(dt,t);
 moa.style.setProperty('--gx',gaze+'px');moa.style.setProperty('--gy',gy+'px');
 if(cargo.firstChild){
  if(target===2){
   const trail=phase==='return'?flight(origin,home,u*u):pos;
   place(cargo,trail);cargo.style.transform='translateX('+(32*scale)+'px) scale('+scale+')';
  }else{
   place(cargo,pos);cargo.style.transform='translateY('+(12*scale)+'px) scale('+(scale*.53)+')';
  }
 }
}
function tick(now){
 const delta=Math.max(0,Math.min(64,now-last))*(get('slow').checked ? .5 : 1);last=now;
 if(!paused&&!document.hidden){elapsed+=delta;clock+=delta;render(delta)}
 requestAnimationFrame(tick);
}
last=performance.now();reset();requestAnimationFrame(tick);
