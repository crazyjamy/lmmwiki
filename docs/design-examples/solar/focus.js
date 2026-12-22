// 3-20 · 배경 한 장에만 고정 블러를 주고 선택과 복귀 때 불투명도만 바꾼다.
window.mountStarFocus=(root,scenes,reduced,create,smooth)=>{
  const {profiles,positions,path}=window.starLiftMotion;
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const base=new URL('.',Array.from(document.scripts).find(s=>s.src.endsWith('/focus.js')).src);
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#eef4ff;font:14px/1.5 system-ui,sans-serif}
    *{box-sizing:border-box}
    section{display:grid;grid-template-columns:390px 1fr;overflow:hidden;border:1px solid #33425a;border-radius:20px;background:#121c2c}
    .viewport{position:relative;width:100%;aspect-ratio:390/450;overflow:hidden;align-self:center}
    .sky{width:390px;height:450px;position:absolute;transform-origin:0 0;overflow:hidden;background:#10151e 0 -320px;isolation:isolate}
    .fog{position:absolute;inset:-8px;background:inherit;background-position:8px -312px;pointer-events:none;mask-image:linear-gradient(transparent 45px,#000 95px,#000 398px,transparent 407px)}
    .prizes{display:contents;background:inherit}
    .prize,.tools{position:absolute;inset:0;background:inherit;pointer-events:none}
    .tools{clip-path:inset(399px 239px 3px 10px round 16px)}
    .panel{position:absolute;left:12px;top:286px;height:113px;width:366px;border-radius:22px;background-position:-12px -606px;pointer-events:none}
    .identity{position:absolute;left:12px;top:11px;width:155px;height:54px;background:#20252b;padding:2px 5px}
    .identity b{font-size:17px}.identity span{margin-left:8px;font-size:11px;vertical-align:2px;background:#2d343e;padding:3px 6px;border-radius:6px}
    .identity small{display:block;color:#b4beca;font-size:12px;margin-top:3px}
    .portrait .identity{padding-left:44px}
    svg{position:absolute;display:block;overflow:visible;pointer-events:none}
    .glint{visibility:hidden}
    aside{padding:19px;display:grid;gap:13px;align-content:center;min-width:0}
    .row,nav{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
    button,select{color:inherit;background:#202e44;border:1px solid #435471;min-height:44px;font:inherit;padding:4px 8px;border-radius:11px;cursor:pointer;flex:1;white-space:nowrap}
    button[aria-pressed=true]{background:#c1dcff;color:#162338}
    .play{background:#ffde93;color:#362416;font-weight:700}
    label{display:flex;align-items:center;gap:7px;min-height:44px;margin-left:auto}
    input{accent-color:#ffd989;margin:0;cursor:pointer}
    input[type=checkbox]{width:18px;height:18px}
    .time{width:100%;height:32px}
    small{color:#b8c7df}
    output{font-variant-numeric:tabular-nums;color:#ffdf97;margin-left:auto}
    [hidden]{display:none}
    @container(max-width:728px){section{grid-template-columns:minmax(0,1fr);max-width:390px;margin:auto}aside{padding:12px;gap:8px}button,select{font-size:13px;padding:4px 6px}}
  </style>
  <section><div class="viewport"><div class="sky">
    <div class="fog"></div><div class="tools"></div><div class="prizes"></div>
    <div class="panel"><div class="identity"><b></b><span>Lv.5</span><small>별 · 보통</small></div></div>
  </div></div>
  <aside>
    <div class="row"><select aria-label="선택한 별">${models.map(m=>`<option>${m.name}</option>`).join('')}</select>
    <select class="count" aria-label="배치 수">${[9,24,50].map(n=>`<option value="${n}">${n}마리</option>`).join('')}</select></div>
    <div><div class="row"><b>배경 흐림</b><label><input type="checkbox" class="portraitCheck">패널 초상</label></div>
    <div class="row blur"><button value="0">끄기</button><button value="1.5" aria-pressed="true">약하게</button><button value="3">강하게</button></div></div>
    <div><div class="row"><b class="phase"></b><output></output></div>
    <input type="range" class="time" min="0" max="6000" aria-label="교감 시점">
    <nav>${['호기심','인사','교감','복귀'].map(s=>`<button>${s}</button>`).join('')}</nav></div>
    <div class="row"><button class="play">처음부터 재생</button><button class="reset">기본 위치</button></div>
    <small>공개 67 배경 · 주변 별과 게임 버튼은 정지 화면이에요.</small>
  </aside></section>`;
  const sky=q('.sky'),fog=q('.fog'),panel=q('.panel'),range=q('.time'),play=q('.play');
  const phases=all('nav button');
  let n,model,key,actors=[],frame=0,time=1450,blur=1.5;
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=time===0||time===6000?'처음부터 재생':'이어서 재생';
  }
  function artwork(mood){
    key=mood;
    actors.forEach(a=>a.svg.remove());
    actors=[positions[n]];
    if(q('.portraitCheck').checked)actors.push([17,18,34]);
    panel.classList.toggle('portrait',actors.length===2);
    actors=actors.map(([x,y,w],i)=>{
      const uid='focus-'+i+'-',small=w<=34;
      const actor=create(small?{...model,smallFace:true}:model,key,uid);
      const svg=actor.svg;
      svg.setAttribute('viewBox','0 0 100 100');
      svg.style.cssText=`left:${x}px;top:${i?y:y-320}px;width:${w}px;height:${w}px`;
      if(i)panel.append(svg);else q('.prizes').before(svg);
      const options={glow:{checked:true},symbol:{checked:true}};
      connectStarReaction(actor,model.id,key,options,smooth,uid+'finish');
      if(small)correctSmallStar(actor,model.id,uid,options,key,smooth);
      return actor;
    });
  }
  function draw(ms){
    time=Math.min(6000,Math.max(0,Math.round(ms)));
    const [up,down]=n===50?[520,420]:profiles[model.id];
    const mood=time<3000?'happy':'love';
    if(key!==mood)artwork(mood);
    const phase=time<350?0:time<3000?1:time<5200?2:3;
    const still=reduced.matches;
    const u=still?Number(phase===1||phase===2):smooth((time-350)/up)-smooth((time-5200)/down);
    const t=time===6000?0:time%3000;
    for(const actor of actors)actor.render(still?(u?3000:0):t,still);
    const field=actors[0].svg;
    // 밀집 장면의 초상을 뺀 경우에만 28.56px에서 34px로 넓힌다.
    field.style.transformOrigin=n===50?'50% 100%':'50% 50%';
    field.style.transform=n===50&&actors.length===1
      ? `scale(${1+u*(34/positions[n][2]-1)})` : path(n,u,model.id,true);
    const a=smooth((u-.66)/.34);
    panel.style.opacity=a;panel.style.transform=`translateY(${(1-a)*10}px)`;
    fog.style.opacity=blur?u:0;
    range.value=time;
    phases.forEach((b,i)=>b.setAttribute('aria-pressed',String(time>0&&time<6000&&phase===i)));
    q('.phase').textContent=time===0||time===6000?'기본 위치':phases[phase].textContent;
    q('output').textContent=(time/1000).toFixed(2)+' / 6초';
  }
  function scene(){
    n=+q('.count').value;model=models[q('select').selectedIndex];
    sky.style.backgroundImage='url("'+new URL('s318-'+n+'-0.png',base)+'")';
    panel.style.backgroundImage='url("'+new URL('s317-'+n+'-1.png',base)+'")';
    q('.identity b').textContent=model.name;
    // 보상은 원본 배경의 아이콘 영역만 별도 합성한다.
    const prizes=n===9?[[226,613],[281,665],[109,519],[140,330],[359,608],[265,547],[140,649],[78,657],[66,601]]:[[163,388],[227,388]];

    q('.prizes').replaceChildren(...prizes.map(([x,y])=>{
      const p=document.createElement('div');p.className='prize';
      p.style.clipPath=`circle(${n===9?12:16}px at ${x}px ${y-320}px)`;
      return p;
    }));
    key=null;draw(time);
  }
  function setBlur(value){
    blur=value;fog.style.filter=value?'blur('+value+'px) brightness(.84)':'none';
    all('.blur button').forEach(b=>b.setAttribute('aria-pressed',String(+b.value===blur)));
    fog.hidden=!value;draw(time);
  }
  all('.blur button').forEach(b=>b.onclick=()=>setBlur(+b.value));
  for(const el of all('select'))el.onchange=scene;
  q('.portraitCheck').onchange=()=>{key=null;draw(time)};
  function seek(t){draw(t);stop()}
  phases.forEach((b,i)=>b.onclick=()=>{
    const {delay,rate}=actors[0];
    seek([Math.min(340,delay+110/rate),Math.max(350+profiles[model.id][0],delay+640/rate),3000+delay+645/rate,5200+(n===50?420:profiles[model.id][1])*.5][i]);
  });
  range.oninput=()=>seek(+range.value);
  q('.reset').onclick=()=>seek(0);
  play.onclick=()=>{
    if(frame){stop();return}
    if(time===6000||play.textContent==='처음부터 재생')draw(0);
    const start=performance.now()-time;
    play.textContent='일시정지';
    function tick(now){
      draw(now-start);
      if(time<6000)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  function mode(){
    stop();range.disabled=play.hidden=reduced.matches;
    draw(time);play.textContent='처음부터 재생';
  }
  new ResizeObserver(()=>{sky.style.transform='scale('+q('.viewport').clientWidth/390+')'}).observe(q('.viewport'));
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  scene();setBlur(blur);mode();
};
