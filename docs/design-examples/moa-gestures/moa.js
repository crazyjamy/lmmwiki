// 모아 기본 원화와 표정 원본은 게임 d8fa092 기준이다.
const artwork=`<svg xmlns="http://www.w3.org/2000/svg" class="material-icon fairy-art comet-moa " data-fairy="fairy" viewBox="0 0 56 52" role="img" fill="none" stroke="none" aria-label="모아">
 <defs>
  <radialGradient id="fairy-fairy-1" cx="54%" cy="47%" r="57%">
   <stop stop-color="#693667"/><stop offset=".44" stop-color="#ad476b"/><stop offset=".76" stop-color="#ff8163"/><stop offset=".92" stop-color="#ffc262"/><stop offset="1" stop-color="#fff1ac"/>
  </radialGradient>
  <radialGradient id="fairy-fairy-1-glow" cx="45%" cy="87%" r="72%">
   <stop stop-color="#fff5ad"/><stop offset=".38" stop-color="#ffbb6b"/><stop offset=".72" stop-color="#ff7c73" stop-opacity=".62"/><stop offset="1" stop-color="#f2799d" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="fairy-fairy-1-jelly" x2=".8" y2="1">
   <stop stop-color="#fff7c0"/><stop offset=".32" stop-color="#ffb755"/><stop offset=".67" stop-color="#f17375"/><stop offset="1" stop-color="#ffe59a"/>
  </linearGradient>
  <linearGradient id="fairy-fairy-1-plume" x2=".2" y2="1">
   <stop stop-color="#fff492"/><stop offset=".22" stop-color="#ff9760"/><stop offset=".51" stop-color="#9d406d"/><stop offset=".77" stop-color="#67316d"/><stop offset="1" stop-color="#ff9e69"/>
  </linearGradient>
  <radialGradient id="fairy-fairy-1-arm" cx="34%" cy="16%" r="94%">
   <stop stop-color="#ffefa9"/><stop offset=".29" stop-color="#ffbf60"/>
   <stop offset=".74" stop-color="#f87a69"/><stop offset="1" stop-color="#ffbb7b"/>
  </radialGradient>
 </defs>
 <g class="body">
  <g fill="url(#fairy-fairy-1-jelly)">
   <ellipse class="footL" cx="20" cy="46" rx="2.8" ry="4.1"/>
   <ellipse class="footR" cx="28" cy="45" rx="2.7" ry="3.9"/>
   <path d="M15 39Q15 33 22 32C31 32 36 44 26 46Q15 48 15 39Z" fill="url(#fairy-fairy-1)"/>
  </g>
  <g class="head">
  <g class="moa-tail" fill="url(#fairy-fairy-1-plume)">
   <path d="M21 14C24 10 34 13 29 8C26 4 32 2 38 4S49 8 50 3C52 13 41 10 39 13S35 22 29 24Z"/>
   <path d="M28 17C42 21 41 7 50 13Q52 15 51 17C47 12 46 20 41 22Q34 26 30 26Z"/>
   <path d="M26 13Q37 12 31 7Q34 4 42 7Q34 6 36 10Q37 14 26 16Z" fill="#ffc976" stroke="none"/>
  </g>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1)"/>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1-glow)"/>
  <path d="M8 20Q14 10 28 12C20 13 22 18 12 19Q17 16 17 15Z" fill="#ffca69" opacity=".65"/>
  <ellipse cx="14" cy="13.4" rx="4.2" ry="1.2" transform="rotate(-26 14 13.4)" fill="#fff9d5"/>
  <g fill="#fffac1"><circle cx="8" cy="19" r=".8"/><circle cx="24" cy="14" r=".56"/><circle cx="34" cy="16" r=".5"/><path d="M30 14L30.6 16.4L33 17L30.6 17.5L30 20L29.4 17.5L27 17L29.4 16.4Z"/></g>
<g class="face">  <g fill="#ff5367" opacity=".56"><ellipse cx="10" cy="29" rx="3" ry="1.7"/><ellipse cx="31" cy="29" rx="3" ry="1.7"/></g>
  <g class="fairy-base"><g class="fairy-eyes" fill="#431937">
   <ellipse cx="14" cy="25" rx="2.2" ry="3.6"/><ellipse cx="26.5" cy="25" rx="2.2" ry="3.6"/>
   <g fill="white"><circle cx="13.4" cy="23.7" r=".92"/><circle cx="25.9" cy="23.7" r=".92"/></g>
  </g>
  <g class="fairy-joy" display="none"><path d="M11 25Q14 19 17 25M23.5 25Q26.5 19 29.5 25" stroke="#501738" stroke-linecap="round" stroke-width="2"/></g>
  <path d="M18 28Q20 29 22.5 28C22.5 32 18 32 18 28" fill="#6b203e"/>
  <path d="M19 30.4Q20 29.4 21.6 30.4Q20 32 19 30.4" fill="#fa7085"/></g><g class="fairy-expression" transform="translate(20.25 25)"></g>
</g></g>
  <g class="moa-star"><path d="M20.5 33L22 36L25 37.5L22 39L20.5 42L19 39L16 37.5L19 36Z" fill="#fffce0" stroke="#ffcc55" stroke-width=".45"/></g>
 <g fill="url(#fairy-fairy-1-arm)" stroke="none">
  <path class="armL"/><path class="armR"/>
 </g></g>
 <g class="drifting-lights">
  <ellipse rx="1.45" ry="1.05" fill="url(#fairy-fairy-1-jelly)"/>
  <circle r="1" fill="#fff6ad"/>
 </g></svg>`;
function expression(id,mood){
 const moa=id==='fairy',lumi=id==='keeper',ink=moa?'#431937':'#301d4d';
 const path=(d,w=1.55)=>`<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const open=(rx,ry,spark=false)=>[-6,6].map(x=>`<ellipse cx="${x}" rx="${rx}" ry="${ry}" fill="${ink}"/>`+
 (spark?`<path d="M${x} -3l.65 1.7 1.55 .55-1.55 .55L${x} 1.5l-.65 -1.7-1.55 -.55 1.55 -.55Z" fill="#fffac2"/>`:`<circle cx="${x-.5}" cy="-.7" r=".76" fill="white"/>`)).join('');
 const smile=path('M-2 3Q0 5.6 2 3',1.25);
 const closed=path('M-8.6 0q2.6 2.4 5.2 0M3.4 0q2.6 2.4 5.2 0');
 switch(mood){
  case 'eager':return open(2.7,3.8,true)+`<path d="M-2.1 3Q0 4 2.1 3Q0 8 -2.1 3" fill="${ink}"/>`;
  case 'surprise':return open(moa?3.2:2.65,lumi?3.5:3.1)+`<ellipse cy="4" rx="1.4" ry="1.7" fill="${ink}"/>`;
  case 'shy':return closed+smile+[-9,9].map(x=>`<ellipse cx="${x}" cy="3" rx="3.3" ry="1.65" fill="#ff657f" opacity=".8"/>`).join('');
  case 'sleep':return closed+`<ellipse cy="4" rx="1.1" ry=".85" fill="${ink}"/>`;
  case 'bored':return `<g transform="translate(${moa?-1.6:1.4} ${lumi?-1:0})">${open(1.9,2.45)}</g>`+path('M-1.2 3.6h2.4',1.2);
  case 'proud':return lumi?closed+smile:moa?path('M-9 0Q-6 -4 -3 0M3 0Q6 -4 9 0',1.9)+smile:path('M-8 0l2 -1.6 2 1.6M4 0l2 -1.6 2 1.6',1.9)+path('M-2.7 3Q0 6.2 2.7 2.5',1.4);
  default:return '';
 }
}
const actions=[
 ['인사','두 손 흔들기','양손을 번갈아 흔들면 두 갈래 머리카락이 살짝 늦게 따라와요.','calm',1140],
 ['기쁨','두 팔 벌려 만세','살짝 웅크렸다가 힘껏 뛰어요. 두 번째 도약은 조금 더 낮아요.','joy',940],
 ['설렘','두 손을 볼에','눈에 별빛이 번지고, 두 손이 볼에 닿으면 발끝이 들려요.','eager',1400],
 ['놀람','입 가리기','눈이 먼저 커지고 몸이 움찔한 뒤 두 손으로 입을 가려요.','surprise',1000],
 ['수줍음','손 사이로 빼꼼','얼굴을 가렸다가 한 손을 슬며시 내려 밖을 봐요.','shy',1880],
 ['졸림','한쪽 눈 비비기','고개가 기울고 손등으로 눈을 두 번 비벼요.','sleep',1480],
 ['심심함','별빛 던지고 받기','별빛을 한 손에서 다른 손으로 던져요. 시선이 별빛을 따라가요.','bored',1150],
 ['뿌듯함','두 손을 허리에','팔꿈치를 바깥으로 내밀고 가슴을 편 뒤 고개를 끄덕여요.','proud',1470]
];
const $=q=>document.querySelector(q);
function puppet(container,id){
 const host=$(container);
 host.innerHTML=artwork.replaceAll('fairy-fairy-1',id+'-paint');
 const svg=host.firstElementChild;
 svg.id=id;
 const nodes={};
 for(const el of svg.querySelectorAll('[class]'))nodes[el.getAttribute('class')]=el;
 return nodes;
}
const actors=[puppet('#large','actor'),puppet('#tiny','mini')];
const {sin,cos,PI}=Math,clamp=x=>Math.max(0,Math.min(1,x));
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const envelope=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const pulse=(t,center,r)=>envelope(t,center-r,center,center,center+r);
const arc=(t,a,b)=>{const u=clamp((t-a)/(b-a));return 4*u*(1-u)};
const mix=(a,b,t)=>a+(b-a)*t;
const around=(x,y,a,sx=1,sy=1)=>`translate(${x} ${y}) rotate(${a}) scale(${sx} ${sy}) translate(${-x} ${-y})`;
const transform=(el,v)=>el.setAttribute('transform',v);
let selected=0,ms=0,paused=false,slow=false,loop=true,frame=0,last=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const duration=3200;
// One closed contour per arm. Local +Y points from the palm to the shoulder.
// When folded, follow the hand angle so crossing the shoulder cannot flip the arm.
function armPose([x,y,angle],side,hips,center=22){
 const dx=center+6*side-x,dy=39-y;
 const length=Math.hypot(dx,dy),reach=ramp(length,2,7);
 const extended=Math.atan2(-dx,dy)*180/PI;
 const rotation=mix(angle,extended,reach);
 const end=mix(1.55,length-.85*reach,reach),width=mix(2.66,1.85,reach);
 const bow=side*(reach*Math.min(4.7,length*.34)+hips*.24);
 const h=2.92,base=width*1.34;
 const offset=bow*.32,curve=bow*.86;
 // Match the tangent at both ends of the rounded shoulder.
 const capX=offset-(curve-offset)*base/(end*.32);
 const outline=`M${-h} 0
  C${-h} -5.06 ${h} -5.06 ${h} 0
  C${h} ${end*.4} ${curve+width} ${end*.68} ${offset+width} ${end}
  C${capX+width} ${end+base} ${capX-width} ${end+base} ${offset-width} ${end}
  C${curve-width} ${end*.68} ${-h} ${end*.4} ${-h} 0Z`;
 return {outline,pose:`translate(${x} ${y}) rotate(${rotation})`};
}
function movement(t,k){
 const a=envelope(t,.23,.84,2.22,2.93),lead=envelope(t,.08,.48,2.34,3.03);
 const sway=sin(t*PI/1.6),float=-.75*(1-cos(t*PI/1.6));
 let y=float,lean=0,tilt=0,press=0,feet=0,gazeX=0,gazeY=0,starX=20.5,starY=37.5,starAngle=0,starSize=1-.33*a;
 const left=[15,38,34],right=[26.5,38,-34];
 function to(hand,x,y,angle,v=a){hand[0]=mix(hand[0],x,v);hand[1]=mix(hand[1],y,v);hand[2]=mix(hand[2],angle,v)}
 const jump=u=>5*arc(u,.57,1.27)+2.65*arc(u,1.48,2.02);
 switch(k){
  case 0:{
   const wave=u=>sin((u-.66)*PI*3.25);
   const w=wave(t),v=wave(t-.14);
   to(left,7+2.05*w,30+.8*w,22*w-17,envelope(t,.22,.73,2.20,2.81));
   to(right,35.8+2.25*v,29.4-.8*v,22*v+17,envelope(t,.34,.85,2.32,2.93));
   lean=4*a*sin(t*PI*1.5);tilt=-4*lead;feet=10*a*w;gazeX=-.65*lead;break;
  }
  case 1:{
   const h=jump(t);
   press=.11*pulse(t,.47,.28)+.095*pulse(t,1.36,.2)+.06*pulse(t,2.11,.2)-.011*h;
   y+=press*8-h;feet=h*4.2;tilt=2.6*h/5;
   const up=envelope(t,.44,.86,1.05,1.53)+.82*envelope(t,1.53,1.75,1.92,2.39);
   to(left,6.1,33-8*up,-46+21*up,envelope(t,.28,.64,2.05,2.66));
   to(right,37.9,33-8*up,46-21*up,envelope(t,.35,.71,2.12,2.73));
   starSize=1+.25*h/5;break;
  }
  case 2:{
   const bob=sin(t*PI*4)*a;
   to(left,11.5,30.6+.55*bob,14);to(right,30,30.6-.55*bob,-14,envelope(t,.31,.92,2.27,2.99));
   y-=a+.45*bob;feet=17*a+5*bob;tilt=3*lead;gazeY=-.75*lead;break;
  }
  case 3:{
   const recoil=pulse(t,.41,.31);
   lean=6*recoil;tilt=2*lead;press=-.05*recoil+.04*pulse(t,.8,.26);y-=2.2*recoil;
   to(left,17,30,18,envelope(t,.32,.69,1.85,2.78));to(right,23.5,30,-19,envelope(t,.38,.76,1.93,2.86));
   gazeY=-.7*lead;feet=-14*recoil;break;
  }
  case 4:{
   const peek=envelope(t,1.29,1.85,2.12,2.65);
   tilt=-5*a;lean=-3*a;y+=1.4*a;
   to(left,14,26.6,12);to(right,26.7+2*peek,25.5+6.5*peek,-13-25*peek,envelope(t,.33,.91,2.22,2.87));
   gazeX=peek;break;
  }
  case 5:{
   const rub=sin((t-.87)*PI*3.5)*envelope(t,.8,1,1.96,2.21);
   tilt=-8*lead;press=.055*a;y+=a*1.7;
   to(left,13+1.2*rub,26.5-.9*rub,39+14*rub);
   to(right,25,39,-45);starX+=1.8*a;gazeY=.4*a;break;
  }
  case 6:{
   const u=clamp((t-.8)/1.04),air=4*u*(1-u),load=pulse(t,.63,.26),catching=pulse(t,1.96,.23);
   const l=envelope(t,.15,.63,.86,1.5),r=envelope(t,1.21,1.79,2.04,2.87);
   starX=mix(20.5,7.5+27*u,envelope(t,.13,.65,2.04,2.83));
   starY=37.5-4.2*(l+r)-18*air+2*(load+catching);
   starAngle=180*u;starSize=1-.2*(l+r)-.15*air;
   to(left,7.5,38+2*load-2*pulse(t,.87,.18),-45,l);
   to(right,34.5,38+2*catching,45,r);
   gazeX=(starX-20.5)*.15;gazeY=1.35*lead-2.8*air;
   tilt=4*(r-l);press=.06*(load+catching);feet=9*air;break;
  }
  case 7:{
   to(left,14.7,40,32);to(right,30,40,-32);
   tilt=-5*a+7*pulse(t,1.77,.36);lean=3*a;press=-.042*a;gazeY=-.7*a;
   y-=a;starSize=1+.16*a;break;
  }
 }
 return {a,sway,left,right,y,lean,tilt,press,feet,gazeX,gazeY,starX,starY,starAngle,starSize};
}

// Bind the absolute SVG control points once. The root stays attached to the head.
// Highlights follow the same strand, while the smaller lock has its own timing.
const locks=Array.from(actors[0]['moa-tail'].querySelectorAll('path'),path=>
 path.getAttribute('d').split(/(\d+ \d+)/).map((v,i)=>i%2?v.split(' ').map(Number):v));
function hairAt(t,k,state){
 const period=duration/1000;
 // Sample head movement on the same timeline as the hands, including when scrubbing.
 const samples=[state];
 for(let i=1;i<=8;i++)samples.push(movement((t+period-i*.04)%period,k));
 const headY=s=>s.y+31*s.press+.28*(s.lean+s.tilt);
 const headX=s=>.53*s.lean+.34*s.tilt;
 const amp=k===5 ? .53 : 1;
 function point(x,y,short=false){
  const u=clamp((x-28)/23);
  if(!u)return [x,y];
  const lag=u*(short?5.6:7.6),i=Math.floor(lag);
  const delta=fn=>mix(fn(samples[i]),fn(samples[i+1]),lag-i)-fn(state);
  const phase=2*PI*t/period-(short?1.05:0);
  const ripple=amp*(2.25*sin(phase-2.65*u)+.64*sin(2*phase-3.9*u));
  const dy=u*(ripple+2.4*Math.tanh(delta(headY)*.15));
  const dx=u*(.72*amp*sin(phase-2*u+.6)+.42*delta(headX));
  return [x+dx,y+dy];
 }
 const paths=locks.map((parts,i)=>parts.map(v=>{
  if(typeof v==='string')return v;
  return point(v[0],v[1],i===1).map(c=>c.toFixed(3)).join(' ');
 }).join(''));
 return {paths,roots:[point(43,7),point(51,17,true)]};
}
// Keep a released light in the SVG coordinate system so it can drift
// independently of the next head movement. All times are local to the loop.
function lightOrigin(s,[x,y]){
 const position=new DOMMatrix()
  .translate(22,43+s.y).rotate(s.lean).scale(1+.5*s.press,1-s.press)
  .translate(0,-11).rotate(s.tilt).translate(-22,-32);
 return position.transformPoint({x,y});
}
const lights=actions.map((_,k)=>[
 [[2.94,1.39],[1.38,1.25]],[[.58,1.36]]
 ].map((bursts,strand)=>bursts.map(([start,life])=>{
 const state=movement(start,k);
 return {start,life,origin:lightOrigin(state,hairAt(start,k,state).roots[strand])};
})));
function drift(t,k,state=movement(t,k),roots=hairAt(t,k,state).roots){
 const period=duration/1000;
 return lights[k].map((bursts,i)=>{
  for(const {start,life,origin} of bursts){
   const u=((t-start+period)%period)/life;
   if(u>=1)continue;
   const fade=envelope(u,0,.24,.55,1);
   const lift=sin(u*PI);
   const tip=lightOrigin(state,roots[i]);
   const release=ramp(u,.08,.75);
   const x=mix(tip.x,origin.x,release)+(i?5.6:9.6)*u+(i?1.45:-1.3)*lift;
   const y=mix(tip.y,origin.y,release)-(i?8:9.2)*u-(i ? .45 : 2.8)*lift;
   const size=(.38+.72*fade)*(1-.24*u);
   return {x,y,size,opacity:fade};
  }
  return null;
 });
}
function draw(time){
 const t=time/1000,k=selected,state=movement(t,k);
 const {a,sway,left,right,y,lean,tilt,press,feet,gazeX,gazeY,starX,starY,starAngle,starSize}=state;
 const hair=hairAt(t,k,state),drops=drift(t,k,state,hair.roots);
 const blink=1-.95*pulse(t,2.98,.085);
 const expressive=t>.16&&t<2.79;
 const hips=k===7?a:0;
 const arms={armL:armPose(left,-1,hips),armR:armPose(right,1,hips)};
 for(const n of actors){
  transform(n.body,`translate(0 ${y}) `+around(22,43,lean,1+.5*press,1-press));
  transform(n.head,around(22,32,tilt));
  const tail=n['moa-tail'].children;
  hair.paths.forEach((d,i)=>tail[i].setAttribute('d',d));
  drops.forEach((drop,i)=>{
   const light=n['drifting-lights'].children[i];
   light.setAttribute('opacity',drop?.opacity??0);
   if(drop)transform(light,`translate(${drop.x} ${drop.y}) rotate(-28) scale(${drop.size})`);
   else light.removeAttribute('transform');
  });
  transform(n.face,`translate(${gazeX} ${gazeY})`);
  transform(n.footL,around(20,44,-15+feet+4*sway));transform(n.footR,around(28,44,-22-feet-4*sway));
  transform(n['moa-star'],`translate(${starX-20.5} ${starY-37.5}) `+around(20.5,37.5,starAngle,starSize,starSize));
  for(const side of ['armL','armR']){
   n[side].setAttribute('d',arms[side].outline);
   transform(n[side],arms[side].pose);
  }
  let mood=expressive?actions[k][3]:'calm';
  if(k===4&&t>1.58&&t<2.32)mood='peek';
  if(n.current!==mood){
   n.current=mood;
   n['fairy-base'].style.display=['joy','calm'].includes(mood)?'inline':'none';
   n['fairy-eyes'].style.display=mood==='joy'?'none':'inline';
   n['fairy-joy'].style.display=mood==='joy'?'inline':'none';
   n['fairy-expression'].innerHTML=mood==='peek'?expression('fairy','bored').replace('M-1.2 3.6h2.4','M-1.7 3q1.7 2 3.4 0'):expression('fairy',mood);
  }
  transform(n['fairy-eyes'],around(20,25,0,1,blink));
 }
 if(typeof drawCompanions==='function')drawCompanions(t,k,blink);
 $('input').value=time;
 $('output').value=(time/1000).toFixed(2)+' / 3.20초';
}
function animate(now){
 if(last)ms+=Math.min(80,now-last)*(slow?.35:1);
 last=now;
 if(ms>=duration){
  if(loop)ms%=duration;
  else{ms=duration;draw(ms);return run(false)}
 }
 draw(ms);frame=requestAnimationFrame(animate);
}
function run(play){
 cancelAnimationFrame(frame);last=0;paused=!play;
 $('#pause').textContent=paused?'재생':'일시정지';
 if(play)frame=requestAnimationFrame(animate);
}
function choose(i){
 selected=i;
 const [label,title,desc,,pose]=actions[i];
 if(typeof describeCompanions==='function')describeCompanions(i,title);
 else{$('h2').textContent=label+' · '+title;$('p').textContent=desc;}
 document.querySelectorAll('nav button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 ms=reduced.matches?pose:0;draw(ms);run(!reduced.matches);
}
actions.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);$('nav').append(b)});
$('input').oninput=e=>{run(false);ms=Number(e.target.value);draw(ms)};
$('#pause').onclick=()=>{if(ms===duration)ms=0;run(paused)};
$('#again').onclick=()=>{ms=0;draw(ms);run(true)};
$('#slow').onclick=e=>{slow=!slow;e.target.setAttribute('aria-pressed',String(slow))};
$('#loop').onclick=e=>{loop=!loop;e.target.setAttribute('aria-pressed',String(loop))};
reduced.addEventListener('change',()=>choose(selected));
choose(0);
