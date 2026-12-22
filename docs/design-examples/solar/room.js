// 공개 67의 390 × 844 화면에서 읽은 CSS 픽셀 좌표. 상단 290px는 비교 영역에서 제외한다.
window.mountStarRoom=(root,scenes,reduced,create,smooth)=>{
  const base=new URL('.',Array.from(document.scripts).find(s=>s.src.endsWith('/room.js')).src);
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const rooms={
    9:[193.43,617.64,65.52,[[204.19,590.91,44],[258.8,643.31,44],[87.19,496.53,44],[118.39,307.59,44],[336.8,586.23,44],[243.19,524.73,44],[118.39,627.22,44],[56,634.53,44],[44.3,579.22,44]]],
    24:[13.81,570.61,42.58,[[139,363.66,48],[203,363.66,48]]],
    50:[20.81,577.09,28.56,[[139,363.66,48],[203,363.66,48]]]
  };
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  root.innerHTML=`<style>
  :host{display:block;container-type:inline-size;color:#edf3ff;font:14px/1.5 system-ui,sans-serif}
  *{box-sizing:border-box}
  .bar,.actions,nav{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0}
  select,button{font:inherit;border:1px solid #465575;background:#202e44;color:inherit;min-height:44px;border-radius:11px;padding:4px 10px;cursor:pointer}
  label{display:flex;align-items:center;gap:4px;min-height:44px}
  input{accent-color:#bcdaff;margin:0}
  input[type=checkbox]{width:18px;height:18px}
  button[aria-pressed=true]{background:#bfddff;color:#11243a}
  nav button{flex:1;padding:3px 0}
  .stage{display:flex;gap:10px;justify-content:center}
  article{width:390px;max-width:100%;min-width:0}
  header{display:flex;justify-content:space-between;padding:7px;color:#c8d6ec}
  article+article b{color:#93e7ff}
  .crop{height:490px;overflow-x:auto;border-radius:16px;background:#101520}
  .sky{position:relative;width:390px;height:480px;background-position:0 -290px;overflow:hidden;isolation:isolate}
  svg{position:absolute;display:block;overflow:visible;pointer-events:none}
  .glint{visibility:hidden}
  .front{position:absolute;inset:0;background:inherit;pointer-events:none}
  .name{position:absolute;top:330px;left:68px;font:bold 14px/21px system-ui;color:#f7fbff}
  i{position:absolute;border:1px dashed #ffdd84;border-radius:10px;background:#ffc64c15;pointer-events:none}
  i.place{border-color:#7ee2ff;background:#74cfff11}
  .time{flex:1;min-width:90px;height:40px}
  output{font-variant-numeric:tabular-nums}
  p{color:#c6d3e8;margin:6px 0;word-break:keep-all}
  .switch{display:none}
  @container(max-width:789px){.switch{display:flex;gap:6px}.stage article:not(.active){display:none}.bar{font-size:13px}.crop{scrollbar-width:thin}}
  </style>
  <div class="bar"><select aria-label="선택한 별">${models.map(m=>`<option>${m.name}</option>`).join('')}</select>
  <select aria-label="화면 속 별 수" class="count">${[9,24,50].map(n=>`<option value="${n}" ${n===24?'selected':''}>${n}마리</option>`).join('')}</select>
  <label><input type="checkbox" checked class="dock">교감 패널</label>
  <label><input type="checkbox" class="boxes">버튼 영역</label></div>
  <nav>${Object.entries(scenes).map(([k,v])=>`<button value="${k}">${v[0]}</button>`).join('')}</nav>
  <div class="switch"><button aria-pressed="false">기존</button><button aria-pressed="true">보정</button></div>
  <div class="stage"></div>
  <div class="actions"><button class="reset">기본</button><button class="play">재생</button><input class="time" aria-label="재생 시점" type="range" min="0" max="3000"><output></output></div>
  <p class="note"></p><p>노란 선은 보상, 하늘색 선은 배치와 패널 버튼 영역입니다. 좁은 화면에서는 좌우로 밀어 보세요.</p>`;
  const stage=q('.stage'),range=q('.time'),play=q('.play');
  let actors=[],ms=0,key='sad',variant=1,frame=0;
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=reduced.matches?'표정 보기':'재생'}
  function show(t){
    ms=Math.min(3000,t);range.value=ms;range.disabled=reduced.matches;
    for(const actor of actors)actor.render(ms,reduced.matches);
    q('output').textContent=(ms/1000).toFixed(2)+'초';
  }
  function build(){
    stop();actors=[];stage.replaceChildren();
    const model=models[q('select').selectedIndex],n=+q('.count').value,open=q('.dock').checked;
    const [x,y,w,rewards]=rooms[n];
    for(let i=0;i<2;i++){
      const card=document.createElement('article');
      card.classList.toggle('active',variant===i);
      card.innerHTML=`<header><b>${i?'보정':'기존'} · ${model.name}</b><span>은하계 ${w}px${open?' / 패널 34px':''}</span></header><div class="crop"><div class="sky"></div></div>`;
      stage.append(card);
      const sky=card.querySelector('.sky');
      sky.style.backgroundImage='url("'+new URL('s317-'+n+'-'+Number(open)+'.png',base)+'")';
      function star(left,top,width,part){
        const small=i&&width<=34,uid='room-'+part+i+'-';
        const a=create(small?{...model,smallFace:true}:model,key,uid);
        a.svg.setAttribute('viewBox','0 0 100 100');
        a.svg.style.cssText=`left:${left}px;top:${top-290}px;width:${width}px;height:${width}px`;
        sky.append(a.svg);
        const options={glow:{checked:true},symbol:{checked:true}};
        connectStarReaction(a,model.id,key,options,smooth,uid+'finish');
        if(small)correctSmallStar(a,model.id,uid,options,key,smooth);
        actors.push(a);
      }
      function mask(shape){
        const front=document.createElement('div');front.className='front';
        front.style.clipPath=shape;sky.append(front);
      }
      function box([x,y,w,h=w],place=false){
        if(!q('.boxes').checked)return;
        const el=document.createElement('i');if(place)el.className='place';
        el.style.cssText=`left:${x}px;top:${y-290}px;width:${w}px;height:${h}px`;sky.append(el);
      }
      star(x,y,w,'field');
      if(n===9)mask('circle(13px at 226.19px 322.91px)');
      rewards.forEach(r=>box(r));
      if(open){
        mask('inset(316.02px 12px 51px round 22px)');
        star(29,624.31,34,'dock');
        sky.insertAdjacentHTML('beforeend',`<span class="name" style="font-size:${model.name.length>2?11:14}px">${model.name}</span>`);
        for(const x of [185,229,273,317])box([x,619.31,x===317?44:40,44],true);
      }
      box([102.83,719,48],true);
      card.querySelector('.crop').scrollLeft=n===9&&!open?85:0;
    }
    q('.note').textContent=(n===9?'패널을 열면 선택한 별이 가려집니다. 닫고 머리 위 골드와 비교하세요.':n===24?'패널 윗변과 별 아랫부분을 살펴보세요.':'은하계의 작은 얼굴과 패널의 표정을 함께 비교하세요.')+' 보정은 34px 이하에만 적용합니다.';
    all('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.value===key)));
    show(ms);
  }
  function start(){
    stop();if(reduced.matches){show(3000);return}
    if(ms===3000)show(0);
    const from=performance.now()-ms;play.textContent='정지';
    function tick(now){show(Math.max(0,now-from));if(ms<3000)frame=requestAnimationFrame(tick);else stop()}
    frame=requestAnimationFrame(tick);
  }
  for(const b of all('nav button')){
    const choose=()=>{key=b.value;ms=0;build();start()};
    b.onclick=choose;b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches)choose()};
  }
  all('.switch button').forEach((b,i)=>b.onclick=()=>{
    const left=q('article.active .crop').scrollLeft;
    variant=i;all('article').forEach((el,j)=>el.classList.toggle('active',i===j));
    q('article.active .crop').scrollLeft=left;
    all('.switch button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
  });
  for(const el of all('.bar select,.bar input'))el.onchange=build;
  range.oninput=()=>{stop();show(+range.value)};
  q('.reset').onclick=()=>{stop();show(0)};
  play.onclick=()=>frame?stop():start();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  function mode(){ms=reduced.matches?0:starReactionNotes[key][1];build()}
  reduced.addEventListener('change',mode);mode();
};
