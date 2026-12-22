// 3-26 · 화면 전체에 시계 하나만 둔다. 거리와 시간은 이 시안의 비교값이다.
window.mountStarLife=(root,scenes,reduced,create,smooth)=>{
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...starShapes];
  const {traits,pose,notice}=starNeighborMotion(smooth);
  const dense=root.host.localName==='star-habitat';
  let count=9,limited=true;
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
    .dense .sky{width:min(100%,390px);margin:auto;height:auto;aspect-ratio:390/var(--height);border-radius:14px}
    .dense .star{padding:0;min-height:0;display:grid;place-items:center;aspect-ratio:1;width:var(--w)}
    .dense .star span{width:100%}
    .dense .star b{display:none}
    .dense .star:is([data-role=reply],[data-role=smile],[data-role=notice]){z-index:2}
    .dense .star[data-role=notice]{z-index:1}
    .dense .star:is([data-role=reply],[data-role=smile])::after{content:"";position:absolute;inset:-2px;border:1px dashed #ffe2a2;border-radius:50%;pointer-events:none}
    .dense .sky:before{top:var(--horizon);height:130%}
    .dense select{min-height:44px;font:inherit;background:#202e45;border:1px solid #435570;border-radius:10px;color:inherit;flex:1;min-width:0}
    .dense .phase{min-height:3em}
    .dense .limit{color:#a7e3da}
    @container(min-width:640px){.dense{display:grid;grid-template-columns:390px 1fr;align-items:center}.dense .controls{padding:10px}.dense button{padding:4px 6px;font-size:13px}}
  </style>
  <section class="${dense?'dense':''}"><div class="sky"></div><div class="controls">
    ${dense?`<div class="row counts">${[9,24,50].map(n=>`<button value="${n}">${n}마리</button>`).join('')}</div>
    <div class="row"><button class="limited">순번제</button><button class="all">전체 호흡</button></div>
    <small class="limit"></small><div class="row"><select aria-label="교감할 별"></select><button class="choose">교감하기</button></div>`:''}
    <div class="row"><b class="phase"></b></div>
    <div class="row"><button class="quiet">한 마리씩</button><button class="busy">두 마리씩</button><button class="pause">일시정지</button></div>
    <div class="row"><button class="next">다음 행동</button>${dense?'':'<button class="preview">솔라와 교감</button>'}<button class="reset">처음으로</button></div>
    <small>${dense?'여섯 종류를 반복 배치했어요. 별이 겹치면 번호로 골라 주세요.':'평소의 큰 몸짓만 비교해요.'} 교감 중에는 주변이 조용해지고, 답례가 끝나면 가까운 친구 한 마리가 반응해요.</small>
  </div></section>`;
  const sky=q('.sky'),phase=q('.phase'),pause=q('.pause');
  for(let i=1;i<=94;i++){
    const dot=document.createElement('i'),size=i%7?1:2;
    dot.style.cssText=`left:${i*47%101}%;top:${i*i*13%97}%;width:${size}px;height:${size}px;opacity:${.14+i%5*.1}`;
    sky.append(dot);
  }
  let stars=[];
  function build(){
    stars.forEach(s=>s.button.remove());
    const height=count===9?466:326,top=count===9?308:440;
    const positions=dense?starRoomPositions[count].map(([x,y,w],i)=>[layout[(i+1)%6][0],x/3.9,(y-top)*100/height,w]):layout;
    if(dense){
      sky.style.setProperty('--height',height);
      sky.style.setProperty('--horizon',count===9?'42%':'20%');
      q('select').replaceChildren();
    }
    stars=positions.map(([id,x,y,w],i)=>{
      const model=models.find(m=>m.id===id),button=document.createElement('button');
      button.className='star';button.style.cssText=`left:${x}%;top:${y}%`;
      button.innerHTML=`<span></span><b>${model.name}</b>`;
      button.setAttribute('aria-label',model.name+' 교감하기');
      if(dense){
        button.style.setProperty('--w',w/3.9+'%');
        const label=(i+1)+' · '+model.name;
        button.setAttribute('aria-label',label+' 교감하기');
        q('select').add(new Option(label,i));
      }
      sky.append(button);
      const rest={},uid=dense?'habitat-'+i+'-':'life-'+id+'-',actor=create({...model,rest,reply:dense?count:9,smallFace:dense&&count===50},'love',uid);
      actor.svg.setAttribute('viewBox','0 0 100 100');
      const body=button.querySelector('span');
      body.append(actor.svg);
      connectStarReaction(actor,id,'love',{glow:{checked:true},symbol:{checked:['crumb','dew'].includes(id)}},smooth,uid+'light');
      if(dense&&count===50)correctSmallStar(actor,id,uid,{glow:{checked:true}},'love',smooth);
      const star={id,x,y,button,actor,body,rest,name:dense?(i+1)+'번 '+model.name:model.name,profile:starIdleProfiles[id],index:i};
      button.onclick=()=>touch(star);
      return star;
    });
  }
  // 이 장면의 별은 이미 서로 친구다. 실제 표시 위치로 가장 가까운 친구를 고른다.
  function closest(star){
    const w=sky.clientWidth,h=sky.clientHeight;
    const distance=s=>Math.hypot((s.x-star.x)*w,(s.y-star.y)*h);
    const nearest=stars.filter(s=>s!==star).sort((a,b)=>distance(a)-distance(b))[0];
    // 3-25의 30% 기준을 밀집 장면에서는 두 중심 사이의 직선거리에 적용한다.
    return dense&&distance(nearest)>30*w?null:nearest;
  }
  let busy=false,paused=false,visible=false,frame=0,last=null,time=0,step=0,hero,friend;
  const order=[1,5,0,4,2,3];
  const intervals=[4350,5200,4620,5900,5450,4800];
  function mark(s,role,p){
    if(s.button.dataset.role===role&&(role==='breath'||role==='rest'))return;
    s.button.dataset.role=role;
    s.rest.pose=p;s.actor.render(0,false);
  }
  const limit=()=>!dense||!limited?stars.length:count===50?3:count===24?6:9;
  function draw(){
    const still=reduced.matches;
    const active=[],lead=dense?step*7%count:order[step%6],second=dense?(lead+Math.floor(count/2))%count:(lead+3)%6;
    const quota=limit();
    const gate=dense&&limited&&count>9&&!hero?smooth(time/320)*smooth((intervals[step%6]-time)/380):1;
    let title=still?'별을 눌러 답례 자세를 살펴보세요.':'여섯 별이 숨을 고르고 있어요.';
    if(dense&&!still)title='별들이 숨을 고르고 있어요.';
    if(hero)title=time<3000?hero.name+'의 답례':time<4200+300*hero.profile.period?
      hero.name+'의 미소가 남아 있어요.':'다시 숨을 고르고 있어요.';
    if(dense&&hero&&!friend&&time>=3000)title=hero.name+' · 가까운 친구가 없어 혼자 쉬어요.';
    stars.forEach((s,i)=>{
      const {id,profile,button,body}=s;
      const inGroup=!dense||!limited||(i-lead+count)%count<quota-Number(busy&&quota<count)||(busy&&i===second);
      if(dense&&!hero&&!inGroup&&button.dataset.role==='rest')return;
      const p=pose(id);
      const b=still?0:starBreath(((clock/1000+profile.offset+(dense?i*.63:0))%profile.period)/profile.period,smooth);
      const focus=hero? smooth(time/260)-smooth((time-5700)/500):0;
      const breath=inGroup?b*(1-focus)*gate:0;
      body.style.transform=`translateY(${-2.5*breath}px) scaleY(${1+profile.depth*breath})`;
      if(hero||button.style.opacity!=='1')button.style.opacity=1-(s===hero||s===friend?0:.36*focus);
      if(dense&&!hero&&!inGroup){mark(s,'rest',p);return}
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
          if(hero.x===s.x)p.look[1]=Math.sign(hero.y-s.y)*1.8*Math.sin(Math.PI*u);
          else p.look[1]+=Math.sign(hero.y-s.y)*Math.abs(p.look[0])*.38;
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
        if(!hero&&!still&&inGroup&&id!=='night'&&blink<240){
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
    if(dense){
      for(const el of root.querySelectorAll('.counts button'))el.setAttribute('aria-pressed',String(+el.value===count));
      q('.limited').setAttribute('aria-pressed',String(limited));
      q('.all').setAttribute('aria-pressed',String(!limited));
      q('.limit').textContent=reduced.matches?'동작 줄이기 · 정지 자세':'평소 호흡과 깜박임 · '+limit()+' / '+count+'마리';
    }
    pause.textContent=paused?'이어서 보기':'일시정지';
    pause.disabled=q('.quiet').disabled=q('.busy').disabled=reduced.matches;
    q('.next').textContent=reduced.matches?'친구 자세':'다음 행동';
    q('.quiet').setAttribute('aria-pressed',String(!busy));
    q('.busy').setAttribute('aria-pressed',String(busy));
  }
  function touch(s){
    for(const item of stars)item.from=reduced.matches||item.button.dataset.role==='breath'?null:item.rest.pose;
    if(dense)q('select').value=s.index;
    hero=s;friend=closest(s);time=0;paused=false;draw();sync();
  }
  function reset(){
    hero=friend=null;step=clock=time=0;paused=false;draw();sync();
  }
  q('.quiet').onclick=()=>{busy=false;reset()};
  q('.busy').onclick=()=>{busy=true;reset()};
  pause.onclick=()=>{paused=!paused;sync()};
  q('.reset').onclick=reset;
  if(dense){
    for(const el of root.querySelectorAll('.counts button'))el.onclick=()=>{count=+el.value;build();reset()};
    q('.limited').onclick=()=>{limited=true;reset()};
    q('.all').onclick=()=>{limited=false;reset()};
    q('.choose').onclick=()=>touch(stars[+q('select').value]);
  }else q('.preview').onclick=()=>touch(stars[1]);
  q('.next').onclick=()=>{
    if(reduced.matches){
      if(!hero)touch(stars[dense?+q('select').value:1]);
      const [delay,duration]=friend?traits[friend.id]:[0,0];
      time=3000+delay+duration*.45;
    }else{step++;hero=friend=null;time=0;paused=false}
    draw();sync();
  };
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',reset);
  build();reset();
};
