window.stretchStar=(pose,u,dir,smooth)=>{
  const reach=smooth(u/.95)-smooth((u-1.22)/1.4);
  pose.scale+=.085*reach;
  pose.y-=3.2*reach;
  pose.angle+=dir*4*reach;
  pose.lids=pose.lids.map(v=>Math.max(v,smooth(u/.52)-smooth((u-1.25)/.68)));
};
// 3-24 · 선택한 별 하나만 그린다. 시계가 멈춘 동안의 행동은 쌓아 두지 않는다.
window.makeRestLoop=(root,reduced,smooth,paint)=>{
  const q=s=>root.querySelector(s),next=q('.next'),pause=q('.pause'),watch=q('.watch');
  let active=false,visible=false,paused=false,frame=0,last=0;
  let id,profile,gain,t,linger,due,blink,action,previous;
  const gap=()=>2+profile.period*.65+Math.random()*3;
  function controls(){
    const locked=!active||reduced.matches;
    next.disabled=locked||paused||!!action||t<linger;
    pause.disabled=locked;
    pause.textContent=paused?'이어서 보기':'잠시 멈춤';
    const label=reduced.matches?'동작 줄이기':!active?'교감 중':paused?'멈춤':
      t<linger?'미소의 여운':action?.label||'숨 고르기';
    if(watch.textContent!==label)watch.textContent=label;
  }
  function begin(){
    const stretch=previous==='signature';
    previous=stretch?'stretch':'signature';
    action={stretch,start:t,dir:Math.random()<.5?-1:1,label:stretch?'기지개':profile.label};
    blink=t+3.5+Math.random()*2;
    controls();
  }
  function draw(){
    if(action&&t-action.start>=3){action=null;due=t+gap();controls()}
    if(!action&&t>=due)begin();
    if(t>blink+.4)blink=t+2.6+Math.random()*3;
    const acts=[];
    if(action&&!action.stretch)acts[action.dir<0?1:0]=action.start;
    const blinks=profile.blinks.length?[blink]:[];
    const pose=sampleStarIdle(id,t,smooth,{...profile,acts,blinks},true);
    if(action?.stretch){
      const u=t-action.start;
      stretchStar(pose,u,action.dir,smooth);
    }
    const k=gain*smooth(t/.55);
    pose.scale=1+(pose.scale-1)*k;
    for(const key of ['x','y','angle','tip'])pose[key]*=k;
    pose.smile=linger ? .78*(1-smooth((t-.38)/(linger-.38))):0;
    paint(pose);
  }
  function tick(now){
    if(!last)last=now;
    if(now-last>=1000/30-1){
      const before=t;
      t+=Math.min(.1,(now-last)/1000);last=now;
      if(before<linger&&t>=linger)controls();
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    if(active&&visible&&!paused&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);
    controls();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(q('.viewport'));
  document.addEventListener('visibilitychange',sync);
  next.onclick=begin;
  pause.onclick=()=>{paused=!paused;sync()};
  return {
    stop(){active=false;sync()},
    start(star,count,answered){
      active=true;id=star;profile=starIdleProfiles[id];
      gain=count===9?1:count===24?.8:.6;
      t=0;action=previous=null;
      linger=answered&&!paused&&!reduced.matches?1.2+profile.period*.3:0;
      due=linger+gap();blink=linger+1.8+Math.random()*2;
      if(!reduced.matches)draw();
      sync();
    }
  };
};
