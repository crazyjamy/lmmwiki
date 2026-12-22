// 50종을 눈의 비율과 몸의 실루엣으로 직접 짝지은 위키 검토안.
(()=>{
  const {stars,paths}=window.youngStars;
  // 반쪽 눈 간격, 가로·세로 반지름, 기울기, 웃을 때 바깥쪽 굵기
  const eyes=[
    ['콩눈',8,3.3,4.5,0,2.4],['긴 사선',8.6,3.3,6.4,-6,3.3],
    ['수줍은 점',10.4,2.6,3.4,-9,1.8],['둥근 구슬',9,4,4.1,0,3.1],
    ['졸린 눈',8.8,4.1,2,-9,1.6],['비스듬한 씨앗',7.2,2.8,5,10,3],
    ['가로 콩',10,4,2.9,8,2.3],['세로 물방울',9.2,3.2,5.9,-6,2.7],
    ['작은 단추',6.6,2.7,2.7,0,2],['가는 타원',10.1,2.4,5.4,5,1.9]
  ];
  // 가로·세로 비율, 몸 기울기, 눈높이, 두 눈의 간격 보정
  const forms=[['포동',1.09,.94,0,1,1.02],['기웃',.98,1.04,-7,0,.94],
    ['납작',1.14,.86,3,-1,1.07],['길쭉',.91,1.12,0,1,.93],['동글',1,1,5,-1,1]];
  const groups=[
    'crumb soot pink puff violet star moss bubble sesame sugar',
    'linen comet lily coral milk mint ripple dew ash lavender',
    'honey cookie petal toast night seafoam cloud dandelion chestnut echo',
    'pearl opal butterfly flame lullaby clover breeze sprout acorn rainbow',
    'ribbon mushroom mist peach cocoa tangerine puddle lemon aurora snow'
  ];
  const specs=new Map();
  groups.forEach((line,j)=>line.split(' ').forEach((id,i)=>specs.set(id,[eyes[i],forms[j]])));
  const dark=new Set(['soot','night','mist']);
  const rhythms={wink:950,blush:1300,joy:880,content:1160,sleep:1570};
  function portrait(star,level,original,uid,bud=null){
    const [eye,form]=specs.get(star.id);
    const [,sx,sy,lean,dy,spacing]=form;
    const k=bud?(level-2)/3:0;
    const toward=(a,b)=>a+(b-a)*k;
    const [gap,w,h,angle,weight]=eye.slice(1).map((v,i)=>bud?toward(v,bud.eye[i]):v);
    const inverted=!original&&dark.has(star.id);
    const ink=inverted?'#fffaff':'#30233e',outline=bud?.path||paths[star.outline[level-1]];
    const wrap=document.createElement('div');
    wrap.innerHTML=`<svg viewBox="10 10 80 80" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}base" x1="14%" y1="5%" x2="82%" y2="100%">
          ${star.colors.map((c,i)=>`<stop offset="${[0,.47,.76,1][i]}" stop-color="${c}"/>`).join('')}
        </linearGradient>
        <radialGradient id="${uid}shine" cx="24%" cy="17%" r="58%">
          <stop stop-color="white" stop-opacity=".72"/><stop offset=".38" stop-color="#f6fcff" stop-opacity=".27"/><stop offset="1" stop-color="#f6fcff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="body"><path d="${outline}" fill="url(#${uid}base)"/>
        ${inverted?`<path d="${outline}" fill="#211d44" opacity=".74"/>`:''}
        <path d="${outline}" fill="url(#${uid}shine)" stroke="#fff4" stroke-width=".75"/>
        <g fill="${original?'#352743':ink}"><path class="eye"/><path class="eye"/></g>
        ${level>=2?`<path class="mouth" d="M47 58Q50 61 53 58" stroke="${original?'#352743':ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`:''}
      </g></svg>`;
    const svg=wrap.firstElementChild,body=svg.querySelector('.body'),pair=svg.querySelectorAll('.eye');
    function draw(t,pose){
      const scale=bud?.scale??(level===1?.76:.83);
      const lift=original||pose?0:t*(level===1?1.2:2.5);
      const x=original?1:toward(sx,1)-.035*lift,y=original?1:toward(sy,1)+.035*lift;
      body.setAttribute('transform',`translate(${50+(pose?.x||0)} ${50-lift+(pose?.y||0)}) rotate(${original?0:toward(lean,0)+lift*1.4+(pose?.angle||0)}) scale(${scale*x*(1-(pose?.stretch||0)*.6)} ${scale*y*(1+(pose?.stretch||0))}) translate(-50 -50)`);
      pair.forEach((path,i)=>{
        const sign=i?1:-1;
        const close=original?0:star.face==='wink'&&i?.08*t:t;
        const a=original?2.5:w+(4.4-w)*close;
        const b=original?3.6:h*(1-close);
        const thick=original?0:weight*close,arch=close*(star.face==='sleep'?1.7:3.1);
        const cx=50+sign*(original?9:gap*toward(spacing,1)),cy=original?48:toward(48+dy,bud?.y??48)+close;
        // 안쪽에서 바깥쪽으로 갈수록 도톰해지는 곡선을 같은 네 구간으로 보간한다.
        path.setAttribute('transform',`translate(${cx} ${cy}) scale(${sign} 1) rotate(${original?0:angle*(1-close)})`);
        const inner=.552*b+1.25*close,outer=.552*b+thick*.85;
        path.setAttribute('d',`M${-a} 0 C${-a} ${-inner} ${-.52*a} ${-b-arch-thick*.38} 0 ${-b-arch-thick*.38}
          C${.56*a} ${-b-arch-thick*.38} ${a} ${-outer} ${a} 0
          C${a} ${outer} ${.5*a} ${b-arch+thick*.66} 0 ${b-arch+thick*.52}
          C${-.56*a} ${b-arch+thick*.42} ${-a} ${inner} ${-a} 0Z`);
      });
    }
    draw(0);
    return {svg,draw};
  }
  window.youngFeatures=(id,face)=>{
    const [eye,form]=specs.get(id);
    return [eye[0],form[0],rhythms[face]];
  };
  window.youngPortrait=portrait;
  for(const host of document.querySelectorAll('star-nursery')){
    const root=host.attachShadow({mode:'open'}),one=s=>root.querySelector(s);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    root.innerHTML=`<style>
      :host{display:block;color:#eaf1ff;font:14px/1.5 system-ui,sans-serif;container-type:inline-size}
      *{box-sizing:border-box}
      .row,.tools{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .row{justify-content:space-between;margin:12px 0}
      .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:6px}
      button,select{font:inherit;color:inherit;background:#253045;border:1px solid #415372;border-radius:12px;padding:6px 10px;min-height:44px;cursor:pointer}
      button[aria-pressed=true]{color:#16223c;background:#b9dcff}
      .grid button{padding:0 0 8px;font-size:12px;background:linear-gradient(#111b30,#282746)}
      .grid button[aria-pressed=true]{border-color:#b9dcff;color:#b9dcff;box-shadow:inset 0 0 0 1px}
      button:focus-visible{outline:2px solid white}
      svg{display:block;width:100%;max-width:140px;margin:auto;overflow:visible}
      .preview{background:radial-gradient(ellipse at 70% 100%,#3e335d,#131c31 80%);border-radius:18px;
        display:grid;grid-template-columns:50px 1fr 1fr;place-items:center;padding:10px;color:#bfd5ef}
      .preview svg{max-width:152px}.preview b{color:#fff}
      .caption{color:#becde3;font-size:13px;margin:8px 0}
      @container(max-width:340px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.row{font-size:13px}}
    </style>
    <div class="row"><select aria-label="어린 별 선택">${stars.map((s,i)=>`<option value="${i}">${s.name}</option>`).join('')}</select><b></b><button class="play">웃어 보기</button></div>
    <div class="preview"></div>
    <div class="caption"></div>
    <div class="row"><div class="tools"><button value="1">Lv.1</button><button value="2">Lv.2</button></div>
    <div class="tools"><button class="old">기존</button><button class="smile">웃는 눈</button></div></div>
    <div class="grid"></div>`;
    let level=2,current=1,old=false,smile=false,frame=0,duo=[];
    const preview=one('.preview'),grid=one('.grid'),select=one('select');
    function stop(){cancelAnimationFrame(frame);frame=0}
    function show(index){
      stop();current=index;select.value=index;
      const s=stars[index],[eye,form]=specs.get(s.id);
      one('b').textContent=form[0]+' · '+eye[0];
      one('.caption').textContent=s.name+' · '+(s.face==='wink'?'한쪽 눈만 살짝 접어요.':s.face==='sleep'?'천천히 눈을 감아요.':'바깥쪽이 도톰하게 접혀요.')+(dark.has(s.id)?' 어두운 몸과 흰 눈을 시험했어요.':'');
      preview.innerHTML='<span></span><span>기존</span><b>개선안</b>';
      duo=[1,2].map(l=>{
        const title=document.createElement('span');title.textContent='Lv.'+l;
        const actor=portrait(s,l,false,'try-'+l);
        preview.append(title,portrait(s,l,true,'ref-'+l).svg,actor.svg);
        return actor;
      });
      for(const btn of grid.children)btn.setAttribute('aria-pressed',String(+btn.value===index));
      pose(smile?1:0);
    }
    function pose(t){duo.forEach(a=>a.draw(t))}
    function play(){
      stop();
      if(reduced.matches){smile=!smile;old=false;fill();return}
      const duration=rhythms[stars[current].face];
      let start;
      function tick(now){
        start??=now;
        const t=(now-start)/duration;
        const u=Math.max(0,Math.min(1,t/.33,(1-t)/.35));
        pose(smile?1-u*u*(3-2*u):u*u*(3-2*u));
        if(t<1)frame=requestAnimationFrame(tick);else pose(smile?1:0);
      }
      frame=requestAnimationFrame(tick);
    }
    function fill(){
      grid.replaceChildren();
      stars.forEach((s,i)=>{
        const btn=document.createElement('button'),a=portrait(s,level,old,'tile-'+i);
        btn.value=i;btn.append(a.svg,s.name);grid.append(btn);
        const rest=smile&&!old?1:0;
        a.draw(rest);
        let raf=0,value=rest;
        function animate(to){
          cancelAnimationFrame(raf);
          if(reduced.matches||old)return;
          const start=performance.now(),from=value;
          function step(now){
            const k=Math.min(1,Math.max(0,(now-start)/230));
            value=from+(to-from)*k*k*(3-2*k);a.draw(value);
            if(k<1)raf=requestAnimationFrame(step);
          }
          raf=requestAnimationFrame(step);
        }
        btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&!rest)animate(1)};
        btn.onpointerleave=e=>{if(e.pointerType==='mouse'&&!rest)animate(0)};
        btn.onclick=e=>{
          show(i);
          if(!reduced.matches)play();
          if(!old&&!rest&&!reduced.matches){
            cancelAnimationFrame(raf);value=1;a.draw(1);
            if(!btn.matches(':hover')||e.pointerType!=='mouse')animate(0);
          }
        };
      });
      for(const b of root.querySelectorAll('.tools button[value]'))b.setAttribute('aria-pressed',String(+b.value===level));
      one('.old').setAttribute('aria-pressed',String(old));
      one('.smile').setAttribute('aria-pressed',String(smile));one('.smile').disabled=old;
      show(current);
    }
    for(const btn of root.querySelectorAll('.tools button[value]'))btn.onclick=e=>{level=+btn.value;fill()};
    one('.old').onclick=()=>{old=!old;fill()};
    one('.smile').onclick=()=>{smile=!smile;fill()};
    one('.play').onclick=play;
    preview.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches)play()};
    select.onchange=()=>{show(+select.value);if(!reduced.matches)play()};
    reduced.addEventListener('change',fill);
    fill();
  }
})();
