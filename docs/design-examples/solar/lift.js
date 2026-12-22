window.starLiftMotion=(()=>{
  // 열기·닫기 시간(ms)과 진행률별 가로 이동, 세로 이동, 기울기, 세로 비율 변화.
  const profiles={
    crumb:[440,360,'가볍게 몸을 누른 뒤 위로 튀어 올라요.',(u,w)=>[0,4*w*(1-3*u),-5*w,-.1*w*Math.cos(2*Math.PI*u)]],
    soot:[720,520,'몸을 작게 웅크렸다가 조심스레 펴요.',(u,w)=>[0,4*w,3*w,-.14*w]],
    pink:[610,470,'고개를 살짝 기울이고 빼꼼 올라와요.',(u,w)=>[-2*w,2*w,10*w,-.04*w]],
    mint:[400,340,'옆으로 기울며 재빠르게 뛰어올라요.',(u,w)=>[-4*w,-4*w,-13*w,.06*w]],
    night:[800,580,'물결을 따라 좌우로 천천히 기울어요.',(u,w)=>[-5*w*Math.sin(2*Math.PI*u),0,9*Math.sin(2*Math.PI*u),0]],
    dew:[560,440,'물방울처럼 길어졌다가 한 번 더 튕겨요.',(u,w)=>[0,6*w*Math.sin(4*Math.PI*u),-4*w,.11*w*Math.sin(3*Math.PI*u)]]
  };
  const positions={9:[193.43,617.64,65.52],24:[13.81,570.61,42.58],50:[20.81,577.09,28.56]};
  function path(n,u,id,individual){
    // 9마리는 머리 위 골드를 돌아서 올라가고 24마리는 패널 끝에서만 살짝 띄운다.
    const dx=n===9?-41*(1-(1-u)**4.5):0;
    const dy=n===9?-96*u:n===24?-16*u:0;
    const scale=n===9?1-.09*u-.18*Math.sin(Math.PI*u):1;
    let transform=`translate(${dx}px,${dy}px) scale(${scale})`;
    if(individual&&n!==50&&u>0&&u<1){
      const profile=profiles[id];
      const [x,y,angle,stretch]=profile[3](u,Math.sin(Math.PI*u));
      const gain=n===9?1:.32;
      transform+=` translate(${gain*x}px,${gain*y}px) rotate(${gain*angle}deg) scale(${1-gain*stretch*.55},${1+gain*stretch})`;
    }
    return transform;
  }
  return {profiles,positions,path};
})();
// 3-18 · 시안 좌표만 바꾼다. 표정의 시계와 패널의 진행률은 독립적이다.
window.mountStarLift=(root,scenes,reduced,create,smooth)=>{
  const tempo=root.host.localName==='star-tempo';
  const {profiles,positions,path}=window.starLiftMotion;
  const base=new URL('.',Array.from(document.scripts).find(s=>s.src.endsWith('/lift.js')).src);
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  root.innerHTML=`<style>
  :host{display:block;container-type:inline-size;color:#ecf3ff;font:14px/1.55 system-ui,sans-serif}
  *{box-sizing:border-box}
  section{background:#111b2c;border:1px solid #36425c;border-radius:20px;display:grid;grid-template-columns:390px 1fr;overflow:hidden}
  .crop{overflow:auto;min-width:0;scrollbar-width:thin}
  .sky{position:relative;width:390px;height:440px;overflow:hidden;background:#10151e 0 -330px}
  .panel{position:absolute;left:12px;top:276.02px;width:366px;height:113px;border-radius:22px;background-position:-12px -606px;pointer-events:none}
  .name{position:absolute;left:56px;top:14px;font:bold 14px/21px system-ui;color:#f7fbff}
  .coin{position:absolute;inset:0;background:inherit;clip-path:circle(13px at 226.19px 282.91px);pointer-events:none}
  svg{position:absolute;display:block;overflow:visible;pointer-events:none}
  .glint{visibility:hidden}
  aside{padding:18px;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:12px}
  .row,nav{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
  button,select{flex:1;min-height:44px;cursor:pointer;font:inherit;color:inherit;background:#202e44;border:1px solid #455777;border-radius:11px;padding:4px 6px;white-space:nowrap}
  button[aria-pressed=true]{background:#c9dbff;color:#112446}
  .toggle{background:#ffde93;color:#352715;font-weight:bold;flex:none;width:100%}
  input{width:100%;height:28px;margin:0;accent-color:#ffdf96}
  output{margin-left:auto;color:#ffdf96;font-variant-numeric:tabular-nums}
  p{margin:0;color:#becde4;word-break:keep-all;min-height:3.1em}
  small{color:#a3b6d3}
  @container(max-width:710px){section{grid-template-columns:minmax(0,1fr);max-width:390px;margin:auto}aside{padding:12px;gap:8px}nav button{font-size:13px;padding:3px}.crop{background:#10151e}}
  </style>
  <section><div class="crop"><div class="sky"><div class="coin"></div><div class="panel"><span class="name"></span></div></div></div>
  <aside><div class="row"><select aria-label="선택한 별">${models.map(m=>`<option>${m.name}</option>`).join('')}</select>
  <select class="count" aria-label="배치 수">${[9,24,50].map(n=>`<option value="${n}">${n}마리</option>`).join('')}</select></div>
  ${tempo? `<div class="row"><button class="common" aria-pressed="false">공통 B안</button><button class="personal" aria-pressed="true">성격별</button><button class="slow" aria-pressed="false">0.5배속</button></div><small class="timing"></small>` : '<div class="row"><button class="fixed" aria-pressed="false">기존 위치</button><button class="move" aria-pressed="true">B · 떠오르기</button></div>'}
  <button class="toggle"></button>
  <div><div class="row"><b>패널 열림</b><output></output></div><input type="range" min="0" max="1000" aria-label="패널 열림 정도"></div>
  <nav>${Object.entries(scenes).map(([k,v])=>`<button value="${k}">${v[0]}</button>`).join('')}</nav>
  <p></p><small>공개 67 화면을 이용한 시안 · 주변 별과 보상 버튼은 정지 상태예요.</small></aside></section>`;
  const sky=q('.sky'),panel=q('.panel'),range=q('input'),toggle=q('.toggle'),coin=q('.coin');
  let n=9,key='happy',lift=true,progress=1,target=1,frame=0,emotion=0,actors=[];
  let individual=tempo,slow=false;
  function describe(){
    if(!tempo)return;
    const [up,down,description]=profiles[models[q('select').selectedIndex].id];
    const active=individual&&n!==50;
    const open=active?up:520,close=active?down:420;
    range.dataset.open=open;range.dataset.close=close;
    q('.timing').textContent=(n===50?'제자리 · ':'')+'열기 '+open+'ms · 닫기 '+close+'ms'+(slow?' · 절반 속도':'');
    q('p').textContent=n===50?'이미 패널 위에 있어 두 안 모두 제자리예요.':active?description+(n===24?' 짧은 거리에서는 움직임을 줄여요.':''):'모든 별이 같은 속도와 경로로 떠올라요.';
    q('.slow').disabled=reduced.matches;
  }
  function pose(t){
    progress=t;
    const u=lift?t:0;
    const transform=path(n,u,models[q('select').selectedIndex].id,individual);
    actors[0].svg.style.transform=transform;
    const a=smooth((t-.66)/.34);
    panel.style.opacity=a;
    panel.style.transform=`translateY(${(1-a)*10}px)`;
    range.value=Math.round(t*1000);
    q('output').textContent=Math.round(t*100)+'%';
    toggle.textContent=target?'교감 패널 닫기':'교감 패널 열기';
    toggle.setAttribute('aria-expanded',String(!!target));
  }
  function travel(to){
    cancelAnimationFrame(frame);target=to;
    if(reduced.matches||to===progress){pose(to);return}
    const full=tempo?Number(to?range.dataset.open:range.dataset.close):(to?520:420);
    const from=progress,start=performance.now(),duration=full*(slow?2:1)*Math.sqrt(Math.abs(to-from));
    function tick(now){
      const t=Math.max(0,Math.min(1,(now-start)/duration));
      pose(from+(to-from)*smooth(t));
      frame=t<1?requestAnimationFrame(tick):0;
    }
    tick(start);
  }
  function draw(ms){for(const a of actors)a.render(ms,reduced.matches)}
  function build(){
    cancelAnimationFrame(emotion);
    actors.forEach(a=>a.svg.remove());
    const model=models[q('select').selectedIndex];
    n=+q('.count').value;
    sky.style.backgroundImage='url("'+new URL('s318-'+n+'-0.png',base)+'")';
    panel.style.backgroundImage='url("'+new URL('s317-'+n+'-1.png',base)+'")';
    coin.hidden=n!==9;
    q('.name').textContent=model.name;
    q('.name').style.fontSize=model.name.length>2?'11px':'14px';
    actors=[positions[n],[17,18.29,34]].map(([x,y,w],i)=>{
      const uid=(tempo?'tempo-':'lift-')+i+'-',small=w<=34;
      const a=create(small?{...model,smallFace:true}:model,key,uid);
      a.svg.setAttribute('viewBox','0 0 100 100');
      a.svg.style.cssText=`left:${x}px;top:${i?y:y-330}px;width:${w}px;height:${w}px`;
      if(i)panel.append(a.svg);else coin.before(a.svg);
      const options={glow:{checked:true},symbol:{checked:true}};
      connectStarReaction(a,model.id,key,options,smooth,uid+'finish');
      if(small)correctSmallStar(a,model.id,uid,options,key,smooth);
      return a;
    });
    q('p').textContent={9:'골드를 왼쪽으로 돌아 패널 위에 머물러요. 닫으면 같은 길로 돌아와요.',24:'아랫부분만 가려져서 위로 16px 떠올라요.',50:'패널이 별을 가리지 않아 제자리에 머물러요.'}[n];
    describe();draw(0);pose(progress);
  }
  function mode(){
    cancelAnimationFrame(frame);range.disabled=reduced.matches;progress=target;
    build();
  }
  function focusScene(){q('.crop').scrollLeft=n===9?Math.min(20,Math.max(0,265-q('.crop').clientWidth)):0}
  function replay(){
    if(!tempo)return;
    if(!reduced.matches)pose(0);
    travel(1);
  }
  if(tempo){
    for(const btn of all('.common,.personal'))btn.onclick=()=>{
      individual=btn===q('.personal');
      for(const b of all('.common,.personal'))b.setAttribute('aria-pressed',String(btn===b));
      describe();replay();
    };
    q('.slow').onclick=()=>{
      slow=!slow;q('.slow').setAttribute('aria-pressed',String(slow));describe();replay();
    };
  }
  for(const el of all('select'))el.onchange=()=>{mode();focusScene();if(tempo&&el===q('select'))replay()};
  for(const btn of all('nav button')){
    const play=()=>{
      key=btn.value;build();
      if(reduced.matches){draw(3000);return}
      const start=performance.now(),rate=slow?.5:1;
      function tick(now){
        const t=Math.max(0,Math.min(3000,(now-start)*rate));draw(t);
        if(t<3000)emotion=requestAnimationFrame(tick);
      }
      emotion=requestAnimationFrame(tick);
    };
    btn.onclick=play;btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches)play()};
  }
  for(const btn of all('.fixed,.move'))btn.onclick=()=>{
    lift=btn===q('.move');
    for(const b of all('.fixed,.move'))b.setAttribute('aria-pressed',String(btn===b));
    pose(progress);
  };
  toggle.onclick=()=>travel(1-target);
  range.oninput=()=>{cancelAnimationFrame(frame);target=+range.value>=500?1:0;pose(+range.value/1000)};
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)mode()});
  mode();focusScene();
};
