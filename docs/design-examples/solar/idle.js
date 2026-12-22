// 시각을 직접 샘플링해 탐색과 재생에서 같은 표정과 자세를 보여 준다. 단위는 초.
window.starBreath=(phase,smooth)=>smooth(phase/.38)-smooth((phase-.43)/.51);
window.solarBreathing={period:3.8,depth:.031};
window.starIdleProfiles={
    crumb:{label:'두리번',...window.solarBreathing,offset:.12,focus:1.9,
      acts:[1.1,11.6,23.1],blinks:[.64,4.4,9.5,14.8,18.3,22.6,26.8]},
    soot:{label:'꾸벅',period:5.6,depth:.047,offset:1.8,focus:5.1,
      acts:[3.7,17.2],blinks:[2.8,9.1,15.4,22.3,28.5]},
    pink:{label:'살짝 빼꼼',period:3.3,depth:.019,offset:1.4,focus:7.3,
      acts:[6.4,14.7,25.6],blinks:[1.4,5.8,8.8,12.1,16.6,21,25.1,28.1]},
    mint:{label:'갸웃 · 윙크',period:2.6,depth:.028,offset:.88,focus:3.1,
      acts:[2.55,10.3,15.9,21.6,27.4],blinks:[1.8,5.3,8.2,12.9,19.6,24.6,29.2]},
    night:{label:'한쪽 눈 뜨기',period:6.1,depth:.012,offset:3.6,focus:9.3,
      acts:[9,20.1],blinks:[]},
    dew:{label:'말랑한 반동',period:4.6,depth:.036,offset:2.2,focus:12,
      acts:[.2,11.2,18.9,26.3],blinks:[2.3,6.8,10,14,17.9,23.5,27.7]}
  };
window.sampleStarIdle=(id,t,smooth,p=window.starIdleProfiles[id],continuous=false)=>{
    const pulse=(u,a,b,c,d)=>smooth((u-a)/(b-a))-smooth((u-c)/(d-c));
    const phase=((t+p.offset)%p.period)/p.period;
    const breath=window.starBreath(phase,smooth)*(continuous?1:pulse(t,0,.6,29.3,30));
    const blink=p.blinks.reduce((v,start)=>Math.max(v,pulse((t-start)/(id==='soot'?.38:.21),0,.35,.46,1)),0);
    let x=0,y=0,angle=0,scale=1+p.depth*breath,tip=0,look=[0,0];
    let lids=[blink,blink];
    if(id==='mint'){lids[1]=1;y=-1.45*breath}
    if(id==='night')lids=[1,1];
    if(id==='dew')tip=.9*breath;
    p.acts.forEach((start,i)=>{
      const u=t-start;
      if(u<0||u>3)return;
      const dir=i%2?-1:1;
      const move=(...points)=>pulse(u,...points);
      if(id==='crumb'){
        const glance=move(0,.19,.85,1.12)-.8*move(.95,1.22,1.61,2.14);
        look=[1.85*dir*glance,-.46*move(0,.28,1.45,2)];
        angle=dir*(2.8*move(.13,.55,.84,1.24)-2*move(1.1,1.46,1.63,2.28));
      }else if(id==='soot'){
        const nod=move(.32,1.49,1.66,2.29);
        lids.fill(Math.max(blink,move(0,.99,1.57,1.99)));
        scale+=-.074*nod+.022*move(2,2.32,2.34,2.85);
        angle=dir*6*nod;
      }else if(id==='pink'){
        const peek=move(.24,.88,1.12,1.85);
        look=[dir*1.5*move(0,.22,1.04,1.41),.7*peek];
        scale-=.048*move(.08,.45,.55,1.54);
        angle=dir*4.6*peek;x=dir*1.65*peek;
      }else if(id==='mint'){
        const lean=move(.13,.5,.69,1.18);
        angle=dir*(8*lean-1.6*move(1,1.19,1.2,1.49));
        lids[1]=1-move(0,.14,.39,.55);
        y-=2.25*move(.05,.32,.37,.71);
      }else if(id==='night'){
        const peek=move(0,.12,.62,.89);
        lids[i%2]=1-peek;
        look=[dir*.85*peek,0];angle=-dir*2.6*move(.09,.3,.58,1.1);
      }else{
        scale+=.069*move(0,.73,.79,1.31)-.037*move(1.09,1.39,1.41,1.86)+.013*move(1.74,2,2.03,2.48);
        tip+=dir*(3.7*move(.28,1,1.06,1.63)-1.85*move(1.52,1.98,2,2.61));
      }
    });
    return {x,y,angle,scale,lids,look,tip,breath};
  };
window.mountStarIdle=(root,models,reduced,smooth,create,customize)=>{
  const profiles=window.starIdleProfiles;
  root.innerHTML=`<style>
    :host{display:block;color:#edf4ff;line-height:1.5;container-type:inline-size}
    *{box-sizing:border-box}
    button,input{cursor:pointer;touch-action:manipulation;accent-color:#a9d1ff}
    button{font:inherit;font-size:14px;color:inherit;background:#252e3b;border:1px solid #39485d;border-radius:12px;min-height:44px;padding:5px 10px}
    button:hover{background:#344259}
    button[aria-pressed=true]{background:#a9d1ff;color:#162c46}
    button:focus-visible,input:focus-visible{outline:2px solid #a9d1ff;outline-offset:-3px}
    header,footer,.time{display:flex;align-items:center;gap:8px}
    header{margin-bottom:10px}header button{flex:1}
    section{border:1px solid #354251;border-radius:18px;overflow:hidden;background:#1c232c}
    .stars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#354251}
    .stars button{background:radial-gradient(ellipse at center,#283548,#171e28);border:0;border-radius:0;padding:10px 0 6px;font-weight:600}
    .stars button:hover{background:#253549}
    small{display:block;color:#bcd4f2;font-weight:400;font-size:12px}
    svg{display:block;width:100%;max-width:162px;margin:auto}.glint{display:none}
    article{padding:15px}.time{justify-content:space-between;color:#bbd4ef;font-size:13px}
    output{font-variant-numeric:tabular-nums}input{width:100%;height:32px;margin:3px 0 9px}
    footer button:last-child{margin-left:auto}button:disabled{cursor:default;opacity:.55}
    @container(max-width:380px){article{padding:10px}button{font-size:13px;padding:5px 8px}.time,small{font-size:11px}}
  </style>
  <header><button class="still">정지 상태</button><button class="motion">고유 대기 모션</button></header>
  <section><div class="stars"></div>
  <article><div class="time"><span></span><output></output></div>
  <input type="range" min="0" max="30000" step="10" value="0" aria-label="대기 모션 시점">
  <footer><button class="play">재생</button><button class="reset">처음으로</button><button class="slow" aria-pressed="false">0.5배속</button></footer>
  </article></section>`;
  const q=s=>root.querySelector(s),range=q('input'),play=q('.play'),slow=q('.slow');
  let time=0,frame=0,last=0,speed=1,still=false;
  const actors=models.map(model=>{
    const actor=create(model),p=profiles[model.id],btn=document.createElement('button');
    btn.innerHTML=model.name+'<small>'+p.label+'</small>';
    btn.setAttribute('aria-label',model.name+' '+p.label+' · '+p.focus+'초로 이동');
    btn.onclick=()=>seek(p.focus);
    actor.svg.setAttribute('viewBox','-8 -8 116 114');
    btn.append(actor.svg);q('.stars').append(btn);
    return {id:model.id,actor};
  });
  function render(t){
    time=Math.min(30,t);
    for(const {id,actor} of actors)actor.drawIdle(sampleStarIdle(id,still?0:time,smooth));
    range.value=Math.round(time*1000);
    q('.time output').textContent=time.toFixed(2)+' / 30초';
    range.setAttribute('aria-valuetext',time.toFixed(2)+'초');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=time===30?'다시 재생':time?'이어서 재생':'재생';
  }
  function mode(fixed){
    still=fixed;stop();
    q('.still').setAttribute('aria-pressed',String(still));
    q('.motion').setAttribute('aria-pressed',String(!still));
    q('.time span').textContent=still?'정지 상태':reduced.matches?'동작 줄이기 · 직접 탐색':'별을 눌러 대표 동작 보기';
    range.disabled=still;play.disabled=slow.disabled=still||reduced.matches;
    render(time);
  }
  function seek(t){if(still)mode(false);render(t);stop()}
  function tick(now){
    render(time+Math.max(0,now-last)*speed/1000);last=now;
    if(time===30)stop();else frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    if(time===30)render(0);
    last=performance.now();frame=requestAnimationFrame(tick);play.textContent='일시정지';
  };
  q('.still').onclick=()=>mode(true);
  q('.motion').onclick=()=>mode(false);
  q('.reset').onclick=()=>seek(0);
  range.oninput=()=>seek(Number(range.value)/1000);
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  reduced.addEventListener('change',()=>mode(reduced.matches));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  customize?.(root,actors,()=>render(time));
  mode(reduced.matches);
};
