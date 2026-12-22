// 3-26 · 화면 전체에 시계 하나만 둔다. 거리와 시간은 이 시안의 비교값이다.
window.mountStarLife=(root,scenes,reduced,create,smooth)=>{
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...starShapes];
  const {traits,pose,notice}=starNeighborMotion(smooth);
  const layout=[['mint',16,33],['crumb',44,25],['soot',79,31],
                ['pink',21,71],['night',56,66],['dew',84,73]];
  const q=s=>root.querySelector(s);
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#eef2ff;font:14px/1.5 system-ui,sans-serif}
    *{box-sizing:border-box}section{background:#121c2d;border:1px solid #34425c;border-radius:20px;overflow:hidden}
    .sky{position:relative;isolation:isolate;overflow:hidden;height:clamp(325px,65cqi,490px);
      background:radial-gradient(ellipse at 5% 5%,#47396888,transparent 55%),radial-gradient(ellipse at 85% 100%,#31558a99,transparent 60%),#090f24}
    .sky:before{content:"";position:absolute;top:91%;left:-25%;width:150%;height:80%;background:#101a31;border-radius:50%;box-shadow:0 -1px 1px #afdfff88,0 -10px 40px #a2cdff24}
    i{position:absolute;background:#fff;border-radius:50%;pointer-events:none}
    button{cursor:pointer;min-height:44px;border:1px solid #435570;background:#202e45;color:inherit;border-radius:11px;padding:5px 10px;font:inherit}
    button:focus-visible{outline:2px solid #ffdf97;outline-offset:1px}
    .star{position:absolute;transform:translate(-50%,-50%);width:24%;max-width:165px;aspect-ratio:1;border:0;padding:0;background:none;border-radius:50%;touch-action:manipulation}
    .star span{display:block;pointer-events:none}
    svg{display:block;width:100%;overflow:visible}.glint{display:none}
    .star b{position:absolute;left:50%;top:99%;transform:translateX(-50%);font-size:12px;font-weight:500;color:#cedbf4;white-space:nowrap}
    .star[data-role=reply] b,.star[data-role=smile] b{color:#ffdc92;font-weight:bold}
    .star[data-role=notice] b{color:#96f5dc;font-weight:bold}
    .controls{padding:16px;display:grid;gap:12px}
    .row{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
    .row button{flex:1;white-space:nowrap}
    button[aria-pressed=true]{background:#badbff;color:#172539}
    .pause{color:#ffdf9d}
    .phase{color:#ffde98}small{font-size:13px;color:#c2d2ea;word-break:keep-all}
    :disabled{cursor:default;opacity:.5}
    @container(max-width:450px){.controls{padding:11px;gap:9px}.row{gap:5px}button{font-size:13px;padding:3px 5px}.star b{font-size:11px}}
  </style>
  <section><div class="sky"></div><div class="controls">
    <div class="row"><b class="phase"></b></div>
    <div class="row"><button class="quiet">한 마리씩</button><button class="busy">두 마리씩</button><button class="pause">일시정지</button></div>
    <div class="row"><button class="next">다음 행동</button><button class="preview">솔라와 교감</button><button class="reset">처음으로</button></div>
    <small>평소의 큰 몸짓만 비교해요. 교감 중에는 주변이 조용해지고, 답례가 끝나면 가까운 친구 한 마리가 반응해요.</small>
  </div></section>`;
  const sky=q('.sky'),phase=q('.phase'),pause=q('.pause');
  for(let i=1;i<=94;i++){
    const dot=document.createElement('i'),size=i%7?1:2;
    dot.style.cssText=`left:${i*47%101}%;top:${i*i*13%97}%;width:${size}px;height:${size}px;opacity:${.14+i%5*.1}`;
    sky.append(dot);
  }
  const stars=layout.map(([id,x,y])=>{
    const model=models.find(m=>m.id===id),button=document.createElement('button');
    button.className='star';button.style.cssText=`left:${x}%;top:${y}%`;
    button.innerHTML=`<span></span><b>${model.name}</b>`;
    button.setAttribute('aria-label',model.name+' 교감하기');
    sky.append(button);
    const rest={},uid='life-'+id+'-',actor=create({...model,rest,reply:9},'love',uid);
    actor.svg.setAttribute('viewBox','0 0 100 100');
    const body=button.querySelector('span');
    body.append(actor.svg);
    connectStarReaction(actor,id,'love',{glow:{checked:true},symbol:{checked:['crumb','dew'].includes(id)}},smooth,uid+'light');
    const star={id,x,y,button,actor,body,rest,name:model.name,profile:starIdleProfiles[id]};
    button.onclick=()=>touch(star);
    return star;
  });
  // 이 장면의 여섯 별은 이미 서로 친구다. 실제 표시 위치로 가장 가까운 친구를 고른다.
  function closest(star){
    const w=sky.clientWidth,h=sky.clientHeight;
    const distance=s=>Math.hypot((s.x-star.x)*w,(s.y-star.y)*h);
    return stars.filter(s=>s!==star).sort((a,b)=>distance(a)-distance(b))[0];
  }
  let busy=false,paused=false,visible=false,frame=0,last=null,time=0,step=0,hero,friend;
  const order=[1,5,0,4,2,3];
  const intervals=[4350,5200,4620,5900,5450,4800];
  function mark(s,role,p){
    if(s.button.dataset.role===role&&role==='breath')return;
    s.button.dataset.role=role;
    s.rest.pose=p;s.actor.render(0,false);
  }
  function draw(){
    const still=reduced.matches;
    const active=[],lead=order[step%6],second=(lead+3)%6;
    let title=still?'별을 눌러 답례 자세를 살펴보세요.':'여섯 별이 숨을 고르고 있어요.';
    if(hero)title=time<3000?hero.name+'의 답례':time<4200+300*hero.profile.period?
      hero.name+'의 미소가 남아 있어요.':'다시 숨을 고르고 있어요.';
    stars.forEach((s,i)=>{
      const {id,profile,button,body}=s;
      const p=pose(id);
      const b=still?0:starBreath(((clock/1000+profile.offset)%profile.period)/profile.period,smooth);
      const focus=hero? smooth(time/260)-smooth((time-5700)/500):0;
      const breath=b*(1-focus);
      body.style.transform=`translateY(${-2.5*breath}px) scaleY(${1+profile.depth*breath})`;
      button.style.opacity=1-(s===hero||s===friend?0:.36*focus);
      // 다른 별을 눌렀을 때 기지개와 시선은 짧게 풀고 답례는 곧장 시작한다.
      if(hero&&s.from&&time<(s===hero?s.actor.delay:220)){
        const k=1-smooth(time/(s===hero?s.actor.delay:220));
        for(const key of ['x','y','angle','scale','tip','smile'])p[key]+=(s.from[key]-p[key])*k;
        for(const key of ['look','lids'])p[key]=p[key].map((v,j)=>v+(s.from[key][j]-v)*k);
        mark(s,s===hero?'reply':'settle',p);return;
      }
      if(s===hero&&time<3000){
        button.dataset.role='reply';s.rest.pose=null;
        s.actor.render(still?s.actor.delay+starReplies[id][1]/s.actor.rate:time,false);
        return;
      }
      if(s===hero){
        p.smile=.78*(1-smooth((time-3380)/(820+300*profile.period)));
        mark(s,'smile',p);return;
      }
      if(s===friend){
        const [wait,length]=traits[id],u=(time-3000-wait)/length;
        if(u>0&&u<1){
          notice(p,id,u,Math.sign(hero.x-s.x));
          p.look[1]+=Math.sign(hero.y-s.y)*Math.abs(p.look[0])*.38;
          mark(s,'notice',p);title=hero.name+' 쪽을 바라보는 '+s.name;return;
        }
      }
      const u=(time-(i===second?600:0))/1000;
      if(!hero&&!still&&(i===lead||busy&&i===second)&&u>=0&&u<3){
        const stretch=(Math.floor(step/6)+(i===second?1:0))%2;
        const dir=s.x<50?1:-1;
        if(stretch)stretchStar(p,u,dir,smooth);
        else{
          const acts=dir===1?[0]:[-5,0];
          Object.assign(p,sampleStarIdle(id,u,smooth,{...profile,acts,blinks:[],depth:0},true));
        }
        active.push(s.name+' '+(stretch?'기지개':profile.label));
        mark(s,'action',p);
      }else{
        const blink=(clock+i*1380)%(3600+profile.period*410);
        if(!hero&&!still&&id!=='night'&&blink<240){
          const close=smooth(blink/85)-smooth((blink-110)/130);
          p.lids=p.lids.map(v=>Math.max(v,close));
          mark(s,'blink',p);
        }else mark(s,'breath',p);
      }
    });
    if(active.length)title=active.join(' · ');
    if(phase.textContent!==title)phase.textContent=title;
    sky.dataset.state=hero?time<3000?'reply':'after':'idle';
  }
  let clock=0;
  function tick(now){
    if(last===null)last=now;
    if(now-last>=32){
      const dt=Math.min(100,now-last);last=now;clock+=dt;time+=dt;
      if(hero&&time>=6200){hero=friend=null;time=-900}
      else if(!hero&&time>=intervals[step%6]){step++;time=0}
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=null;
    if(visible&&!document.hidden&&!paused&&!reduced.matches)frame=requestAnimationFrame(tick);
    pause.textContent=paused?'이어서 보기':'일시정지';
    pause.disabled=q('.quiet').disabled=q('.busy').disabled=reduced.matches;
    q('.next').textContent=reduced.matches?'친구 자세':'다음 행동';
    q('.quiet').setAttribute('aria-pressed',String(!busy));
    q('.busy').setAttribute('aria-pressed',String(busy));
  }
  function touch(s){
    for(const item of stars)item.from=reduced.matches||item.button.dataset.role==='breath'?null:item.rest.pose;
    hero=s;friend=closest(s);time=0;paused=false;draw();sync();
  }
  function reset(){
    hero=friend=null;step=clock=time=0;paused=false;draw();sync();
  }
  q('.quiet').onclick=()=>{busy=false;reset()};
  q('.busy').onclick=()=>{busy=true;reset()};
  pause.onclick=()=>{paused=!paused;sync()};
  q('.reset').onclick=reset;
  q('.preview').onclick=()=>touch(stars[1]);
  q('.next').onclick=()=>{
    if(reduced.matches){
      if(!hero)touch(stars[1]);
      const [delay,duration]=traits[friend.id];
      time=3000+delay+duration*.45;
    }else{step++;hero=friend=null;time=0;paused=false}
    draw();sync();
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',reset);
  reset();
};
