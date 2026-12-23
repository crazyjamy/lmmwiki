const names=['평온','기쁨','설렘','놀람','수줍음','졸림','뿌듯함'];
const moods=['rest','joy','eager','shock','shy','sleep','proud'];
const cast=[
 ['moa','모아','황금빛 혜성',['#fffbe5','#ffd974','#ef8a40'],20,31,
 ['두 갈래 꼬리를 살랑이며 빛을 찾아요.','골드가 모이면 꼬리를 흔들며 두 번 뛰어요.','작은 빛을 발견하고 눈을 반짝여요.','갑자기 쏟아진 빛에 눈이 동그래져요.','칭찬을 듣고 꼬리를 흔들며 살짝 기울어요.','꼬리가 느려지고 눈이 스르르 감겨요.','모은 골드를 건네고 활짝 웃어요.']],
 ['lumi','루미','초승달',['#f4fbff','#b9dcf5','#887ad1'],23,30,
 ['날갯짓하며 밤하늘에 느긋하게 떠 있어요.','돌아온 별을 향해 몸을 기울여 반겨요.','배웅할 별을 보고 살짝 몸을 들어 올려요.','낯선 항로를 발견하고 살짝 뒤로 물러나요.','두 날개를 접고 고개를 기울여요.','옆으로 누운 초승달이 천천히 내려앉아요.','무사히 돌아온 별을 보고 미소 지어요.']],
 ['nari','나리','고리 행성',['#fff2ff','#d2aff9','#8762d1'],28,23,
 ['고리를 기울이며 다음 할 일을 살펴요.','임무 보상이 생기면 두 번 끄덕여요.','새로운 부탁을 듣고 눈을 반짝여요.','예상 밖의 소식에 고리가 기우뚱해요.','고리를 볼 가까이 들어 올려요.','눈을 감고 느리게 꾸벅여요.','임무를 마친 별과 함께 어깨를 펴요.']]
];
const $=s=>document.querySelector(s);
const star=(x,y,s,c='#fff9cc')=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="spark" fill="${c}" d="M0 -4 Q.6 -.6 3 0 Q.6 .6 0 4 Q-.6 .6 -3 0 Q-.6 -.6 0 -4"/></g>`;
function face(m,x,y){
 const skin='#533e61',eyes=[-4.5,4.5].map(dx=>{
  if(['joy','sleep','proud'].includes(m))return `<path d="M${dx-2} 0q2 ${m==='sleep'?3:-3.5} 4 0" fill="none" stroke="${skin}" stroke-width="1.65" stroke-linecap="round"/>`;
  if(m==='shy')return `<path d="M${dx-1.6} 0q1.6 2.3 3.2 0" fill="none" stroke="${skin}" stroke-width="1.55" stroke-linecap="round"/>`;
  const wide=['shock','eager'].includes(m);
  return `<ellipse cx="${dx}" cy="0" rx="${wide?2.25:1.6}" ry="${wide?2.8:2.2}"/>`+(wide?`<circle cx="${dx-.6}" cy="-.9" r=".85" fill="white"/>`:'')
 }).join('');
 return `<g transform="translate(${x} ${y+(m==='shy'?1:m==='proud'?-1:0)})" fill="${skin}">
 <g class="${['rest','eager','shy'].includes(m)?'eyes':'expression'}">${eyes}</g>
 <g fill="#fa7b83" opacity="${m==='shy'?.88:m==='sleep'?.25:m==='rest'?.36:.65}"><ellipse cx="-7" cy="3.3" rx="2.6" ry="1.35"/><ellipse cx="7" cy="3.3" rx="2.6" ry="1.35"/></g>
 ${m==='shock'||m==='sleep'?`<ellipse cy="4" rx="1.25" ry="${m==='shock'?1.8:.75}"/>`:m==='joy'?'<path d="M-2.5 3Q0 4 2.5 3C2 7 -2 7 -2.5 3"/>':`<path d="M-2 3.5q2 ${m==='proud'?3:1.8} 4 0" fill="none" stroke="${skin}" stroke-linecap="round" stroke-width="1.3"/>`}
 </g>`
}
function portrait(i,m,k){
 const [id,name,,colors,x,y]=cast[i],fill='url(#'+k+')';
 const ring=front=>`<g class="ring"><g transform="rotate(-14 28 26)"><path d="M3 26A25 7.7 0 0 ${front?0:1} 53 26" fill="none" stroke="#a991f8" stroke-width="4.4"/><path d="M3 25.5A25 7.7 0 0 ${front?0:1} 53 25.5" fill="none" stroke="#fbe2ff" stroke-width="2.3"/>${front?star(44,32,1.05)+'<circle cx="12" cy="32" r="1.6" fill="#ffe187"/>':''}</g></g>`;
 const forms=[
 `<g class="tail"><path fill="#f39341" d="M8 23C18 11 29 18 48 2Q45 14 35 21Q44 22 53 15Q47 31 27 41Z"/><path fill="#ffcf61" d="M9 23Q15 17 27 15Q38 13 46 6Q38 21 27 23Q39 25 50 19Q41 32 28 33Z"/><path fill="#fff7bc" d="M10 25Q23 18 36 16Q29 23 21 25Q31 27 40 25Q33 30 22 31Z"/>${star(33,9,.75)}${star(46,31,.65,'#ffd884')}</g><circle cx="20" cy="31" r="15.5" fill="${fill}"/><path d="M10 25Q12 21 17 20" stroke="#fffdec" stroke-width="2.3" stroke-linecap="round" fill="none"/>`,
 `<g class="wings" fill="url(#${k}w)"><path d="M15 25C3 9 0 19 5 30Q9 35 15 31Z"/><path d="M39 25C51 9 54 19 49 30Q45 35 39 31Z"/></g><path d="M32 6C19 3 8 14 8 27C8 40 20 47 32 42C39 39 43 32 41 27C40 24 37 29 32 25C23 19 25 10 32 6Z" fill="${fill}"/>${star(36,15,1.15,'#cfeeff')}${star(43,9,.5)}`,
 ring(false)+`<circle cx="28" cy="26" r="17" fill="${fill}"/><path d="M17 16Q23 11 30 12" stroke="#fff3ff" opacity=".75" stroke-width="2.2" stroke-linecap="round" fill="none"/>${star(45,9,.75,'#ffe5ff')}`
 ];
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 52" role="img" aria-label="${name} · ${names[moods.indexOf(m)]}"><defs><radialGradient id="${k}" cx="32%" cy="23%" r="84%"><stop stop-color="${colors[0]}"/><stop offset=".55" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></radialGradient><linearGradient id="${k}w" x2="0" y2="1"><stop stop-color="#f4fbff" stop-opacity=".85"/><stop offset="1" stop-color="#887ad1" stop-opacity=".38"/></linearGradient></defs><g class="body"><g class="gesture">${forms[i]}${face(m,x,y)}${i===2?ring(true):''}${['joy','proud','eager'].includes(m)?star(9,10,.8)+star(46,41,.65):''}</g></g></svg>`
}
let state=0,still=matchMedia('(prefers-reduced-motion: reduce)').matches,paused=false;
function controls(){
 document.body.classList.toggle('paused',paused);
 document.body.classList.toggle('still',still);
 $('#pause').textContent=paused||still?'재생':'일시정지';
 $('#still').setAttribute('aria-pressed',String(still));
 $('#status').textContent=names[state]+' · '+(still?'정지 원화':paused?'일시정지':'모션 미리보기');
}
function render(){
 const m=moods[state];
 document.body.dataset.mood=m;
 document.querySelectorAll('nav button').forEach((el,i)=>el.setAttribute('aria-pressed',String(state===i)));
 $('section').innerHTML=cast.map(([id,name,theme,colors,x,y,details],i)=>`<article data-id="${id}"><div class="line"><h2 style="color:${colors[1]}">${name}<span>${theme}</span></h2><a href="${id}.svg">기본 SVG</a></div><div class="stage">${portrait(i,m,id)}</div><p>${details[state]}</p><div class="compare"><div><img alt="${name} 기존 모습" src="../assets/fairies/${id}.svg"><small>기존 52px</small></div><div>${portrait(i,m,id+'s')}<small>시안 52px</small></div><div>${portrait(i,m,id+'l')}<small>시안 72px</small></div></div></article>`).join('');
 controls();
}
names.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{state=i;render()};$('nav').append(b)});
$('#pause').onclick=()=>{paused=still?false:!paused;still=false;controls()};
$('#still').onclick=()=>{still=!still;paused=false;controls()};
$('#replay').onclick=()=>{still=false;paused=false;render()};
render();
