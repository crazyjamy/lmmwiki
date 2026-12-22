// Lv.5 솔라 한 호흡을 공유한다. 원화의 반사광과 무늬, 얼굴은 발광보다 위에 둔다.
window.mountSolarGlow=(root,reduced,smooth,create)=>{
  const {period,depth}=window.solarBreathing;
  const places={room:'은하계',dock:'교감 패널',catalog:'별 도감',detail:'별 상세'};
  const sizes=window.solarSizes['390×844'][4];
  const variants=['기존 원화','외부광','외부광 + 내부광','호흡광 + 주변광'];
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#eaf1fd;font-size:14px;line-height:1.5}
    *{box-sizing:border-box}
    button,select,input{font:inherit;cursor:pointer;touch-action:manipulation;accent-color:#ffdb8b}
    button,select{background:#232e40;color:inherit;border:1px solid #435167;border-radius:10px;min-height:44px;padding:6px 12px}
    button:hover{background:#354663}button[aria-pressed=true]{background:#c6ddff;color:#172c48}
    :focus-visible{outline:2px solid #a9d1ff;outline-offset:2px}
    :disabled{cursor:default;opacity:.52}
    header,footer,.line,.toggles,label{display:flex;align-items:center;gap:8px}
    header{margin-bottom:12px}header button{min-width:54px}select{margin-left:auto;min-width:0}
    section{border:1px solid #39465b;border-radius:18px;overflow:hidden;background:#1b2431}
    .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:#39465b}
    figure{margin:0;min-width:0;background:#141e31}
    .art{display:grid;place-items:center;overflow:hidden;height:clamp(174px,26cqi,240px);
      background:radial-gradient(ellipse at 50% 112%,#304366,transparent 62%),linear-gradient(#0b1023,#1a2843)}
    .day .art{background:radial-gradient(ellipse at 5% 0%,#ffe3b7a6,transparent 70%),linear-gradient(#7788b5,#3a4f76)}
    svg{display:block;width:min(78%,185px);overflow:visible}.glint{display:none}
    .zoom svg{width:100%;max-width:240px}
    figcaption{padding:10px 2px;text-align:center;font-size:13px}
    b{color:#ffdc92;margin-right:6px}article{padding:16px}
    .line{justify-content:space-between}output{font-variant-numeric:tabular-nums;color:#ffd994}
    input[type=range]{display:block;width:100%;height:32px;margin:0}
    .toggles{gap:16px;flex-wrap:wrap;border-bottom:1px solid #384354;padding:3px 0 8px;margin-bottom:12px}
    .toggles label{min-height:38px}input[type=checkbox]{width:18px;height:18px;margin:0}
    small,.time{font-size:13px;color:#bccce2}.time output{color:inherit}
    footer{margin-top:8px}footer button:last-child{margin-left:auto}
    @container(max-width:650px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .art{height:clamp(149px,49cqi,200px)}figcaption{font-size:12px;padding:6px 1px}
      header,footer{gap:5px}button,select{padding:5px 8px;font-size:13px}header button{min-width:42px}
      article{padding:11px}.toggles{gap:4px 12px;font-size:13px}small,.time{font-size:12px}}
  </style>
  <header><button class="day" aria-pressed="false">낮</button><button class="night" aria-pressed="true">밤</button>
    <select aria-label="솔라 표시 크기"><option value="large">확대 비교</option>
    ${Object.entries(places).map(([key,label])=>`<option value="${key}">${label} · ${+sizes[key][0].toFixed(2)}px</option>`).join('')}</select></header>
  <section><div class="grid">${variants.map((label,i)=>`<figure><div class="art"></div><figcaption><b>${'ABCD'[i]}</b>${label}</figcaption></figure>`).join('')}</div>
  <article>
    <div class="line"><label for="power">발광 강도</label><output for="power"></output></div>
    <input id="power" type="range" min="0" max="100" value="40">
    <div class="toggles"><label><input type="checkbox" class="breath" checked>호흡 모션</label>
    <label><input type="checkbox" class="faceZoom">얼굴 확대</label><small></small></div>
    <div class="line time"><span></span><output for="clock"></output></div>
    <input id="clock" type="range" min="0" max="${period*1000}" step="10" value="0" aria-label="호흡 시점">
    <footer><button class="play">재생</button><button class="reset">처음으로</button><button class="slow" aria-pressed="false">0.5배속</button></footer>
  </article></section>`;
  const q=s=>root.querySelector(s),power=q('#power'),clock=q('#clock'),size=q('select');
  const play=q('.play'),slow=q('.slow'),breath=q('.breath'),zoom=q('.faceZoom');
  const actors=Array.from(root.querySelectorAll('.art'),(box,i)=>{
    const uid='solar-light-'+i,actor=create(uid+'-'),svg=actor.svg;
    box.append(svg);
    const surface=svg.querySelector('.tint'),path=surface.getAttribute('d');
    const pose=svg.querySelector('.pose');
    if(i){
      pose.insertAdjacentHTML('afterbegin',`<defs>
        <filter id="${uid}-soft" x="-70%" y="-70%" width="240%" height="240%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="7"/></filter>
        <radialGradient id="${uid}-core" cy="55%" r="52%"><stop stop-color="#fffef0"/><stop offset=".58" stop-color="#fff3a1" stop-opacity=".86"/><stop offset="1" stop-color="#ffce53" stop-opacity="0"/></radialGradient>
        <radialGradient id="${uid}-pool"><stop stop-color="#fff6c5"/><stop offset=".4" stop-color="#ffcd64" stop-opacity=".66"/><stop offset="1" stop-color="#ffb648" stop-opacity="0"/></radialGradient>
        </defs><g class="halo"><path d="${path}" fill="#ffbd45" stroke="#ffd36b" stroke-width="5" filter="url(#${uid}-soft)"/></g>`);
      if(i>=2)surface.insertAdjacentHTML('afterend',`<path class="core" d="${path}" fill="url(#${uid}-core)"/>`);
      if(i===3)svg.querySelector('ellipse').insertAdjacentHTML('beforebegin',`<ellipse class="pool" cx="50" cy="94" rx="64" ry="14" fill="url(#${uid}-pool)"/>`);
    }
    const halo=svg.querySelector('.halo'),core=svg.querySelector('.core'),pool=svg.querySelector('.pool');
    return {svg,draw(amount,light){
      actor.draw([0,0,0,1+depth*amount,0,0,0,0,0,0,0]);
      // 100%에서도 들숨에 빛이 차오를 여백을 둔다.
      const gain=light*(i===3&&breath.checked?.76+.24*amount:1);
      halo?.setAttribute('opacity',gain*(1.4-.4*gain));
      core?.setAttribute('opacity',gain*(1.15-.23*gain));
      pool?.setAttribute('opacity',gain*(1.12-.28*gain));
    }};
  });
  let t=0,frame=0,last=0,speed=1;
  function render(){
    const amount=breath.checked?window.starBreath(t/period,smooth):0;
    actors.forEach(a=>a.draw(amount,power.value/100));
    q('output').textContent=power.value+'%';
    q('.time span').textContent=reduced.matches?'동작 줄이기 · 직접 탐색':!breath.checked?'호흡 꺼짐':t===0||t/period>=.94?'기본 자세':t/period<.38?'들숨':t/period<=.43?'잠깐 멈춤':'날숨';
    q('.time output').textContent=t.toFixed(2)+' / '+period.toFixed(2)+'초';
    clock.value=t*1000;clock.setAttribute('aria-valuetext',t.toFixed(2)+'초');
  }
  function resize(){
    const actual=sizes[size.value];
    q('.grid').classList.toggle('zoom',zoom.checked);
    size.disabled=zoom.checked;
    for(const {svg} of actors){
      svg.setAttribute('viewBox',zoom.checked?'28 32 44 44':'0 0 100 100');
      svg.style.width=!zoom.checked&&actual?actual[0]+'px':'';
    }
    q('small').textContent=zoom.checked?'눈·입과 바탕색 비교':actual?'390×844 기준 · 몸통 '+actual[2].toFixed(1)+'px':'';
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='재생'}
  function tick(now){
    t=(t+Math.max(0,now-last)*speed/1000)%period;last=now;
    render();frame=requestAnimationFrame(tick);
  }
  function mode(){
    stop();play.disabled=slow.disabled=reduced.matches||!breath.checked;
    clock.disabled=!breath.checked;render();
  }
  play.onclick=()=>{
    if(frame)return stop();
    last=performance.now();play.textContent='일시정지';frame=requestAnimationFrame(tick);
  };
  q('.reset').onclick=()=>{stop();t=0;render()};
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  clock.oninput=()=>{stop();t=clock.value/1000;render()};
  power.oninput=render;size.onchange=zoom.onchange=resize;
  breath.onchange=mode;
  for(const name of ['day','night'])q('header .'+name).onclick=()=>{
    q('.grid').classList.toggle('day',name==='day');
    for(const btn of root.querySelectorAll('header button'))btn.setAttribute('aria-pressed',String(btn.className===name));
  };
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  resize();mode();
};
