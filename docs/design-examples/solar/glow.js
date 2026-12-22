// Lv.5 솔라 한 호흡을 공유한다. 원화의 반사광과 무늬, 얼굴은 발광보다 위에 둔다.
window.mountSolarGlow=(root,reduced,smooth,create)=>{
  const {period,depth}=window.solarBreathing;
  const places={room:'은하계',dock:'교감 패널',catalog:'별 도감',detail:'별 상세'};
  const sizes=window.solarSizes['390×844'][4];
  const colors=['기존 원화','살구빛','진주빛','오로라빛'];
  let opal=true,soft=true;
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
    .art{display:grid;place-items:center;overflow:hidden;height:clamp(174px,26cqi,240px)}
    .art{background:
      radial-gradient(circle at 15% 19%,#fff9 0.6px,transparent 1px),
      radial-gradient(circle at 77% 11%,#cde8ff88 0.8px,transparent 1.2px),
      radial-gradient(circle at 85% 69%,#a9c6fc99 0.5px,transparent 1px),
      radial-gradient(ellipse at 50% 112%,#34325a,transparent 67%),linear-gradient(#10142b,#19233f)}
    header{flex-wrap:wrap}
    .eyeChoice{display:flex;gap:6px;margin-right:auto}
    .eyeChoice button{font-size:13px;padding:5px 9px}
    @container(max-width:490px){.eyeChoice{width:100%}.eyeChoice button{flex:1}}
    svg{display:block;width:min(78%,185px);overflow:visible}.glint{display:none}
    .zoom svg{width:100%;max-width:240px}
    figcaption{padding:10px 2px;text-align:center;font-size:13px}
    b{color:#ffdc92;margin-right:6px}article{padding:16px}
    .line{justify-content:space-between}output{font-variant-numeric:tabular-nums;color:#ffd994}
    input[type=range]{display:block;width:100%;height:32px;margin:0}
    .toggles{gap:4px 14px;flex-wrap:wrap;border-bottom:1px solid #384354;padding:3px 0 8px;margin-bottom:12px}
    .toggles label{min-height:38px}input[type=checkbox]{width:18px;height:18px;margin:0}
    small,.time{font-size:13px;color:#bccce2}.time output{color:inherit}
    footer{margin-top:8px}footer button:last-child{margin-left:auto}
    @container(max-width:650px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}
      .art{height:clamp(149px,49cqi,200px)}figcaption{font-size:12px;padding:6px 1px}
      header,footer{gap:5px}button,select{padding:5px 8px;font-size:13px}header button{min-width:42px}
      article{padding:11px}.toggles{gap:4px 12px;font-size:13px}small,.time{font-size:12px}}
  </style>
  <header><button class="gold" aria-pressed="false">금빛</button><button class="opal" aria-pressed="true">오팔빛</button>
    <select aria-label="솔라 표시 크기"><option value="large">확대 비교</option>
    ${Object.entries(places).map(([key,label])=>`<option value="${key}">${label} · ${+sizes[key][0].toFixed(2)}px</option>`).join('')}</select></header>
  <section><div class="grid">${colors.map((label,i)=>`<figure><div class="art"></div><figcaption><b>${'ABCD'[i]}</b><span>${label}</span></figcaption></figure>`).join('')}</div>
  <article>
    <div class="line"><label for="power">발광 강도</label><output for="power"></output></div>
    <input id="power" type="range" min="0" max="100" value="80">
    <div class="toggles"><div class="eyeChoice"><button class="old" aria-pressed="false">기존 눈</button><button class="soft" aria-pressed="true">둥근 눈</button></div><label><input type="checkbox" class="breath" checked>호흡 모션</label>
    <label><input type="checkbox" class="faceZoom">얼굴 확대</label><small></small></div>
    <div class="line time"><span></span><output for="clock"></output></div>
    <input id="clock" type="range" min="0" max="${period*1000}" step="10" value="0" aria-label="호흡 시점">
    <footer><button class="play">재생</button><button class="reset">처음으로</button><button class="slow" aria-pressed="false">0.5배속</button></footer>
  </article></section>`;
  const q=s=>root.querySelector(s),power=q('#power'),clock=q('#clock'),size=q('select');
  const play=q('.play'),slow=q('.slow'),breath=q('.breath'),zoom=q('.faceZoom');
  // 몸통 안에만 색을 겹친다. 중심과 가장자리의 빛은 서로 다른 시점에 차오른다.
  function opalLayer(surface,uid,path,i){
    const palettes=[
      null,
      ['#ffe795','#ffb0a7','#ffc2dd','#ffeba0','#ffe8bc','#fffbd8'],
      ['#f5b8ff','#a695ff','#ff92da','#64f5ff','#99ffdc','#fffef0'],
      ['#68baff','#9576f9','#78ffff','#47ffff','#ffce4d','#ff98c8']
    ];
    const [base,left,right,foot,warm,center]=palettes[i];
    const fields=[[21,48,46,left],[82,31,42,right],[31,86,35,foot],[73,76,40,warm],[50,51,i===3?34:39,center]];
    const grad=(n,color)=>`<radialGradient id="${uid}-field${n}"><stop stop-color="${color}"/><stop offset=".35" stop-color="${color}" stop-opacity=".86"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
    surface.insertAdjacentHTML('afterend',`<defs>
      <clipPath id="${uid}-cut"><path d="${path}"/></clipPath>
      <filter id="${uid}-edge" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.65"/></filter>
      ${fields.map((f,n)=>grad(n,f[3])).join('')}
      <linearGradient id="${uid}-shine" x1="22%" y1="12%" x2="70%" y2="90%">
        <stop stop-color="#fffffe"/><stop offset=".46" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="${i===3?'#bcffec':'#fff5fe'}"/>
      </linearGradient></defs>
      <g class="opalBody" clip-path="url(#${uid}-cut)">
        <rect width="100" height="100" fill="${base}"/>
        ${fields.map(([x,y,r],n)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${uid}-field${n})"/>`).join('')}
        <path d="${path}" fill="none" stroke="url(#${uid}-shine)" stroke-width="7" filter="url(#${uid}-edge)"/>
        <path d="${path}" transform="translate(3 3.7) scale(.94)" fill="none" stroke="url(#${uid}-shine)" opacity=".68" stroke-width="2" filter="url(#${uid}-edge)"/>
      </g>`);
    return surface.parentNode.querySelector('.opalBody');
  }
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
    const layer=i?opalLayer(surface,uid,path,i):null;
    const center=layer?.querySelector('circle:last-of-type'),rim=layer?.querySelector('path');
    const reflection=layer?.querySelector('path:last-child');
    const haloPath=halo?.querySelector('path');
    const eyes=svg.querySelectorAll('.eye');
    return {svg,draw(amount,light,lag){
      actor.draw([0,0,0,1+depth*amount,0,0,0,0,0,0,0]);
      if(soft)eyes.forEach((eye,n)=>{
        const x=n?59.6:40.4;
        eye.setAttribute('d',`M${x} 44.55a2.72 3.16 0 1 0 0 6.32a2.72 3.16 0 1 0 0 -6.32Z`);
        eye.setAttribute('fill','#312b48');
      });
      if(!i)return;
      layer.setAttribute('opacity',opal?light:0);
      if(opal){
        haloPath.setAttribute('fill',['','#ffc780','#d0b0ff','#83ddff'][i]);
        haloPath.setAttribute('stroke','none');
        halo.setAttribute('opacity',light*(.22+.14*lag));
        core?.setAttribute('opacity',0);
        pool?.setAttribute('opacity',0);
        center.setAttribute('r',(i===3?31:36)+amount*6);
        rim.setAttribute('opacity',.78+.22*lag);
        reflection.setAttribute('opacity',.5+.46*lag);
        return;
      }
      haloPath.setAttribute('fill','#ffbd45');
      haloPath.setAttribute('stroke','#ffd36b');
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
    const lag=breath.checked?window.starBreath(((t+period-.18)%period)/period,smooth):0;
    actors.forEach(a=>a.draw(amount,power.value/100,lag));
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
  function choice(names,change){
    for(const name of names)q('.'+name).onclick=()=>{
      for(const key of names)q('.'+key).setAttribute('aria-pressed',String(key===name));
      change(name);render();
    };
  }
  choice(['gold','opal'],name=>{
    opal=name==='opal';
    root.querySelectorAll('figcaption span').forEach((el,i)=>el.textContent=(opal?colors:variants)[i]);
  });
  choice(['old','soft'],name=>{soft=name==='soft'});
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  resize();mode();
};
