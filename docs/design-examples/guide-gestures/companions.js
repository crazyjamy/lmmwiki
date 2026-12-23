// 게임 d8fa092의 루미와 나리 원화에서 움직일 부분을 분리했다.
const guideArt=[
`<svg xmlns="http://www.w3.org/2000/svg" class="material-icon fairy-art " data-fairy="keeper" viewBox="0 0 56 52" fill="none" stroke="none" aria-label="루미">
 <defs>
  <radialGradient id="GUIDE" cx="54%" cy="43%" r="59%">
   <stop stop-color="#5551a5"/><stop offset=".43" stop-color="#5551a5"/><stop offset=".79" stop-color="#77ddff"/><stop offset="1" stop-color="#efffff"/>
  </radialGradient>
  <radialGradient id="GUIDE-light" cx="45%" cy="76%" r="66%">
   <stop stop-color="#efffff"/><stop offset=".45" stop-color="#77ddff"/><stop offset="1" stop-color="#77ddff" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="GUIDE-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>
  <radialGradient id="GUIDE-arm" cx="33%" cy="18%" r="90%"><stop stop-color="#f7ffff"/><stop offset=".4" stop-color="#88e5ff"/><stop offset="1" stop-color="#6f82de"/></radialGradient>
 </defs>
 <g class="torso"><g class="fairy-attitude">
  <g class="lumi-wings" fill="url(#GUIDE-light)" opacity=".84"><path class="wingL" d="M16 34C0 37 -3 11 12 23Z"/><path class="wingR" d="M32 26C59 3 55 34 32 34Z"/></g>
  <g fill="url(#GUIDE)">
   <ellipse class="footL" cx="20" cy="46" rx="2.7" ry="4"/><ellipse class="footR" cx="27" cy="45" rx="2.65" ry="3.8"/>
   <ellipse cx="23" cy="40" rx="8" ry="6.6"/>
  </g>
  <g class="head"><path d="M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z" fill="url(#GUIDE)"/>
  <path d="M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z" fill="url(#GUIDE-light)"/>
  <ellipse cx="15" cy="10" rx="4.3" ry="1.3" transform="rotate(-30 15 10)" fill="#fff" opacity=".9"/>
  <g fill="#fffbd5"><circle cx="11" cy="15" r=".75"/><circle cx="24" cy="9" r=".5"/>
  <path class="lumi-star" d="M37 7L38.5 12L43 13.5L38.5 15L37 20L35.5 15L31 13.5L35.5 12Z"/></g>
  <g class="face" transform="translate(23 25)">
   <g fill="#ff7494" opacity=".64"><ellipse cx="-10" cy="4" rx="3" ry="1.7"/><ellipse cx="10" cy="4" rx="3" ry="1.7"/></g>
   <g class="fairy-base"><g class="fairy-eyes" fill="#301d4d">
    <ellipse cx="-6" rx="2.1" ry="3.45"/><ellipse cx="6" rx="2.1" ry="3.45"/>
    <g fill="white"><circle cx="-6.5" cy="-1.3" r=".92"/><circle cx="5.5" cy="-1.3" r=".92"/></g>
   </g>
   <g class="fairy-joy" display="none"><path d="M-9 0Q-6 -5.5 -3 0M3 0Q6 -5.5 9 0" stroke="#38214e" stroke-linecap="round" stroke-width="2"/></g>
   <path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/>
   <path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g><g class="fairy-expression"></g>
  </g>

  </g>
  <g class="veil" fill="url(#GUIDE-light)" opacity="0"><path/><path/></g>
  <g fill="url(#GUIDE-arm)"><path class="armL"/><path class="armR"/></g>
  <g class="glints" fill="#fff4c1"><circle r="1.3"/><circle r=".92"/></g>
 </g></g></svg>`,
`<svg xmlns="http://www.w3.org/2000/svg" class="material-icon fairy-art " data-fairy="nari" viewBox="0 0 56 52" fill="none" stroke="none" aria-label="나리">
 <defs>
  <radialGradient id="GUIDE" cx="54%" cy="43%" r="59%">
   <stop stop-color="#693d9f"/><stop offset=".43" stop-color="#693d9f"/><stop offset=".79" stop-color="#e4a6fc"/><stop offset="1" stop-color="#fff2ff"/>
  </radialGradient>
  <radialGradient id="GUIDE-light" cx="45%" cy="76%" r="66%">
   <stop stop-color="#fff2ff"/><stop offset=".45" stop-color="#e4a6fc"/><stop offset="1" stop-color="#e4a6fc" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="GUIDE-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>
  <radialGradient id="GUIDE-arm" cx="33%" cy="18%" r="90%"><stop stop-color="#fff6ff"/><stop offset=".4" stop-color="#f4b9fc"/><stop offset="1" stop-color="#a273dc"/></radialGradient>
 </defs>
 <g class="torso"><g class="fairy-attitude">
  <g class="back"><g transform="rotate(-14 28 22)">
  <path d="M3 22A25 9 0 0 1 53 22" fill="none" stroke="url(#GUIDE-ring)" stroke-width="3.1"/>

 </g></g>
  <g fill="url(#GUIDE)">
   <ellipse class="footL" cx="25" cy="46" rx="2.7" ry="4"/><ellipse class="footR" cx="32" cy="45" rx="2.65" ry="3.8"/>
   <ellipse cx="28" cy="40" rx="8" ry="6.6"/>
  </g>
  <g class="head"><path d="M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z" fill="url(#GUIDE)"/>
  <path d="M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z" fill="url(#GUIDE-light)"/>
  <ellipse cx="20" cy="10" rx="4.3" ry="1.3" transform="rotate(-30 20 10)" fill="#fff" opacity=".9"/>
  <g fill="#fffbd5"><circle cx="16" cy="15" r=".75"/><circle cx="29" cy="9" r=".5"/>
  <path d="M35 7L36 10L39 11L36 12L35 15L34 12L31 11L34 10Z"/></g>
  <g class="face" transform="translate(28 19)">
   <g fill="#ff7494" opacity=".64"><ellipse cx="-10" cy="4" rx="3" ry="1.7"/><ellipse cx="10" cy="4" rx="3" ry="1.7"/></g>
   <g class="fairy-base"><g class="fairy-eyes" fill="#301d4d">
    <ellipse cx="-6" rx="2.1" ry="3.45"/><ellipse cx="6" rx="2.1" ry="3.45"/>
    <g fill="white"><circle cx="-6.5" cy="-1.3" r=".92"/><circle cx="5.5" cy="-1.3" r=".92"/></g>
   </g>
   <g class="fairy-joy" display="none"><path d="M-9 0Q-6 -5.5 -3 0M3 0Q6 -5.5 9 0" stroke="#38214e" stroke-linecap="round" stroke-width="2"/></g>
   <path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/>
   <path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g><g class="fairy-expression"></g>
  </g>
  </g><g class="front"><g transform="rotate(-14 28 22)">
  <path d="M3 22A25 9 0 0 0 53 22" fill="none" stroke="url(#GUIDE-ring)" stroke-width="3.1"/>
  <path class="gem" fill="#fff6c8" d="M43 25L44 28L47 29L44 30L43 33L42 30L39 29L42 28Z"/>
 </g></g>

  <g fill="url(#GUIDE-arm)"><path class="armL"/><path class="armR"/></g>
  <g class="glints" fill="#fff4c1"><circle r="1.3"/><circle r=".92"/></g>
 </g></g></svg>`
];
const descriptions=[
 ['한 손 흔들기','고개 숙여 인사'],
 ['두 손 모아 반기기','두 번 박수 치기'],
 ['한 손을 가슴에','손 모으고 들썩이기'],
 ['양팔과 날개 펼치기','기우는 고리 붙잡기'],
 ['날개로 몸 감싸기','손끝 꼼지락거리기'],
 ['두 손을 베고 눕기','입 가리고 하품하기'],
 ['날개 펴고 기지개','고리 위 별빛 굴리기'],
 ['손 모아 끄덕이기','팔짱 끼고 가슴 펴기']
];
const companions=[['moon','moonMini'],['planet','planetMini']].map((ids,i)=>ids.map(id=>{
 const host=document.getElementById(id);
 host.innerHTML=guideArt[i].replaceAll('GUIDE',id+'-art');
 const nodes={};
 for(const el of host.querySelectorAll('[class]'))nodes[el.getAttribute('class')]=el;
 return nodes;
}));
function describeCompanions(i,title){
 document.querySelectorAll('.cast p').forEach((p,j)=>p.textContent=descriptions[i][j]||title);
}
for(const btn of document.querySelectorAll('.tabs button'))btn.onclick=()=>{
 const view=btn.dataset.view;
 document.querySelector('.cast').classList.toggle('focus',view!=='all');
 for(const card of document.querySelectorAll('article'))card.hidden=view!=='all'&&card.dataset.guide!==view;
 for(const b of document.querySelectorAll('.tabs button'))b.setAttribute('aria-pressed',String(btn===b));
};

function guideMotion(t,k,moon){
 const a=envelope(t,.18,.82,2.29,3.02);
 const b=envelope(t,.31,.98,2.39,3.1);
 const wave=sin(t*PI/1.6),bob=sin(PI*(t-.76)*3)*a;
 const c=moon?23:28;
 let y=(cos(t*PI/1.6)-1)*(moon?1.25:.75),tilt=0,lean=0,press=0,kick=0;
 let open=0,fold=0,angle=2.8*wave,rise=0,look=0,lookY=0;
 const l=[c-6.8,38,32],r=[c+6.8,38,-32];
 function move(hand,x,y,rot,v=a){
  hand[0]=mix(hand[0],c+x,v);hand[1]=mix(hand[1],y,v);hand[2]=mix(hand[2],rot,v);
 }
 if(moon){
  switch(k){
   case 0:
    move(r,12+2*sin(3*PI*t),30+wave,32+24*wave);
    move(l,-4,37,30,b);lean=-4*a;tilt=-3*b;open=.35*b;kick=8*wave;look=.65*a;break;
   case 1:
    move(l,-2.7,35,24);move(r,2.7,35,-24,b);open=.9*a;
    y-=2.2*a;tilt=-5*b;kick=13*b;break;
   case 2:
    move(l,0,36,55);move(r,9,37,-20,b);
    tilt=6*b;open=.35*a;lookY=-.9*a;y-=.45*bob;break;
   case 3:{
    const recoil=pulse(t,.55,.42);
    move(l,-13,33,-53);move(r,13,32,53,b);
    open=a+.4*recoil;lean=6*recoil;tilt=4*a;y-=2.5*recoil;kick=-11*a;break;
   }
   case 4:
    move(l,-4,34.5,30);move(r,4,34.5,-30,b);
    fold=b;tilt=-7*a;press=.05*a;lookY=a;break;
   case 5:
    move(l,-9,32,30);move(r,-3.4,34,65,b);
    tilt=-17*b;lean=-5*b;press=.05*a;fold=.45*b;y+=a*2;kick=-10*b;break;
   case 6:
    move(l,-13,28,-25);move(r,13,27,25,b);
    open=a;lean=5*wave*a;press=-.045*a;lookY=-1.25*a;kick=17*b;break;
   case 7:
    move(l,-2.6,36,38);move(r,2.6,36,-38,b);
    tilt=-4*a;press=.065*pulse(t,1.46,.5);y+=press*23;open=.35*b;break;
  }
 }else{
  switch(k){
   case 0:{
    const bow=envelope(t,.32,1.12,1.44,2.34);
    move(l,-3,38,32);move(r,3,38,-32);
    y+=3.4*bow;press=.105*bow;tilt=3*bow;lookY=1.35*bow;angle+=9*bow;rise=1.5*bow;break;
   }
   case 1:{
    const clap=pulse(t,.94,.23)+pulse(t,1.59,.23);
    move(l,-9.6+6.75*clap,35,-8+34*clap);
    move(r,9.6-6.75*clap,35,8-34*clap);
    y-=1.5*clap;angle+=6*clap;tilt=4*b;kick=13*clap;break;
   }
   case 2:
    move(l,-2.8,35+.6*bob,28);move(r,2.8,35+.6*bob,-28);
    y-=1.7*bob;press=.035*bob;angle+=3.5*bob;kick=9*a;lookY=-.6*a;break;
   case 3:{
    const jolt=pulse(t,.46,.35);
    angle+=21*a+6*jolt;rise=1.2*a;tilt=-4*b;
    move(l,-11,30.3,12);move(r,11,33,-8,b);
    y-=2.2*jolt;lookY=.8*b;kick=12*jolt;break;
   }
   case 4:
    move(l,-4+1.1*bob,36+.85*bob,36);move(r,4-1.1*bob,36-.85*bob,-36);
    tilt=-6*a;rise=-3.8*b;angle+=5*b;lookY=.8*a;break;
   case 5:
    move(r,1.5,27,-16,b);move(l,-6,39,30);
    tilt=6*a;angle+=7*b;rise=1.7*b;press=.055*a;y+=1.6*a;break;
   case 6:
    move(r,12+2*wave,30+2*wave,16,b);
    move(l,-5,39,39);
    angle+=10*wave*a;look=1.1*wave;lookY=.8*a;tilt=4*wave;break;
   case 7:
    move(l,3.7,38,66);move(r,-3.7,36,-68,b);
    press=-.045*a;tilt=-5*b;angle+=7*b;y-=1.1*a;kick=8*b;break;
  }
 }
 return {a,c,l,r,y,lean,tilt,press,kick,open,fold,angle,rise,look,lookY};
}

// Each wing bends at its tip, with a delayed trailing edge.
function wings(n,t,v){
 const {open,fold}=v;
 for(const dir of [-1,1]){
  const flutter=sin(t*PI*1.25+dir*.23)*(1-.68*fold);
  const width=13.5+open*2.2+flutter*1.1-3.4*fold;
  const height=11+open*4+flutter*2.3-12*fold;
  const x=dir<0?12:35;
  const wing=dir<0?n.wingL:n.wingR;
  wing.setAttribute('d',`M${x} 34 C${x-dir*3} 28 ${x+dir*(width-3)} ${29-height} ${x+dir*width} ${32-height}
    C${x+dir*(width+3)} ${35-height*.48} ${x+dir*(width*.52)} ${38+fold*3} ${x} 34Z`);
 }
 n.veil.setAttribute('opacity',fold*.92);
 for(const [i,side] of [-1,1].entries()){
  const x=23+side*(15-3*fold);
  const tip=x-side*13*fold;
  n.veil.children[i].setAttribute('d',`M${x} 31 Q${x+side*4} 45 ${tip} 43 Q${tip+side*3} 36 ${x} 31Z`);
 }
 transform(n['lumi-star'],around(37,13.5,9*sin(t*PI/1.6),1+.08*open,1+.08*open));
}
function ring(n,t,k,v){
 const lag=guideMotion((t+3.06)%3.2,k,false);
 const pose=`translate(0 ${mix(v.rise,lag.rise,.4)}) `+around(28,22,mix(v.angle,lag.angle,.45));
 transform(n.back,pose);transform(n.front,pose);
 const orbit=k===6?envelope(t,.42,1.83,2.07,2.99):0;
 const theta=PI*(.29+.41*orbit+.04*sin(t*PI/1.6));
 transform(n.gem,`translate(${28+25*cos(theta)-43} ${22+9*sin(theta)-29})`);
}
function lightTrail(n,t,k,moon){
 const amount=k===5?.55:1;
 for(const [i,spot] of [...n.glints.children].entries()){
  const u=((t+3.2-(i?1.43:.12))%3.2)/1.37;
  const opacity=envelope(u,0,.26,.55,1)*amount;
  spot.setAttribute('opacity',opacity);
  if(!opacity)continue;
  const side=i?-1:1;
  const x=moon?39+10*u+2*sin(PI*u):28+side*(19+6*u+2*sin(PI*u));
  const y=moon?14-11*u+i*2:22+(i?9:1)-12*u;
  transform(spot,`translate(${x} ${y}) scale(${.3+.75*opacity})`);
 }
}
function drawCompanions(t,k,blink){
 companions.forEach((pair,i)=>{
  const moon=i===0;
  const v=guideMotion(t,k,moon);
  const {c,lean,tilt,y,press,kick,look,lookY}=v;
  const arms=[armPose(v.l,-1,0,c),armPose(v.r,1,0,c)];
  for(const n of pair){
   transform(n.torso,`translate(0 ${y}) `+around(c,43,lean,1+.38*press,1-press));
   transform(n.head,around(c,32,tilt));
   transform(n.face,`translate(${c+look} ${(moon?25:19)+lookY})`);
   transform(n.footL,around(c-3,44,9+kick));
   transform(n.footR,around(c+4,44,-8-kick));
   if(moon)wings(n,t,v);else ring(n,t,k,v);
   lightTrail(n,t,k,moon);
   arms.forEach(({outline,pose},j)=>{
    const arm=j?n.armR:n.armL;
    arm.setAttribute('d',outline);transform(arm,pose);
   });
   const mood=t>.16&&t<2.79?actions[k][3]:'calm';
   if(n.current!==mood){
    n.current=mood;
    n['fairy-base'].style.display=['joy','calm'].includes(mood)?'inline':'none';
    n['fairy-eyes'].style.display=mood==='joy'?'none':'inline';
    n['fairy-joy'].style.display=mood==='joy'?'inline':'none';
    n['fairy-expression'].innerHTML=expression(moon?'keeper':'nari',mood);
   }
   transform(n['fairy-eyes'],around(0,0,0,1,blink));
  }
 });
}
