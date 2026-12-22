// 이미 친구인 두 별의 한 차례 인사를 비교한다. 관계 판정과 저장은 하지 않는다.
window.mountEncounter=(root,models,reduced,smooth,create)=>{
  const traits={
    crumb:['두리번거리다 두 번 꾹',.22,1.12,8],
    mint:['가볍게 뛰며 윙크',.08,.91,9],
    soot:['느긋하게 몸을 눌러 인사',.48,1.44,6],
    pink:['시선을 피했다 빼꼼',.36,1.31,4],
    dew:['끝을 기울였다 통통',.18,1.05,7],
    night:['한쪽 눈을 뜨고 꾸벅',.58,1.62,3]
  };
  const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
  const options=models.map(m=>`<option value="${m.id}">${m.name}</option>`).join('');
  const phases=[['발견',950],['다가가기',2200],['첫인사',0],['답인사',0],['제자리',7400]];
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#edf3ff;font:14px/1.5 system-ui,sans-serif}
    *{box-sizing:border-box}
    button,select{min-height:44px;min-width:0;cursor:pointer;font:inherit;background:#222d40;border:1px solid #465776;color:inherit;border-radius:11px;padding:5px 11px}
    button[aria-pressed=true],.play{background:#b6dcff;color:#172339}
    button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid #bce6ff;outline-offset:2px}
    :disabled{opacity:.56;cursor:default}
    .pick,.phases,.actions,.status{display:flex;gap:7px;align-items:center}
    .pick label{flex:1;min-width:0;color:#bad0f1;font-size:13px}
    select{display:block;width:100%;margin-top:5px;color:#eff6ff;font-size:15px}
    small{display:block;font-size:13px;margin:6px 0 0;word-break:keep-all}
    .sky{height:clamp(180px,39cqi,306px);position:relative;isolation:isolate;overflow:hidden;border-radius:18px;margin:12px 0;
      background:radial-gradient(ellipse at 8% 0%,#534067,transparent 52%),radial-gradient(ellipse at 87% 110%,#284778,transparent 65%),#0a112b}
    .stars,.between{position:absolute;inset:0;pointer-events:none}
    .between{background:radial-gradient(ellipse 24% 37% at 50% 52%,var(--blend),transparent)}
    .star{position:absolute;top:51%;width:33%;padding:0;border:0;background:none;transform:translate(-50%,-50%);border-radius:50%}
    svg{display:block;width:100%;overflow:visible;pointer-events:none}.glint{display:none}
    .star:focus-visible{outline-offset:-4px}
    .panel{background:#172236;border:1px solid #354665;border-radius:16px;padding:14px}
    .status{justify-content:space-between;gap:5px}
    b,output{color:#b4d9ff}output{font-variant-numeric:tabular-nums;white-space:nowrap}
    .phases button{flex:1;padding:4px 1px;font-size:13px}
    input{accent-color:#aedaff;cursor:pointer}
    .time{display:block;height:34px;width:100%;margin:4px 0}
    .actions{margin-top:12px;flex-wrap:wrap}
    .actions label{display:flex;align-items:center;gap:4px;margin-left:auto;min-height:44px}
    .mix{width:17px;height:17px}
    p{margin:6px 0;color:#c9d9ef;font-size:13px;word-break:keep-all}
    @container(max-width:450px){
      .panel{padding:9px}.phases,.actions{gap:4px}.phases button{font-size:11px}
      .actions button{font-size:12px;padding:4px 7px}.actions label,small{font-size:12px}
      .pick{align-items:flex-start}.swap{margin-top:24px}.status{font-size:13px}
    }
  </style>
  <div class="pick"><label>먼저 인사할 별<select>${options}</select><small></small></label>
    <button class="swap" aria-label="두 별의 역할 바꾸기" title="역할 바꾸기">⇄</button>
    <label>답할 별<select>${options}</select><small></small></label></div>
  <div class="sky"><div class="stars"></div><div class="between"></div></div>
  <div class="panel"><div class="status"><b></b><output></output></div>
  <p></p>
  <input class="time" type="range" min="0" max="8000" step="1" value="0" aria-label="인사 재생 시점">
  <div class="phases">${phases.map(([name,t])=>`<button value="${t}">${name}</button>`).join('')}</div>
  <div class="actions"><button class="play">인사 재생</button><button class="reset">기본</button>
    <button class="slow" aria-pressed="false">0.5배속</button><label><input type="checkbox" class="mix" checked>이웃빛</label></div></div>`;
  const sky=q('.sky'),between=q('.between'),selects=all('select'),steps=all('.phases button');
  const range=q('.time'),play=q('.play'),slow=q('.slow'),mix=q('.mix'),title=q('b'),note=q('p'),clock=q('output');
  selects[1].value='pink';
  q('.stars').style.background=Array.from({length:86},(_,i)=>
    `radial-gradient(circle at ${(i*73.87)%100}% ${(i*i*12.43+13)%100}%,#fff${i%4?'7':'d'},transparent ${i%7?1:2}px)`).join(',');
  let actors=[],time=0,frame=0,timer=0,hand=-1,speed=1;
  const set=(el,attrs)=>{for(const k in attrs)el.setAttribute(k,attrs[k])};
  const pulse=(t,a,b,c,d)=>smooth((t-a)/(b-a))-smooth((t-c)/(d-c));
  function mount(model,i){
    const {id,name}=model,prefix='meet-'+i+'-',actor=create(prefix,model),svg=actor.svg;
    const button=document.createElement('button');
    button.className='star';button.setAttribute('aria-label',name+' 쓰다듬기');
    button.onclick=()=>touch(i);
    svg.setAttribute('viewBox','-10 -11 120 122');button.append(svg);sky.append(button);
    const paint=makeMaterial(actor,id,smooth,set,prefix+'finish');
    const other=starLightProfiles[selects[1-i].value].edge;
    svg.querySelector('defs').insertAdjacentHTML('beforeend',`<radialGradient id="${prefix}near" cx="${i?9:91}%" cy="55%" r="36%">
      <stop stop-color="${other}"/><stop offset="1" stop-color="${other}" stop-opacity="0"/></radialGradient>`);
    svg.querySelector('.surface').insertAdjacentHTML('beforeend',`<rect class="near" width="100" height="100" fill="url(#${prefix}near)"/>`);
    const near=svg.querySelector('.near'),cheeks=svg.querySelector('.cheeks'),halo=svg.querySelector('.haze');
    const [label,delay,duration,lift]=traits[id],p=starIdleProfiles[id],dir=i?-1:1;
    selects[i].nextElementSibling.textContent=label;
    function draw(t,close,contact,pet){
      const gaze=pulse(t,(i?.66:.18)+delay,(i?1.36:.82)+delay,6.1,7.8);
      const u=(t-(i?4.37:2.85)-delay*.55)/duration;
      const greet=pulse(u,0,.36,.58,1),rebound=pulse(u,.66,.82,.87,1.13);
      const shy=id==='pink'?pulse(u,-.64,-.35,-.22,.1):0;
      const look=(gaze-1.48*shy)*dir;
      const breath=reduced.matches||hand>=0?0:starBreath(((t+p.offset)%p.period)/p.period,smooth)*pulse(t,0,.65,7.25,8);
      let scale=1+p.depth*breath,angle=2*look,y=-2*breath,tip=0;
      let lids=[greet,greet];
      if(id==='crumb'){
        const press=pulse(u,0,.2,.24,.46)+.76*pulse(u,.45,.66,.71,.98);
        scale-=.10*press;angle+=dir*5*(greet-2*rebound);
      }else if(id==='mint'){
        lids=[.1*greet,1-pulse(u,-.48,-.16,-.09,.21)];
        angle-=dir*11*greet;y-=lift*greet;scale+=.044*greet;
      }else if(id==='soot'){
        scale-=.116*greet;angle+=dir*8*greet;lids=[greet,.12*greet];
      }else if(id==='pink'){
        y+=3*shy-lift*greet;angle-=dir*(6*shy+4*greet);scale-=.058*shy;
      }else if(id==='dew'){
        tip=dir*5*greet;angle+=dir*6*greet;y-=lift*(greet+.44*rebound);scale+=.05*greet-.046*rebound;
      }else{
        lids=[1-.88*gaze*(1-greet),1];angle+=dir*9*greet;scale-=.06*greet;y+=lift*greet;
      }
      if(hand>=0){
        lids=lids.map(v=>v+(1-v)*pet);
        angle+=dir*5*pet;scale-=.083*pet;y-=3*pet;
      }
      button.style.left=(50-dir*(31-14.2*close))+'%';
      paint(look*.45,-.17*greet,t,1,.72,true,2,{x:0,y,angle,scale,lids,look:[look*1.7,-greet],tip,breath,open:Math.max(greet*.95,pet)});
      near.setAttribute('opacity',mix.checked?.61*contact:0);
      cheeks.setAttribute('opacity',Math.min(1,.84*pet+(id==='pink'?.88:.36)*greet));
      halo.setAttribute('opacity',.19+.07*breath+.19*greet+.32*pet);
    }
    return {id,name,button,draw,delay,peak:Math.round(1000*((i?4.37:2.85)+delay*.55+duration*.47)),glow:starLightProfiles[id].edge};
  }
  function approach(t,i){
    const lag=actors[i].delay*.4;
    return pulse(t,(i?1.68:1)+lag,(i?3.32:2.82)+lag,i?6.65:6.42,i?8:7.85);
  }
  function scene(t,release=1,pet=0){
    const positions=[0,1].map(i=>approach(t,i)*release);
    const contact=smooth((positions[0]+positions[1]-.8)/1.2);
    between.style.opacity=mix.checked?.32*contact:0;
    actors.forEach((actor,i)=>actor.draw(hand>=0?0:t,positions[i],contact,i===hand?pet:0));
  }
  function status(text,description,phase){
    if(title.textContent!==text)title.textContent=text;
    if(note.textContent!==description)note.textContent=description;
    steps.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===phase)));
  }
  function render(value){
    time=Math.min(8000,value);range.value=Math.round(time);
    const t=time/1000;
    scene(t);
    const phase=!time||time===8000?-1:t<1.35?0:t<2.85?1:t<4.37?2:t<6.42?3:4;
    const [a,b]=actors.map(v=>v.name);
    const captions=[a+'의 시선이 먼저 움직여요. '+b+'도 잠시 뒤에 돌아봐요.',
      '먼저 움직인 별을 따라 다른 별도 다가와요.',
      a+' · '+traits[actors[0].id][0],b+' · '+traits[actors[1].id][0],
      '서로의 빛이 옅어지며 각자 있던 자리로 돌아가요.'];
    status(phase<0?'기본 자세':phases[phase][0],captions[phase]||'인사 도중 별을 눌러 직접 쓰다듬어 보세요.',phase);
    clock.textContent=t.toFixed(2)+' / 8.00초';
  }
  function stop(){
    cancelAnimationFrame(frame);clearTimeout(timer);frame=timer=0;hand=-1;
    mix.disabled=false;range.disabled=slow.disabled=reduced.matches;
    play.disabled=false;steps.forEach(b=>b.disabled=false);
    play.textContent=reduced.matches?'인사 보기':time>0&&time<8000?'이어서 재생':'인사 재생';
  }
  function reset(){stop();render(0);play.textContent=reduced.matches?'인사 보기':'인사 재생'}
  function seek(t){stop();render(t);stop()}
  function run(){
    if(reduced.matches){seek(actors[0].peak);return}
    if(frame){stop();return}
    if(time>=8000)render(0);
    play.textContent='정지';
    let last;
    function tick(now){
      render(time+(last===undefined?0:now-last)*speed);last=now;
      if(time===8000)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  function touch(i){
    if(hand>=0)return;
    stop();hand=i;
    mix.disabled=range.disabled=slow.disabled=play.disabled=true;steps.forEach(b=>b.disabled=true);
    status(actors[i].name+' · 쓰다듬기','인사를 멈추고 손길에만 반응해요.',-1);
    clock.textContent='직접 교감';
    const t=time/1000;
    if(reduced.matches){scene(t,1,1);timer=setTimeout(reset,1100);return}
    // 자세는 중립에서 다시 시작하되 위치는 유지해 순간이동을 피한다.
    let start;
    function tick(now){
      start??=now;
      const u=(now-start)/1100;
      scene(t,1-smooth((u-.49)/.51),pulse(u,0,.23,.52,.93));
      if(u>=1)reset();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  function build(){
    if(hand>=0)time=0;
    stop();actors.forEach(a=>a.button.remove());
    actors=selects.map((s,i)=>mount(models.find(m=>m.id===s.value),i));
    actors.forEach((a,i)=>steps[i+2].value=a.peak);
    between.style.setProperty('--blend','color-mix(in srgb,'+actors[0].glow+','+actors[1].glow+')');
    render(time);stop();
  }
  selects.forEach((s,i)=>s.onchange=()=>{
    if(s.value===selects[1-i].value)selects[1-i].value=actors[i].id;
    build();
  });
  q('.swap').onclick=()=>{[selects[0].value,selects[1].value]=[selects[1].value,selects[0].value];build()};
  steps.forEach(b=>b.onclick=()=>seek(+b.value));
  range.oninput=()=>seek(+range.value);play.onclick=run;q('.reset').onclick=reset;
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  mix.onchange=()=>{if(hand<0)render(time)};
  reduced.addEventListener('change',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
  build();
};
