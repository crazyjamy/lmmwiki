// 3-20 · 배경 한 장에만 고정 블러를 주고 선택과 복귀 때 불투명도만 바꾼다.
window.mountStarFocus=(root,scenes,reduced,create,smooth)=>{
  const age=root.host.localName==='star-age';
  const living=root.host.localName==='star-rest';
  const rest=living?{}:null;
  const reply=living||age||root.host.localName==='star-reply';
  let level=5;
  const pace=()=>level===6?1.25:1;
  const direct=reply||root.host.localName==='star-touch';
  let personal=reply;
  const {profiles,positions,path}=window.starLiftMotion;
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const base=new URL('.',Array.from(document.scripts).find(s=>s.src.endsWith('/focus.js')).src);
  const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s));
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#eef4ff;font:14px/1.5 system-ui,sans-serif}
    *{box-sizing:border-box}
    section{display:grid;grid-template-columns:390px 1fr;overflow:hidden;border:1px solid #33425a;border-radius:20px;background:#121c2c}
    .viewport{position:relative;width:100%;aspect-ratio:390/450;overflow:hidden;align-self:center}
    .sky{width:390px;height:450px;position:absolute;transform-origin:0 0;overflow:hidden;background:#10151e 0 -320px;isolation:isolate}
    .fog{position:absolute;inset:-8px;background:inherit;background-position:8px -312px;pointer-events:none;mask-image:linear-gradient(transparent 45px,#000 95px,#000 398px,transparent 407px)}
    .prizes{position:absolute;inset:0;pointer-events:none;background:var(--rewards) 0 -320px;clip-path:var(--mask)}
    .hit{position:absolute;transform:translate(-50%,-50%);min-width:44px;min-height:44px;border:1px dashed #ffe4a7;border-radius:50%;background:transparent;touch-action:manipulation;padding:0}
    .hit:focus-visible{outline:2px solid #fff;outline-offset:3px}
    .hit[aria-disabled=true]{border-color:transparent;cursor:default}
    .viewport:has(.sky[data-state=sample]) .hit{border-color:transparent}
    .scrub{width:100%;height:28px}
    .status{border-top:1px solid #354359;padding-top:15px}
    .hint{margin:4px 0 0;color:#c0cee2;min-height:3em;word-break:keep-all}
    .income{position:absolute;left:171px;top:13px;width:44px;height:44px;display:grid;place-items:center;font-size:11px;color:#f8e1ae;background:#20252b}
    .act{background:#ffde93;color:#362416;font-weight:700}
    .act[aria-disabled=true]{opacity:.68;cursor:default}
    .tools{position:absolute;inset:0;background:inherit;pointer-events:none}
    .tools{clip-path:inset(399px 239px 3px 10px round 16px)}
    .panel{position:absolute;left:12px;top:286px;height:113px;width:366px;border-radius:22px;background-position:-12px -606px;pointer-events:none}
    .identity{position:absolute;left:12px;top:11px;width:155px;height:54px;background:#20252b;padding:2px 5px}
    .identity b{font-size:17px}.identity span{margin-left:8px;font-size:11px;vertical-align:2px;background:#2d343e;padding:3px 6px;border-radius:6px}
    .identity small{display:block;color:#b4beca;font-size:12px;margin-top:3px}
    .portrait .identity{padding-left:44px}
    svg{position:absolute;display:block;overflow:visible;pointer-events:none}
    .glint{visibility:hidden}
    aside{padding:19px;display:grid;gap:13px;align-content:center;min-width:0}
    .row,nav{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
    button,select{color:inherit;background:#202e44;border:1px solid #435471;min-height:44px;font:inherit;padding:4px 8px;border-radius:11px;cursor:pointer;flex:1;white-space:nowrap}
    button[aria-pressed=true]{background:#c1dcff;color:#162338}
    .play{background:#ffde93;color:#362416;font-weight:700}
    label{display:flex;align-items:center;gap:7px;min-height:44px;margin-left:auto}
    input{accent-color:#ffd989;margin:0;cursor:pointer}
    input[type=checkbox]{width:18px;height:18px}
    .time{width:100%;height:32px}
    small{color:#b8c7df}
    output{font-variant-numeric:tabular-nums;color:#ffdf97;margin-left:auto}
    .ages{background:#111c30;border:1px solid #354565;border-radius:17px;padding:12px}
    .series{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0}
    .series button{overflow:hidden;background:radial-gradient(ellipse at bottom,#2a2b50,#101a2c 78%);padding:10px 2px}
    .series button:hover,.series button:focus-visible{border-color:#ffde93}
    .series svg{display:block;position:static;width:100%;max-width:150px;margin:5px auto}
    .clock{width:100%;height:38px}
    .ages output{min-width:86px;color:#ffdf97;text-align:right}
    .ages .run{background:#ffde93;color:#30230f;font-weight:650}
    .returnBoard{margin-bottom:8px;width:100%}
    .series b{font-size:13px}
    .series small{position:relative;z-index:1;text-shadow:0 1px 3px #0e1731}
    .stagenote{position:absolute;left:17px;top:62px;width:332px;height:38px;display:grid;align-content:center;border-radius:10px;background:#161b20;color:#c8d6e8;padding:0 11px;font-size:12px}
    [hidden]{display:none!important}
    @container(max-width:728px){section{grid-template-columns:minmax(0,1fr);max-width:390px;margin:auto}aside{padding:12px;gap:8px}button,select{font-size:13px;padding:4px 6px}}
  </style>
  ${age?'<div class="ages"></div><button hidden class="returnBoard">← 여섯 단계 비교</button>':''}
  <section><div class="viewport"><div class="sky">
    <div class="prizes"></div><div class="fog"></div><div class="tools"></div>
    <div class="panel">${age?'<div class="stagenote"></div>':''}<span class="income">31 골드</span><div class="identity"><b></b><span>Lv.5</span><small>별 · 보통</small></div></div>
  </div>${direct?'<button class="hit"></button>':''}</div>
  <aside>
    <div class="row"><select aria-label="선택한 별">${models.map(m=>`<option>${m.name}</option>`).join('')}</select>
    <select class="count" aria-label="배치 수">${[9,24,50].map(n=>`<option value="${n}">${n}마리</option>`).join('')}</select></div>
    ${age?`<select class="level" aria-label="성장 단계">${solarStages.map(s=>`<option>${s.name}</option>`).join('')}</select>`:''}
    ${living?`<div class="row"><b>자연 행동</b><span class="watch" style="margin-left:auto;color:#ffdf97"></span></div>
    <div class="row"><button class="next">다음 행동</button><button class="pause">잠시 멈춤</button></div>
    <button class="preview">답례와 여운 보기</button>`:''}
    ${reply&&!living?`<div class="row" ${age?'hidden':''}><button class="original" aria-pressed="false">3-21 기존</button><button class="personal" aria-pressed="true">성격별</button></div>
    <div><div class="row"><button class="preview">답례만 보기</button><output class="stamp"></output></div>
    <input aria-label="답례 시점" type="range" min="0" max="2200" class="scrub" value="0"></div>`:''}
    <div><div class="row"><b>배경 흐림</b><label ${direct?'hidden':''}><input type="checkbox" class="portraitCheck">패널 초상</label></div>
    <div class="row blur"><button value="0">끄기</button><button value="1.5" aria-pressed="true">약하게</button><button value="3">강하게</button></div></div>
    ${direct?'<div class="status" aria-live="polite"><b></b><p class="hint"></p></div><div class="row"><button class="act"></button><button class="back">처음으로</button></div>':''}
    <div ${direct?'hidden':''}><div class="row"><b class="phase"></b><output></output></div>
    <input type="range" class="time" min="0" max="6000" aria-label="교감 시점">
    <nav>${['호기심','인사','교감','복귀'].map(s=>`<button>${s}</button>`).join('')}</nav></div>
    <div class="row" ${direct?'hidden':''}><button class="play">처음부터 재생</button><button class="reset">기본 위치</button></div>
    <small>공개 67 배경 · 주변 별과 게임 버튼은 정지 화면이에요.</small>
  </aside></section>`;
  const sky=q('.sky'),fog=q('.fog'),panel=q('.panel'),range=q('.time'),play=q('.play');
  const phases=all('nav button');
  let n,model,key,actors=[],frame=0,time=1450,blur=1.5;
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=time===0||time===6000?'처음부터 재생':'이어서 재생';
  }
  function artwork(mood){
    key=mood;
    actors.forEach(a=>a.svg.remove());
    actors=[positions[n]];
    if(q('.portraitCheck').checked)actors.push([17,18,34]);
    panel.classList.toggle('portrait',actors.length===2);
    actors=actors.map(([x,y,w],i)=>{
      const uid=(living?'rest-':age?'age-room-':reply?'reply-':direct?'touch-':'focus-')+i+'-',small=w<=34;
      const actor=level<5?ageResponse(model,level,uid,smooth,n,key):create({...model,rest,smallFace:small,reply:personal?n:0},key,uid);
      const svg=actor.svg;
      svg.setAttribute('viewBox','0 0 100 100');
      svg.style.cssText=`left:${x}px;top:${i?y:y-320}px;width:${w}px;height:${w}px`;
      if(i)panel.append(svg);else panel.before(svg);
      if(level<5)return actor;
      const options={glow:{checked:true},symbol:{checked:!personal||key!=='love'||model.id==='crumb'||model.id==='dew'}};
      connectStarReaction(actor,model.id,key,options,smooth,uid+'finish',level===6);
      if(small)correctSmallStar(actor,model.id,uid,options,key,smooth);
      return actor;
    });
  }
  function draw(ms,quiet=false){
    time=Math.min(6000,Math.max(0,Math.round(ms)));
    const [up,down]=n===50?[520,420]:profiles[model.id];
    const mood=quiet||time<3000?'happy':'love';
    if(key!==mood)artwork(mood);
    const phase=time<350?0:time<3000?1:time<5200?2:3;
    const still=reduced.matches;
    const u=still?Number(phase===1||phase===2):smooth((time-350)/up)-smooth((time-5200)/down);
    const t=quiet||time===6000?0:time%3000;
    if(rest?.from){
      // 반응이 시작되기 전의 짧은 대기 구간 안에서 이전 자세를 푼다.
      const a=rest.from,k=1-smooth(time/actors[0].delay);
      rest.pose={...a,scale:1+(a.scale-1)*k,look:a.look.map(v=>v*k),
        lids:a.lids.map((v,i)=>model.id==='night'||(model.id==='mint'&&i)?1:v*k)};
      for(const field of ['x','y','angle','tip','smile'])rest.pose[field]*=k;
      if(!k)rest.from=rest.pose=null;
    }
    for(const actor of actors){
      if(reply&&level>=5&&still&&u&&key==='love'){
        // 동작 줄이기에서는 별의 대표 자세 한 장만 표시한다.
        actor.render(actor.delay+starReplies[model.id][1]/actor.rate,false);
      }else actor.render(still?(u?3000:0):t,still);
    }
    if(reply&&!living){
      const stamp=Math.round(Math.max(0,Math.min(2200,time-3000))*pace());
      q('.scrub').max=2200*pace();
      q('.scrub').value=stamp;
      q('.stamp').textContent=still?'정지 자세':(stamp/1000).toFixed(2)+' / '+(2.2*pace()).toFixed(2)+'초';
    }
    const field=actors[0].svg;
    // 밀집 장면의 초상을 뺀 경우에만 28.56px에서 34px로 넓힌다.
    field.style.transformOrigin=n===50?'50% 100%':'50% 50%';
    field.style.transform=n===50&&actors.length===1
      ? `scale(${1+u*(34/positions[n][2]-1)})` : path(n,u,model.id,level>=5);
    const a=smooth((u-.66)/.34);
    panel.style.opacity=a;panel.style.transform=`translateY(${(1-a)*10}px)`;
    fog.dataset.amount=u;fog.style.opacity=blur?u:0;
    // 먼저 보상을 감추고 나서 이동한다. 복귀를 마쳐야 다시 나타난다.
    const hidden=still?u:smooth(time/240)-smooth((time-5800)/200);
    q('.prizes').style.opacity=1-hidden;
    if(direct){
      const [x,y,w]=positions[n];
      const hit=q('.hit'),left=x+w/2-(n===9?41*u:0),top=y+w/2-320-(n===9?96:n===24?16:3)*u;
      hit.style.left=left/390*100+'%';hit.style.top=u===1?`min(${top/450*100}%, calc(63% - max(22px, ${(w+10)/9}%)))`:top/450*100+'%';
      hit.style.width=(w+10)/390*100+'%';hit.style.height=(w+10)/450*100+'%';
      return;
    }
    range.value=time;
    phases.forEach((b,i)=>b.setAttribute('aria-pressed',String(time>0&&time<6000&&phase===i)));
    q('.phase').textContent=time===0||time===6000?'기본 위치':phases[phase].textContent;
    q('output').textContent=(time/1000).toFixed(2)+' / 6초';
  }
  function scene(){
    n=+q('.count').value;model=models[q('section select').selectedIndex];
    sky.style.backgroundImage='url("'+new URL('s321-'+n+'-0.png',base)+'")';
    panel.style.backgroundImage='url("'+new URL('s317-'+n+'-1.png',base)+'")';
    q('.identity b').textContent=model.name;
    if(age){
      q('.identity span').textContent='Lv.'+level;
      q('.identity small').textContent=solarStages[level-1].name.slice(5);

    }
    // 원래 보상 그림만 잘라 배경에 둔다. 선택한 별과 패널은 항상 이보다 앞에 있다.
    const prizes=n===9?[[226,613],[281,665],[109,519],[140,330],[359,608],[265,547],[140,649],[78,657],[66,601]]:[[163,388],[227,388]];

    const radius=n===9?14:20;
    const circles=prizes.map(([x,y])=>`M${x-radius} ${y-320}a${radius} ${radius} 0 1 0 ${radius*2} 0a${radius} ${radius} 0 1 0 ${-radius*2} 0Z`);
    const rewards=q('.prizes');
    rewards.style.setProperty('--mask','path("'+circles.join(' ')+'")');
    rewards.style.setProperty('--rewards','url("'+new URL('s318-'+n+'-0.png',base)+'")');
    key=null;draw(time);
  }
  function setBlur(value){
    blur=value;fog.style.filter=value?'blur('+value+'px) brightness(.84)':'none';
    all('.blur button').forEach(b=>b.setAttribute('aria-pressed',String(+b.value===blur)));
    fog.hidden=!value;fog.style.opacity=value?Number(fog.dataset.amount||0):0;
  }
  all('.blur button').forEach(b=>b.onclick=()=>setBlur(+b.value));
  function resizeSky(){
    const width=q('.viewport').clientWidth;
    if(width)sky.style.transform='scale('+width/390+')';
  }
  new ResizeObserver(resizeSky).observe(q('.viewport'));
  if(direct){
    const hit=q('.hit'),act=q('.act');
    let state,wait;
    function status(next,title,hint,label,locked=false){
      state=next;sky.dataset.state=next;
      if(age)q('.stagenote').textContent=({invite:'별을 한 번 더 눌러 주세요.',reply:'손길에 답하고 있어요.',sample:'재생 막대를 움직여 자세를 비교하세요.',return:'원래 자리로 돌아가요.'})[next]||'별과 눈을 맞춰 보세요.';
      q('.status b').textContent=title;q('.hint').textContent=hint;
      act.textContent=label;hit.setAttribute('aria-label',model.name+' · '+label);
      for(const b of [hit,act])b.setAttribute('aria-disabled',String(locked));
    }
    const idle=living?makeRestLoop(root,reduced,smooth,pose=>{
      rest.pose=pose;
      actors[0].render(0,false);
    }):null;
    function cancel(){
      cancelAnimationFrame(frame);clearTimeout(wait);
      idle?.stop();
      if(rest)rest.from=rest.pose=null;
    }
    function reset(linger=false){
      cancel();sky.dataset.reduced=String(reduced.matches);time=0;scene();
      if(reply&&!living)q('.scrub').disabled=reduced.matches;
      status('ready',model.name+'의 첫인사',age?ageHint(model.id,level):personal?starReplies[model.id][0]:'점선 안의 별을 누르면 동전과 반짝이가 잠시 사라져요.','인사하기');
      idle?.start(model.id,n,linger===true);
    }
    function animate(from,to,duration,done,quiet=false){
      const start=performance.now();
      function tick(now){
        const u=Math.min(1,Math.max(0,(now-start)/duration));
        draw(from+(to-from)*u,quiet);
        if(u<1)frame=requestAnimationFrame(tick);else done();
      }
      tick(start);
    }
    function finish(){
      status('return','다시 제자리로','돌아오면 동전과 반짝이가 다시 보여요.','복귀 중',true);
      if(reduced.matches)reset();else animate(5200,6000,800,reset,true);
    }
    function invite(){
      status('invite','한 번 더 만져 주세요','2.6초 안에 같은 별을 누르면 답해요. 기다리면 조용히 돌아가요.','한 번 더');
      wait=setTimeout(()=>{cancel();finish()},2600);
    }
    function respond(){
      status('reply',model.name+'의 답례',age?ageHint(model.id,level):personal?starReplies[model.id][0]:'애정 표현이 끝나면 원래 자리로 돌아가요.','교감 중',true);
      if(reduced.matches){draw(3800);wait=setTimeout(reset,850)}
      else animate(3000,6000,3000*pace(),()=>reset(true));
    }
    function press(){
      if(state==='sample'){respond();return}
      if(state==='ready'){
        const previous=rest?.pose;
        cancel();
        if(rest)rest.from=previous;
        status('greet','반가워요','인사를 마치면 한 번 더 누를 수 있어요.','인사 중',true);
        if(reduced.matches){draw(1450);invite()}
        else animate(0,1450,1450,()=>{invite();animate(1450,2999,1549,()=>{})});
      }else if(state==='invite'){
        cancel();respond();
      }
    }
    if(reply&&!living){
      function freeze(ms){
        cancel();draw(3000+ms/pace());
        status('sample',model.name+'의 답례',age?ageHint(model.id,level):personal?starReplies[model.id][0]:'기존 하트 눈과 두 번의 박동을 살펴보세요.','다시 보기');
      }
      q('.scrub').oninput=e=>freeze(+e.target.value);
      q('.preview').onclick=()=>{cancel();respond()};
      for(const button of all('.original,.personal'))button.onclick=()=>{
        personal=button===q('.personal');
        for(const b of all('.original,.personal'))b.setAttribute('aria-pressed',String(b===button));
        key=null;
        if(state==='sample'||state==='reply')freeze(+q('.scrub').value);
        else if(state==='ready')freeze(Math.round(actors[0].delay+starReplies[model.id][1]/actors[0].rate));
        else if(state==='return')reset();
        else draw(time);
      };
    }
    if(living)q('.preview').onclick=()=>{cancel();respond()};
    hit.onclick=act.onclick=press;
    q('.back').onclick=reset;
    for(const el of all('select'))el.onchange=reset;
    if(age){
      const stage=q('.level'),back=q('.returnBoard');
      const showBoard=mountAgeBoard(root,models,reduced,create,smooth,(i,next)=>{
        showBoard(null);back.hidden=false;resizeSky();
        q('section select').selectedIndex=i;level=next;stage.selectedIndex=level-1;reset();
        q('.preview').focus({preventScroll:true});
      });
      stage.onchange=()=>{
        const at=state==='sample'?+q('.scrub').value:null;
        level=stage.selectedIndex+1;reset();
        if(at!==null){
          q('.scrub').value=Math.min(at,2200*pace());
          q('.scrub').dispatchEvent(new Event('input'));
        }
      };
      back.onclick=()=>{reset();back.hidden=true;showBoard(q('section select').selectedIndex);q('.ages select').focus({preventScroll:true})};
      showBoard(0);
    }
    document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
    reduced.addEventListener('change',reset);
    reset();setBlur(blur);return;
  }
  for(const el of all('select'))el.onchange=scene;
  q('.portraitCheck').onchange=()=>{key=null;draw(time)};
  function seek(t){draw(t);stop()}
  phases.forEach((b,i)=>b.onclick=()=>{
    const {delay,rate}=actors[0];
    seek([Math.min(340,delay+110/rate),Math.max(350+profiles[model.id][0],delay+640/rate),3000+delay+645/rate,5200+(n===50?420:profiles[model.id][1])*.5][i]);
  });
  range.oninput=()=>seek(+range.value);
  q('.reset').onclick=()=>seek(0);
  play.onclick=()=>{
    if(frame){stop();return}
    if(time===6000||play.textContent==='처음부터 재생')draw(0);
    const start=performance.now()-time;
    play.textContent='일시정지';
    function tick(now){
      draw(now-start);
      if(time<6000)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  function mode(){
    stop();range.disabled=play.hidden=reduced.matches;
    draw(time);play.textContent='처음부터 재생';
  }
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  scene();setBlur(blur);mode();
};
