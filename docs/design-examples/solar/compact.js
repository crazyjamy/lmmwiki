window.correctSmallStar=(actor,id,uid,options,key,smooth)=>{
    const {svg,render,localTime}=actor,find=s=>svg.querySelector(s);
    const dark=id==='night'||id==='soot',moon=id==='night',pink=id==='pink';
    const face=find('.face'),pose=find('.pose'),mouth=find('.mouth'),pattern=find('.star-pattern');
    const ink=starLightProfiles[id].ink;
    const eyes=svg.querySelectorAll('.eye'),brows=svg.querySelectorAll('.brow');
    const symbols=svg.querySelectorAll('.accentEyes path');
    const details=find('.extra'),shine=find('.specular'),haze=find('.haze');
    const size=moon?1.26:id==='mint'?1.16:1.2;
    const cover=document.createElementNS(svg.namespaceURI,'ellipse');
    // 얼굴 근처의 반사와 무늬만 눌러 밝은 눈 주위의 명도 차를 남긴다.
    svg.querySelector('defs').insertAdjacentHTML('beforeend',`<radialGradient id="${uid}soft">
      <stop offset="0" stop-color="${dark?'#191540':'#fff5ef'}"/>
      <stop offset=".49" stop-color="${dark?'#241845':'#fff7f5'}" stop-opacity=".84"/>
      <stop offset="1" stop-color="${dark?'#25194a':'#fffaff'}" stop-opacity="0"/></radialGradient>`);
    for(const [k,v] of Object.entries({cx:moon?40:50,cy:moon?60:51,rx:moon?22:29,ry:moon?17:21,fill:'url(#'+uid+'soft)','clip-path':find('.surface').getAttribute('clip-path')}))cover.setAttribute(k,v);
    face.before(cover);
    for(const path of symbols){
      if(path.getAttribute('fill')==='none')path.setAttribute('stroke-width',3.15);
    }
    actor.render=(ms,still)=>{
      render(ms,still);
      const on=options.glow.checked;
      const t=still?(ms?3000:0):localTime(ms);
      const sink=key==='sad'?smooth((t-250)/680):0;
      const sadness=pink?sink:0;
      const zoom=`translate(50 ${51+1.9*sadness}) scale(${size}) translate(-50 -51)`;
      face.setAttribute('transform',face.getAttribute('transform')+' '+zoom);
      if(sadness&&!still)pose.setAttribute('transform',`translate(0 ${3*sadness}) rotate(${-6*sadness} 50 68) `+pose.getAttribute('transform'));
      pattern.setAttribute('opacity',dark?.48:.64);
      details.style.opacity=dark?.58:.78;
      shine.style.opacity=dark?.48:.68;
      cover.setAttribute('opacity',dark&&on?(moon?.87:.73):dark?0:.21);
      if(on)haze.setAttribute('opacity',.76*Number(haze.getAttribute('opacity')));
      const color=dark&&!on?'#292040':ink;
      for(const eye of eyes){
        eye.setAttribute('stroke',color);
        eye.setAttribute('stroke-width',Math.max(moon?1.35:1,Number(eye.getAttribute('stroke-width'))+.78));
      }
      for(const brow of brows){
        brow.setAttribute('stroke-width',moon?2.7:2.35);
        brow.setAttribute('transform',`translate(0 ${-1.6*sink})`);
      }
      mouth.setAttribute('stroke-width',Math.max(1.6,Number(mouth.getAttribute('stroke-width'))+(moon?1.07:.78)));
    };
  };
// 교감 패널용 보정안. 3-8 배우와 재생 시계는 양쪽에서 공유하고 오른쪽에만 보정을 더한다.
window.mountCompact=(root,scenes,reduced,create,smooth)=>{
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;font:14px/1.5 system-ui,sans-serif;color:#eaf1ff}
    *{box-sizing:border-box}
    .moods,.row,.opts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
    button,select{background:#232e40;border:1px solid #435370;border-radius:11px;color:inherit;min-height:44px;font:inherit;padding:5px 10px;cursor:pointer}
    .moods button{flex:1;padding:5px 0}
    button[aria-pressed=true]{background:#b9dcff;color:#13223c}
    :focus-visible{outline:2px solid #c3e7ff;outline-offset:2px}
    .opts{justify-content:space-between;margin:9px 0}
    label{display:flex;align-items:center;gap:5px;min-height:44px}
    input{accent-color:#b6dafa;cursor:pointer;margin:0}
    input[type=checkbox]{width:18px;height:18px}
    .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;--size:34px}
    article{background:radial-gradient(ellipse at bottom,#232647,#101a2e 77%);border:1px solid #35435d;border-radius:15px;padding:10px 0 9px;text-align:center}
    .pair{display:flex;justify-content:space-evenly;align-items:center;margin:10px 0 2px}
    .pair div{display:grid;place-items:center;width:48%;min-width:0;gap:8px}
    svg{width:var(--size);height:var(--size);display:block;overflow:visible}
    .glint,.neutral .tint{visibility:hidden}
    small{color:#b4c4df;font-size:12px}
    .pair div+div small{color:#95dcff;font-weight:650}
    article>small{margin-left:7px;font-variant-numeric:tabular-nums}
    .panel{background:#182235;border-radius:14px;padding:12px;margin-top:9px}
    .row{justify-content:space-between}
    output{color:#b9dcff;font-variant-numeric:tabular-nums}
    .time{width:100%;height:36px}
    .buttons{display:flex;gap:6px;flex-wrap:wrap}
    .buttons button{flex:auto}
    p{margin:8px 0 0;font-size:13px;color:#c7d6ea;word-break:keep-all}
    :disabled{opacity:.55;cursor:default}
    .grid.big{--size:102px;grid-template-columns:repeat(2,minmax(0,1fr))}
    @container(max-width:570px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
      .grid.big{grid-template-columns:minmax(0,1fr)}button,label,select,.row{font-size:13px}
      .opts select{width:100%}.buttons button{padding:4px 7px}.panel{padding:10px}article>small{font-size:11px}}
  </style>
  <div class="moods">${Object.entries(scenes).map(([k,v])=>`<button value="${k}">${v[0]}</button>`).join('')}</div>
  <div class="opts"><select aria-label="표시 배율"><option>34px · 실제 크기</option><option>102px · 3배 확대</option></select>
  <label><input type="checkbox" class="color" checked>감정색</label><label><input type="checkbox" class="glow" checked>자체 발광</label>
  <label><input type="checkbox" class="symbol" checked>강조 눈</label></div>
  <div class="grid"></div>
  <div class="panel"><div class="row"><b></b><output></output></div>
  <input class="time" type="range" min="0" max="3000" value="0" aria-label="공통 재생 시점">
  <div class="buttons"><button class="reset">기본</button><button class="play">재생</button><button class="peak">같은 순간</button><button class="local">개별 대표 순간</button></div>
  <p>화면 배율 100%에서 비교하세요. 세 배 확대는 같은 보정안을 크게 보여 줍니다.</p></div>`;
  const grid=q('.grid'),range=q('.time'),play=q('.play'),out=q('output'),title=q('b');
  const options={glow:q('.glow'),symbol:q('.symbol')};
  const peaks={happy:610,angry:695,sad:1160,surprise:410,love:645};
  let rows=[],key='sad',time=0,individual=false,frame=0;
  function build(){
    grid.replaceChildren();
    rows=models.map(model=>{
      const card=document.createElement('article');
      card.innerHTML=`<b>${model.name}</b><small></small><div class="pair"><div><small>기존</small></div><div><small>보정</small></div></div>`;
      grid.append(card);
      const actors=Array.from(card.querySelectorAll('.pair div'),(slot,i)=>{
        const uid='compact-'+model.id+'-'+i+'-',actor=create(i?{...model,smallFace:true}:model,key,uid);
        actor.svg.setAttribute('viewBox','0 0 100 100');slot.prepend(actor.svg);
        connectStarReaction(actor,model.id,key,options,smooth,uid+'finish');
        if(i)correctSmallStar(actor,model.id,uid,options,key,smooth);
        return actor;
      });
      // 고유 시계의 같은 감정 지점을 실제 재생 시간으로 역산한다.
      let lo=0,hi=3000;
      for(let j=0;j<14;j++){
        const mid=(lo+hi)/2;
        if(actors[0].localTime(mid)<peaks[key])lo=mid;else hi=mid;
      }
      return {actors,stamp:card.querySelector('small'),peak:Math.round(hi)};
    });
    all('.moods button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.value===key)));
  }
  function show(ms,local=false){
    time=Math.min(3000,ms);individual=local;
    for(const row of rows){
      const t=local?row.peak:time;
      row.stamp.textContent=local?(t/1000).toFixed(2)+'초':'';
      for(const a of row.actors)a.render(t,reduced.matches&&!local);
    }
    range.value=time;
    title.textContent=!time&&!local?'기본 표정':scenes[key][0]+(local?' · 개별 대표 순간':' · 같은 순간');
    out.textContent=local?'개별 시점':(time/1000).toFixed(2)+'초';
    range.disabled=reduced.matches;
    range.style.visibility=local?'hidden':'visible';
    q('.local').setAttribute('aria-pressed',String(local));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=reduced.matches?'표정 보기':'재생'}
  function start(){
    stop();
    if(reduced.matches){show(3000);return}
    if(individual||time===3000)show(0);
    let last;play.textContent='정지';
    function tick(now){
      show(time+(last===undefined?0:now-last));last=now;
      if(time<3000)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  function choose(k){
    stop();if(key!==k){key=k;build()}
    show(0);start();
  }
  for(const btn of all('.moods button')){
    btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches)choose(btn.value)};
    btn.onclick=()=>choose(btn.value);
  }
  q('select').onchange=e=>grid.classList.toggle('big',e.target.selectedIndex===1);
  q('.color').onchange=e=>grid.classList.toggle('neutral',!e.target.checked);
  options.glow.onchange=options.symbol.onchange=()=>show(time,individual);
  range.oninput=()=>{stop();show(+range.value)};
  q('.reset').onclick=()=>{stop();show(0)};
  q('.peak').onclick=()=>{stop();show(starReactionNotes[key][1])};
  q('.local').onclick=()=>{stop();show(0,true)};
  play.onclick=()=>frame?stop():start();
  function mode(){stop();q('.peak').disabled=reduced.matches;show(reduced.matches?0:starReactionNotes[key][1])}
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  build();mode();
};
