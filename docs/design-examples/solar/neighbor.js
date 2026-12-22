window.starNeighborMotion=smooth=>{
  // 답례가 끝난 뒤 대기 시간, 반응 길이(ms), 기울기
  const traits={
    mint:[130,1230,8,'고개를 갸웃하고 윙크해요.'],
    crumb:[230,1400,5,'시선을 돌리고 살짝 들떠요.'],
    dew:[310,1500,4,'물방울 끝을 기울였다가 살짝 튕겨요.'],
    pink:[410,1540,5,'조심스레 고개를 내밀고 웃어요.'],
    soot:[560,1680,4,'한 박자 늦게 몸을 오므려요.'],
    night:[720,1860,3,'한쪽 눈을 살짝 뜨고 다시 감아요.']
  };
  function pose(id){
    return {x:0,y:0,angle:0,scale:1,tip:0,look:[0,0],smile:0,lids:id==='night'?[1,1]:[0,Number(id==='mint')]};
  }
  function notice(p,id,u,dir){
    const pulse=(a,b,c,d)=>smooth((u-a)/(b-a))-smooth((u-c)/(d-c));
    const gaze=pulse(0,.17,.66,.99),lean=pulse(.09,.42,.55,1);
    p.look=[dir*2.6*gaze,-.5*gaze];p.angle=dir*traits[id][2]*lean;
    p.smile=.64*pulse(.18,.45,.6,.94);
    if(id==='mint')p.lids[1]=1-pulse(0,.16,.3,.48);
    if(id==='night')p.lids[dir===1?1:0]=1-.85*gaze;
    if(id==='crumb')p.y=-4*lean;
    if(id==='pink')p.x=dir*3.5*lean;
    if(id==='soot'){p.scale-=.085*lean;p.lids.fill(.8*pulse(.2,.41,.46,.71))}
    if(id==='dew')p.tip=dir*(5*lean-2*pulse(.56,.76,.8,1));
  }
  return {traits,pose,notice};
};
// 3-25 · 양옆은 이미 친구인 별로 가정한다. 두 번째 손길 한 번에 한 친구만 답한다.
window.mountNeighbor=(root,scenes,reduced,create,smooth)=>{
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const {traits,pose,notice}=starNeighborMotion(smooth);
  const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
  const options=models.map(m=>`<option value="${m.id}">${m.name}</option>`).join('');
  root.innerHTML=`<style>
    :host{display:block;font:14px/1.5 system-ui,sans-serif;color:#e6edff;container-type:inline-size}
    *{box-sizing:border-box}
    section{background:#121b2c;border:1px solid #34405a;border-radius:20px;overflow:hidden}
    .sky{position:relative;height:clamp(190px,42cqi,340px);overflow:hidden;isolation:isolate;
      background:radial-gradient(ellipse at 50% 112%,#50649b77,transparent 60%),radial-gradient(ellipse at 0 0,#533b6f88,transparent 55%),#0a1026}
    .sky:after{content:"";position:absolute;top:92%;left:-20%;width:140%;height:70%;border-radius:50%;box-shadow:0 -1px 1px #acd9ff66,0 -8px 32px #94ccff24;background:#0f192e;pointer-events:none}
    i{position:absolute;border-radius:50%;background:#fff;pointer-events:none}
    button,select{background:#202e45;color:inherit;border:1px solid #405271;border-radius:11px;font:inherit;padding:4px 8px;min-height:44px;min-width:0;cursor:pointer}
    button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid #ffdb94;outline-offset:2px}
    .star{position:absolute;top:48%;transform:translate(-50%,-50%);width:19%;border:0;background:none;padding:0;border-radius:50%}
    .main{width:27%;left:50%}
    svg{display:block;width:100%;overflow:visible;pointer-events:none}.glint{display:none}
    .controls{padding:16px;display:grid;gap:12px}
    .row{display:flex;align-items:center;gap:7px}
    label,.distance button{flex:1;min-width:0}
    label,small{color:#c3d1eb;font-size:13px}
    select{display:block;width:100%;margin-top:4px;color:#fff}
    [aria-pressed=true]{background:#bcd9ff;color:#132440}
    .play{background:#ffdc93;color:#322313;font-weight:700;flex:1}
    .note{margin:0;word-break:keep-all;min-height:3em}
    .phase{color:#ffe1a6}output{margin-left:auto;font-variant-numeric:tabular-nums}
    input{width:100%;accent-color:#ffdc93;height:28px;margin:0;cursor:pointer}
    @container(max-width:440px){.controls{padding:11px;gap:9px}button,select{font-size:13px;padding:3px}.row{gap:4px}.note{font-size:13px}}
  </style><section>
  <div class="sky"><div class="star"></div><button class="star main" aria-label="가운데 별과 교감하기"></button><div class="star"></div></div>
  <div class="controls">
    <div class="row">${['왼쪽 친구','교감할 별','오른쪽 친구'].map(s=>`<label>${s}<select>${options}</select></label>`).join('')}</div>
    <div class="row distance"><button>왼쪽 가까이</button><button>오른쪽 가까이</button><button>둘 다 멀리</button></div>
    <div><div class="row"><b class="phase"></b><output></output></div>
    <input type="range" min="0" max="6200" step="10" aria-label="교감과 공감 시점">
    <p class="note"></p></div>
    <div class="row"><button class="play"></button><button class="peak">공감 순간</button><button class="reset">처음으로</button></div>
  </div></section>`;
  const picks=all('select'),slots=all('.star'),dist=all('.distance button');
  const bar=q('input'),play=q('.play'),end=+bar.max;
  let ids=['mint','crumb','soot'],layout=0,actors,friend,t=0,frame=0;
  for(let i=1;i<=65;i++){
    const dot=document.createElement('i'),size=i%7?1:2;
    dot.style.cssText=`left:${i*47%101}%;top:${i*i*13%97}%;width:${size}px;height:${size}px;opacity:${.14+i%5*.1}`;
    q('.sky').prepend(dot);
  }
  function arrange(){
    const offset=[[26,39],[39,26],[39,39]][layout];
    slots[0].style.left=50-offset[0]+'%';slots[2].style.left=50+offset[1]+'%';
    friend=offset[0]<=30?0:offset[1]<=30?2:-1;
    dist.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===layout)));
    q('.note').textContent=friend<0?'두 친구 모두 멀어서 평소 모습으로 머물러요.':(()=>{
      const [delay,,,hint]=traits[ids[friend]];
      return picks[friend].selectedOptions[0].text+' · 답례가 끝나고 '+(delay/1000).toFixed(2)+'초 뒤 '+hint;
    })();
    reset();
  }
  function build(){
    actors=ids.map((id,i)=>{
      picks[i].value=id;
      const model=models.find(m=>m.id===id),rest={},key=i===1?'love':'happy',uid='neighbor-'+i+'-';
      const actor=create({...model,rest,reply:i===1?9:0},key,uid);
      actor.svg.setAttribute('viewBox','0 0 100 100');
      slots[i].replaceChildren(actor.svg);
      connectStarReaction(actor,id,key,{glow:{checked:true},symbol:{checked:i===1&&['crumb','dew'].includes(id)}},smooth,uid+'light');
      return {actor,rest};
    });
    arrange();
  }
  function draw(ms){
    t=Math.min(end,ms);bar.value=t;
    let reacting=false;
    actors.forEach(({actor,rest},i)=>{
      if(i!==1&&i!==friend&&t!==0)return;
      const id=ids[i],p=pose(id);
      if(i===1&&t<3000){
        rest.pose=null;actor.render(t,false);return;
      }
      if(i===1){
        const span=1200+300*starIdleProfiles[id].period;
        p.smile=.78*(1-smooth((t-3380)/(span-380)));
      }else if(i===friend){
        const [wait,duration]=traits[id],u=(t-3000-wait)/duration;
        reacting=u>0&&u<1;
        // 정지한 친구는 처음과 반응이 끝나는 순간에만 다시 그린다.
        if(!reacting&&rest.pose&&!rest.moving)return;
        rest.moving=reacting;
        if(reacting)notice(p,id,u,i===0?1:-1);
      }
      rest.pose=p;actor.render(0,false);
    });
    q('.phase').textContent=!t?'두 번째 손길':t<3000?'가운데 별의 답례':reacting?'친구의 공감':t===end?'다시 평온하게':'답례의 여운';
    q('output').textContent=reduced.matches?'정지 자세':(t/1000).toFixed(2)+' / 6.20초';
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=reduced.matches?'답례 자세':t===end?'다시 재생':t?'이어서 재생':'교감 재생';
  }
  function seek(ms){draw(ms);stop()}
  function reset(){bar.disabled=reduced.matches;seek(0)}
  function start(){
    stop();
    if(reduced.matches){seek(actors[1].actor.delay+starReplies[ids[1]][1]/actors[1].actor.rate);return}
    if(t===end)draw(0);
    const origin=performance.now()-t;
    play.textContent='일시정지';
    function tick(now){
      draw(Math.max(0,now-origin));
      if(t===end)stop();else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  picks.forEach((el,i)=>el.onchange=()=>{
    const other=ids.indexOf(el.value);
    if(other!==-1)ids[other]=ids[i];
    ids[i]=el.value;build();
  });
  dist.forEach((b,i)=>b.onclick=()=>{layout=i;arrange()});
  q('.main').onclick=()=>{reset();start()};
  q('.peak').onclick=()=>{
    const [delay,length]=friend<0?[0,0]:traits[ids[friend]];
    seek(3000+delay+length*.45);
  };
  play.onclick=()=>frame?stop():start();
  bar.oninput=()=>seek(+bar.value);
  q('.reset').onclick=reset;
  reduced.addEventListener('change',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop()}).observe(q('section'));
  build();
};
