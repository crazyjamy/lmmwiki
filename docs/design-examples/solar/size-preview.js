// 화면과 레벨을 바꿀 때 재생 시점은 유지하고 측정한 SVG의 CSS 크기만 적용한다.
window.mountSolarSizes=(root,scenes,reduced,create)=>{
  const one=selector=>root.querySelector(selector);
  const places={dock:'교감 패널',room:'은하계',catalog:'별 도감',detail:'별 상세'};
  const moments={happy:550,angry:550,sad:1000,surprise:440,love:640};
  const css=document.createElement('style');
  css.textContent=`
    .filters{display:flex;align-items:end;gap:12px;margin-bottom:12px}
    label{flex:1;min-width:0;font-size:13px;color:#bad0e6}
    select{font:inherit;font-size:14px;display:block;margin-top:4px;min-height:44px;width:100%;padding:6px 8px;
      border:1px solid #44566b;color:#edf5ff;background:#202833;border-radius:10px}
    .samples{grid-template-columns:repeat(4,minmax(0,1fr));background:#171d26}
    .samples div{padding:14px 0 12px;min-width:0}
    .samples div+div{color:#c6d3e3}
    .art{display:grid;place-items:center;height:152px}
    .samples svg{flex:none;max-width:none;margin:0}
    .samples small{display:block;color:#b3c6dc;font-weight:400;font-size:12px;font-variant-numeric:tabular-nums}
    .samples b{font-weight:600;color:#b1d6ff}
    .panel p{font-size:13px;margin:10px 0 0;min-height:0;color:#bfcddd}
    .panel .buttons{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
    .buttons button{padding:5px 2px}
    @container(max-width:640px){
      .samples{grid-template-columns:1fr 1fr}
      .samples div:nth-child(3){border-left:none}
      .samples div:nth-child(n+3){border-top:1px solid #354251}
      .samples div:nth-child(-n+2) .art{height:90px}
      .samples div{padding:8px 0}
      .samples small{font-size:11px}
      .panel .buttons{grid-template-columns:1fr 1fr}
    }
    @container(max-width:260px){.samples{grid-template-columns:1fr}.filters{display:grid}}
  `;
  root.append(css);
  const filters=document.createElement('div');
  filters.className='filters';
  filters.innerHTML=`<label>게임 화면 크기<select class="device">${Object.keys(window.solarSizes).map(k=>`<option>${k}</option>`).join('')}</select></label>
    <label>성장 단계<select class="level">${[1,2,3,4,5,6].map(n=>`<option value="${n}">Lv.${n}</option>`).join('')}</select></label>`;
  one('nav').before(filters);
  const device=one('.device'),level=one('.level');
  device.value='390×844';level.value='5';
  const panel=one('.panel'),stage=one('.pair'),range=one('input'),play=one('.play'),slow=one('.slow');
  stage.classList.add('samples');
  const keys=Object.keys(places);
  stage.innerHTML=keys.map(key=>`<div data-place="${key}">${places[key]}<span class="art"></span><small></small></div>`).join('');
  const note=one('p');
  panel.append(note);
  note.textContent='수치는 기본 자세의 몸통 폭과 SVG 폭이에요. 화면별 크기만 적용한 위키 시안입니다. 브라우저 배율 100%에서 비교하세요.';
  const buttons=play.parentElement;
  buttons.className='buttons';
  const peak=document.createElement('button');
  peak.textContent='대표 순간';slow.before(peak);
  let id='happy',actors=[],time=0,duration=3000,frame=0,last=0,speed=1;
  const choices=new Map();
  function render(t){
    time=Math.max(0,Math.min(t,duration));
    for(const actor of actors)actor.draw(time);
    range.value=time;
    const status=!time?'기본 얼굴':reduced.matches?'정지 표정':scenes[id][0]+' · Lv.'+level.value;
    one('strong').textContent=status;
    one('output').textContent=(time/1000).toFixed(2)+' / '+(duration/1000).toFixed(2)+'초';
    range.setAttribute('aria-valuetext',status+' '+(time/1000).toFixed(2)+'초');
  }
  function resize(){
    const row=window.solarSizes[device.value][Number(level.value)-1];
    actors.forEach(({svg},i)=>{
      const [w,h,bodyWidth]=row[keys[i]];
      svg.style.width=w+'px';svg.style.height=h+'px';
      one('[data-place='+keys[i]+'] small').innerHTML=`<b>몸통 ${+bodyWidth.toFixed(1)}px</b><br>SVG ${+w.toFixed(2)}px`;
    });
  }
  function rebuild(){
    const rank=Number(level.value);
    range.max=duration=rank===6?3750:3000;
    actors=keys.map(key=>{
      const actor=create(rank,id,'sample-'+key+'-');
      actor.svg.setAttribute('viewBox','0 0 100 100');
      one('[data-place='+key+'] .art').replaceChildren(actor.svg);
      return actor;
    });
    choices.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===id)));
    resize();render(time);
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=reduced.matches?'표정 보기':time===duration?'다시 재생':time?'이어서 재생':'재생';
  }
  function tick(now){
    render(time+Math.max(0,now-last)*speed);last=now;
    if(time<duration)frame=requestAnimationFrame(tick);else stop();
  }
  function start(){
    stop();
    if(reduced.matches){render(duration);return}
    if(time===duration)render(0);
    last=performance.now();play.textContent='일시정지';frame=requestAnimationFrame(tick);
  }
  for(const [key,[label]] of Object.entries(scenes)){
    const btn=document.createElement('button');
    btn.textContent=label;
    const select=()=>{stop();time=0;id=key;rebuild();start()};
    btn.onpointerenter=e=>{if(e.pointerType==='mouse')select()};
    btn.onclick=select;
    choices.set(key,btn);one('nav').append(btn);
  }
  level.onchange=()=>{rebuild();if(!frame)stop()};
  device.onchange=resize;
  range.oninput=()=>{render(Number(range.value));stop()};
  play.onclick=()=>frame?stop():start();
  one('.reset').onclick=()=>{render(0);stop()};
  peak.onclick=()=>{render(moments[id]*(level.value==='6'?1.25:1));stop()};
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  function mode(){
    peak.disabled=slow.disabled=range.disabled=reduced.matches;
    render(reduced.matches?duration:0);stop();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  reduced.addEventListener('change',mode);
  rebuild();mode();
};
