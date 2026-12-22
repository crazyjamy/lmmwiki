// 같은 배치와 같은 원화를 유지한 채 매 프레임 갱신할 별만 바꾼다.
window.mountDensity=(root,scenes,reduced,create,smooth)=>{
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const one=s=>root.querySelector(s);
  const group=(name,items)=>'<div class="'+name+'">'+items.map(([k,v])=>'<button value="'+k+'">'+v+'</button>').join('')+'</div>';
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#eaf1ff;font:14px/1.55 system-ui,sans-serif}
    *{box-sizing:border-box}
    .layout{display:grid;grid-template-columns:minmax(276px,340px) minmax(230px,1fr);gap:18px}
    .sky{height:540px;display:grid;place-items:center;padding:8px 4px;overflow:hidden;border-radius:18px;
      background:radial-gradient(ellipse at 75% 90%,#383158,transparent 62%),radial-gradient(ellipse at 0 15%,#203863,transparent 58%),#10172d}
    .controls{display:grid;align-content:start;gap:12px}
    button,select{cursor:pointer;font:inherit;background:#242e3e;border:1px solid #445169;border-radius:11px;min-height:44px;color:inherit;padding:4px}
    button[aria-pressed=true]{background:#b7dbff;color:#102342;font-weight:650}
    button:focus-visible,select:focus-visible{outline:2px solid white;outline-offset:1px}
    .sky button{display:grid;place-items:center;position:relative;width:100%;height:100%;border:none;background:none;padding:0}
    .sky svg{position:absolute;overflow:visible;pointer-events:none;max-width:none}
    .sky .glint{display:none}
    .sky button[aria-pressed=true]{z-index:1}
    .sky button[aria-pressed=true]::after{content:'';width:57px;height:57px;border:1.5px dashed white;border-radius:50%;position:absolute;box-shadow:0 0 0 1px #10172d99,inset 0 0 0 1px #10172d99;pointer-events:none}
    .quiet .haze{display:none}
    .counts,.modes,.actions,.moods,.row{display:flex;gap:6px;align-items:center}
    button{flex:1}.moods button{font-size:13px;padding:3px 0}
    .moods{margin-bottom:12px}
    select{width:100%}
    .row{justify-content:space-between;flex-wrap:wrap}
    label{display:flex;align-items:center;gap:5px;min-height:44px}
    input{accent-color:#b7dbff;width:18px;height:18px}
    input[type=range]{width:100%;height:32px;margin:0}
    p{margin:0;color:#bbcce3;font-size:13px;word-break:keep-all}
    .readout{padding:12px;background:#192538;border-radius:13px}
    output,b{color:#b7dbff;font-variant-numeric:tabular-nums}
    :disabled{opacity:.55;cursor:default}
    @container(max-width:590px){
      .layout{display:flex;flex-direction:column;gap:10px}
      .sky{width:min(100%,340px);margin:auto}
      .controls{display:contents}.counts,.modes{order:-1}
    }
  </style>
  ${group('moods',Object.entries(scenes).map(([k,v])=>[k,v[0]]))}
  <div class="layout">
    <div class="sky" role="group" aria-label="비교할 별 선택"></div>
    <div class="controls">
      ${group('counts',[9,24,50].map(n=>[n,n+'마리']))}
      ${group('modes',[['focus','선택 중심'],['all','전체 동시']])}
      <div class="readout"><b></b><p></p></div>
      <div class="row"><label><input type="checkbox" class="glow" checked>자체 발광</label><label><input type="checkbox" class="symbol" checked>강조 눈</label></div>
      <select aria-label="은하계 SVG 크기">${['390×844','1280×800'].map((k,i)=>`<option value="${k}">${i?'PC':'모바일'} · ${solarSizes[k][4].room[0]}px</option>`).join('')}</select>
      <div class="row"><span class="phase"></span><output></output></div>
      <input type="range" aria-label="반응 시점" min="0" max="3000" step="1" value="0">
      <div class="actions"><button class="play">재생</button><button class="peak">대표 순간</button><button class="reset">기본</button></div>
      <p class="metric"></p>
      <p>점선은 선택 표시예요. 화면 배율 100%에서 얼굴을 비교하세요. 여섯 종류를 반복 배치한 위키 시안이에요.</p>
    </div>
  </div>`;
  const sky=one('.sky'),size=one('select'),range=one('[type=range]'),play=one('.play'),peak=one('.peak');
  const options={glow:one('.glow'),symbol:one('.symbol')};
  let count=24,key='love',mode='focus',selected=0,actors=[],active=[],time=0,frame=0;
  function mark(cls,value){
    for(const btn of root.querySelectorAll('.'+cls+' button'))btn.setAttribute('aria-pressed',btn.value===String(value));
  }
  function resize(){
    const w=solarSizes[size.value][4].room[0];
    for(const {svg} of actors)svg.style.width=svg.style.height=w+'px';
  }
  function build(){
    sky.replaceChildren();
    const cols=count===9?3:count===24?4:5;
    sky.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';
    sky.style.gridTemplateRows='repeat('+count/cols+',1fr)';
    actors=Array.from({length:count},(_,i)=>{
      const model=models[i%models.length],prefix='crowd-'+i+'-';
      const actor=create(model,key,prefix),btn=document.createElement('button');
      btn.value=i;btn.setAttribute('aria-label',model.name+' '+(i+1));
      actor.svg.setAttribute('viewBox','0 0 100 100');
      btn.append(actor.svg);sky.append(btn);
      window.connectStarReaction(actor,model.id,key,options,smooth,prefix+'pulse');
      btn.onclick=()=>{selected=i;configure();start(0)};
      return {...actor,btn,model,x:i%cols,y:Math.floor(i/cols)};
    });
    resize();configure();
  }
  function configure(){
    const focus=actors[selected];
    const distance=a=>(a.x-focus.x)**2+(a.y-focus.y)**2;
    const limit=mode==='all'?count:count===50?3:count===24?6:9;
    active=[...actors].sort((a,b)=>distance(a)-distance(b)).slice(0,limit);
    for(const a of actors){
      const quiet=!active.includes(a);
      a.btn.classList.toggle('quiet',quiet);
      if(quiet)a.render(0,reduced.matches);
    }
    mark('counts',count);mark('modes',mode);mark('moods',key);mark('sky',selected);
    one('b').textContent=focus.model.name+' · '+scenes[key][0]+' · '+limit+'/'+count+'마리';
    one('p').textContent=reduced.matches?'동작 줄이기 · 기본과 최종 표정만 표시해요.':limit===count?'모든 별이 각자의 속도로 반응해요.':'나머지 별은 기본 표정을 유지하고 바깥빛을 쉬어요.';
    one('.metric').textContent='';
    draw(time);
  }
  const phase=one('.phase'),out=one('output');
  function draw(t){
    time=Math.min(3000,t);
    for(const a of active)a.render(time,reduced.matches);
    range.value=Math.round(time);
    phase.textContent=!time?'기본 표정':reduced.matches?'최종 표정':time===3000?'마무리':scenes[key][0];
    out.textContent=(time/1000).toFixed(2)+' / 3.00초';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent=reduced.matches?'표정 보기':'재생';
  }
  function start(from){
    stop();one('.metric').textContent='';
    if(reduced.matches){draw(3000);return}
    draw(from);play.textContent='정지';
    let first,last;
    const gaps=[];
    function tick(now){
      if(first===undefined)first=now;
      if(last!==undefined)gaps.push(now-last);
      last=now;draw(from+now-first);
      if(time<3000){frame=requestAnimationFrame(tick);return}
      stop();
      if(!from&&gaps.length){
        gaps.sort((a,b)=>a-b);
        one('.metric').textContent='이번 재생 · 프레임 간격 p95 '+gaps[Math.ceil(gaps.length*.95)-1].toFixed(1)+'ms · 25ms 초과 '+gaps.filter(g=>g>25).length+'/'+gaps.length+'회';
      }
    }
    frame=requestAnimationFrame(tick);
  }
  for(const btn of root.querySelectorAll('.moods button')){
    function choose(){if(key!==btn.value){key=btn.value;build()}start(0)}
    btn.onpointerenter=e=>{if(e.pointerType==='mouse')choose()};
    btn.onclick=choose;
  }
  for(const btn of root.querySelectorAll('.counts button'))btn.onclick=()=>{
    stop();count=+btn.value;selected=Math.min(selected,count-1);build();
  };
  for(const btn of root.querySelectorAll('.modes button'))btn.onclick=()=>{stop();mode=btn.value;configure()};
  size.onchange=()=>{stop();resize();configure()};
  options.glow.onchange=options.symbol.onchange=()=>{stop();configure()};
  play.onclick=()=>frame?stop():start(time===3000?0:time);
  range.oninput=()=>{stop();draw(+range.value)};
  peak.onclick=()=>{stop();draw(starReactionNotes[key][1])};
  one('.reset').onclick=()=>{stop();draw(0);one('.metric').textContent=''};
  function motion(){stop();range.disabled=peak.disabled=reduced.matches;time=0;configure()}
  reduced.addEventListener('change',motion);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  build();motion();
};
