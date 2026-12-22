window.starEyeDrawing=(()=>{
  const line=(d,w=2.4)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  function glyph(n,right,w=2.6,h=3.4){
    const dot=(x,y)=>`<ellipse rx="${x}" ry="${y}" fill="currentColor"/>`;
    switch(n){
      case 0:return dot(w,h);
      case 1:return dot(w*.77,h*.74);
      case 2:return line('M-3.6 1.3 Q-2.9 -2.2 0 -2.2 Q2.9 -2.2 3.6 1.3',2.6);
      case 3:return line('M-2.3 -3.5 L2.1 0 -2.3 3.5',2.9);
      case 4:return '<path fill="currentColor" d="M0 4.5C-1.2 3.4-5 .8-5-1.7C-5-4.8-1.6-5.4 0-3C1.6-5.4 5-4.8 5-1.7C5 .8 1.2 3.4 0 4.5Z"/>';
      case 5:return '<path fill="currentColor" d="M-.7-5Q0-6.3.7-5Q1.6-1.5 4.7-.65Q6 0 4.7.65Q1.6 1.5.7 5Q0 6.3-.7 5Q-1.6 1.5-4.7.65Q-6 0-4.7-.65Q-1.6-1.5-.7-5Z"/>';
      case 6:return right?line('M-2.4 -3 L2 0 -2.4 3',2.7):dot(w*.86,h*.9)+line('M-3 -5.4 Q0 -7 3 -5.3',1.65);
      case 7:return dot(w*.76,h*.88)+line(right?'M-3.3 -6.1L3.2 -5':'M-3.6 -4.7L3 -2.4',2.1);
      case 8:return line('M-3.7 -2.8L3.5 -.8M0 -1.4L0 2.4',2.85);
      case 9:return line('M-3.7 .3 Q0 2.3 3.7 .3',2.1);
      case 10:return line('M0 0C-2.5-2 1.6-3.3 2.1-.5C3 3.8-3.4 4.4-4 0C-4.9-5.5 2.6-6.9 4.5-2',1.65);
      case 11:return line('M-2.8-2.8L2.8 2.8M2.8-2.8L-2.8 2.8',2.8);
    }
  }
  return {glyph,line};
})();
// 3-7-5 · 같은 표정을 여섯 별에 적용한다. 몸과 재질은 고정하고 눈만 다시 그린다.
window.mountStarEyes=(root,models,reduced,smooth,create)=>{
  const expressions=[
    ['기본','루나의 윙크와 해왕성의 감은 눈이 기본 자세예요.'],
    ['호기심','작아진 눈이 한쪽으로 살짝 움직여요.'],
    ['행복','눈꼬리가 둥글게 올라가며 편안하게 웃어요.'],
    ['환희','양쪽 눈을 안으로 힘껏 접어요.'],
    ['애정','두 눈이 하트로 바뀌고 한 번 두근거려요.'],
    ['감탄','반짝이는 네 갈래 별이 양쪽 눈에 떠올라요.'],
    ['장난','한쪽 눈만 찡긋하고 반대쪽 눈썹을 들어요.'],
    ['의심','양쪽 눈썹의 높이와 기울기가 달라져요.'],
    ['불만','눈꺼풀을 낮추고 눈썹 안쪽을 좁혀요.'],
    ['피곤','힘이 빠진 눈꺼풀이 천천히 내려와요.'],
    ['어지러움','작은 소용돌이가 한 번 돌다 멈춰요.'],
    ['당황','눈이 잠깐 커졌다가 두 개의 엑스자로 접혀요.']
  ];
  const {glyph,line}=window.starEyeDrawing;
  root.innerHTML=`<style>
    :host{display:block;color:#edf2ff;container-type:inline-size;font-size:14px;line-height:1.5}
    *{box-sizing:border-box}button,input,select{font:inherit;cursor:pointer;accent-color:#c5b6ff;touch-action:manipulation}
    button,select{min-height:44px;border:1px solid #424d63;border-radius:10px;background:#242e40;color:inherit;padding:5px 10px}
    button:hover{border-color:#c7b8ff}button:disabled{opacity:.52;cursor:default}
    button[aria-pressed=true]{background:#d7d0ff;color:#211d41}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #a6d2ff;outline-offset:2px}
    nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-bottom:12px}
    nav button{padding:6px 1px;font-size:13px}nav svg{display:block;width:41px;height:21px;margin:0 auto 3px}
    section{border-radius:17px;overflow:hidden;border:1px solid #354157;background:#1c2432}
    .stage{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#343e52}
    figure{margin:0;background:radial-gradient(ellipse at 50% 110%,#34305a,transparent 69%),#10182d;text-align:center;padding:6px 0 9px}
    figure svg{width:92%;max-width:156px;display:block;margin:auto;overflow:visible}
    figcaption{font-size:13px;color:#cfdef5}figure .glint,.silent .mouth{display:none}
    .zoom svg{overflow:hidden;border-radius:12px;max-width:138px;margin:6px auto}
    .small svg{width:65.52px;margin:6px auto}
    article{padding:14px}header,footer,label,.time{display:flex;align-items:center;gap:8px}
    header{flex-wrap:wrap;margin-bottom:9px}label{min-height:44px}label input{width:18px;height:18px;margin:0}
    select,footer button:last-child,output{margin-left:auto}p{margin:0 0 8px;min-height:1.5em;color:#cfdef5;word-break:keep-all}
    .time{color:#d7ccff}output{color:#b3c4df;font-size:13px;font-variant-numeric:tabular-nums}
    input[type=range]{width:100%;height:32px;margin:0 0 5px}
    @container(max-width:550px){nav{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}nav button{font-size:12px;padding:4px 0}nav svg{height:17px}
    button,select{font-size:13px;padding:5px 7px}article{padding:10px}p{font-size:13px;min-height:3em}figcaption{font-size:12px}footer{gap:5px}}
  </style>
  <nav aria-label="눈 표정">${expressions.map(([name],i)=>`<button type="button" aria-pressed="${!i}"><svg aria-hidden="true" viewBox="-20 -10 40 20"><g transform="translate(-9 0)">${glyph(i,false)}</g><g transform="translate(9 0) scale(-1 1)">${glyph(i,true)}</g></svg>${name}</button>`).join('')}</nav>
  <section><div class="stage silent"></div><article>
  <header><label><input type="checkbox">입 표시</label><select aria-label="표시 크기"><option value="normal">전체 보기</option><option value="zoom">얼굴 확대</option><option value="small">축소 · 65.52px</option></select></header>
  <p></p><div class="time"><strong></strong><output></output></div>
  <input type="range" aria-label="표정 전환 시점" min="0" max="1200" value="0" step="10">
  <footer><button class="play">재생</button><button class="reset">기본 눈</button><button class="slow" aria-pressed="false">0.5배속</button></footer>
  </article></section>`;
  const q=s=>root.querySelector(s),stage=q('.stage'),play=q('.play'),slow=q('.slow'),clock=q('input[type=range]');
  const buttons=Array.from(root.querySelectorAll('nav button'));
  const set=(el,obj)=>{for(const k in obj)el.setAttribute(k,obj[k])};
  const actors=models.map(model=>{
    const {id}=model,actor=create(model),svg=actor.svg;
    const fig=document.createElement('figure');
    fig.innerHTML=`<figcaption>${model.name}</figcaption>`;fig.prepend(svg);stage.append(fig);
    svg.setAttribute('viewBox','-5 0 110 103');
    window.makeMaterial(actor,id,smooth,set,'eyes-'+id)(0,0,0,1,.65,true,2);
    const {ink,eye:[gap,y,w,h,tilt]}=starLightProfiles[id];
    const base=Array.from(svg.querySelectorAll('.eye'));
    const face=svg.querySelector('.face');
    face.insertAdjacentHTML('beforeend',`<g class="symbols" color="${ink}"><g/><g/></g>`);
    face.insertAdjacentHTML('beforeend',`<g class="blink" color="${ink}">${[-1,1].map(sign=>`<g transform="translate(${50+sign*gap} ${y})">${line('M-2.8 0 Q0 .8 2.8 0',1.8)}</g>`).join('')}</g>`);
    const lid=face.querySelector('.blink');
    const targets=Array.from(face.querySelector('.symbols').children);
    const speed=actor.rate,delay=actor.delay;
    function prepare(n){
      targets.forEach((el,i)=>{el.innerHTML=glyph(n,!!i,w,h)});
    }
    function draw(n,t){
      const elapsed=(t-delay)*speed*(n===9?.68:1);
      const lift=smooth((elapsed-110)/215);
      const blink=smooth(elapsed/110);
      const rebound=Math.sin(Math.PI*smooth((elapsed-245)/185));
      const beat=n===4?Math.sin(Math.PI*smooth((elapsed-355)/245)):0;
      const shut=n===0?Math.sin(Math.PI*smooth(elapsed/270)):blink;
      lid.setAttribute('opacity',shut*(1-(n?lift:0)));
      base.forEach((eye,i)=>{
        const sign=i?1:-1,x=50+sign*gap;
        const widen=n===11?.18*Math.sin(Math.PI*smooth(elapsed/85)):0;
        set(eye,{opacity:1-shut,transform:`translate(${x} ${y}) scale(1 ${1-shut*.92+widen}) rotate(${-sign*tilt}) translate(${-x} ${-y})`});
        const turn=n===10?145*(1-smooth((elapsed-100)/485)):0;
        const scale=(.8+.2*lift+.09*rebound+.16*beat)*(id==='night'?.89:1);
        const dx=n===1?1.7*smooth((elapsed-235)/195):0;
        set(targets[i],{opacity:n?lift:0,transform:`translate(${x+dx} ${y+(n===9?1.7*lift:0)}) rotate(${turn-sign*tilt*.33}) scale(${-sign*scale} ${scale*(.14+.86*lift)})`});
      });
    }
    return {id,svg,prepare,draw};
  });
  let selected=0,pinned=0,t=0,frame=0,last=0,speed=1;
  function draw(ms){
    t=Math.min(1200,ms);clock.value=t;
    actors.forEach(a=>a.draw(selected,t));
    q('output').textContent=(t/1000).toFixed(2)+' / 1.20초';
    clock.setAttribute('aria-valuetext',(t/1000).toFixed(2)+'초');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent=t===1200?'다시 재생':t?'이어서 재생':'재생';
  }
  function tick(now){
    draw(t+Math.max(0,now-last)*speed);last=now;
    if(t<1200)frame=requestAnimationFrame(tick);else stop();
  }
  function start(){
    stop();if(reduced.matches){draw(1200);return}
    if(t===1200)draw(0);
    last=performance.now();frame=requestAnimationFrame(tick);play.textContent='일시정지';
  }
  function show(n,animate){
    stop();selected=n;
    actors.forEach(a=>a.prepare(n));
    buttons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(n===i)));
    q('p').textContent=expressions[n][1];
    q('strong').textContent=expressions[n][0]+(reduced.matches?' · 동작 줄이기':'');
    draw(animate?0:n?1200:0);
    if(animate)start();else stop();
  }
  buttons.forEach((btn,i)=>{
    btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&selected!==i)show(i,true)};
    btn.onclick=()=>{pinned=i;if(selected!==i||!frame)show(i,true)};
  });
  q('nav').onpointerleave=e=>{if(e.pointerType==='mouse'&&selected!==pinned)show(pinned,false)};
  q('.reset').onclick=()=>{pinned=0;show(0,false)};
  play.onclick=()=>frame?stop():start();
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  clock.oninput=()=>{draw(+clock.value);stop()};
  q('header input').onchange=e=>stage.classList.toggle('silent',!e.target.checked);
  q('select').onchange=e=>{
    const view=e.target.value;
    stage.classList.toggle('zoom',view==='zoom');stage.classList.toggle('small',view==='small');
    for(const {svg,id} of actors)svg.setAttribute('viewBox',view==='zoom'?(id==='night'?'22 41 38 38':'27 29 46 46'):view==='small'?'0 0 100 100':'-5 0 110 103');
  };
  function mode(){clock.disabled=play.disabled=slow.disabled=reduced.matches;show(pinned,false)}
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  mode();
};
