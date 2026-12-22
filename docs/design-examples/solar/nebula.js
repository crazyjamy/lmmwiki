// 위키 전용. 기기 시각과 무관하게 선택한 빛과 거리, 재생 위치에서 장면을 그린다.
window.mountNebula=(root,models,reduced,smooth,create)=>{
  const clouds=[
    ['금빛','#ffdb87','#ec815a',1],['은빛','#e5ecff','#a89cff',.74],
    ['그늘','#a79fef','#494391',.22],['장밋빛','#ffc1dd','#dd73bc',.82],
    ['살구빛','#ffb392','#ff777b',.9],['푸른빛','#80e7ff','#557fff',.78]
  ];
  // 선호 성운, 반응 시작, 몸을 기울이는 데 걸리는 시간, 고유 행동
  const traits={
    crumb:[0,.15,.96,'빛을 따라가며 눈을 감아요.'],
    mint:[1,.08,.68,'갸웃하며 한쪽 눈을 찡긋해요.'],
    soot:[2,.36,1.45,'그늘에서 몸을 펴고 쉬어요.'],
    pink:[3,.25,1.18,'살짝 고개를 들고 모서리를 펼쳐요.'],
    dew:[4,.21,1.04,'물방울 끝이 빛을 따라 기울어요.'],
    night:[5,.48,1.62,'눈을 감은 채 천천히 방향을 바꿔요.']
  };
  const q=s=>root.querySelector(s);
  const set=(node,attrs)=>{for(const k in attrs)node.setAttribute(k,attrs[k])};
  const choices=models.map(m=>`<option value="${m.id}">${m.name}</option>`).join('');
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#edf3ff;font:14px/1.5 system-ui,sans-serif}
    *{box-sizing:border-box}
    button,select{font:inherit;color:inherit;cursor:pointer;min-height:44px;min-width:0;padding:5px 10px;background:#222d40;border:1px solid #44546f;border-radius:11px}
    button[aria-pressed=true]{background:#38445e;border-color:#b9dafc}
    :focus-visible{outline:2px solid #b3dbff;outline-offset:2px}
    .clouds,.pair,.sliders{display:grid;gap:7px;grid-template-columns:repeat(6,minmax(0,1fr))}
    .clouds button{padding:4px 1px;font-size:13px}
    i{display:inline-block;vertical-align:-1px;width:11px;height:11px;border-radius:50%;margin-right:6px}
    .sky{position:relative;isolation:isolate;overflow:hidden;border:1px solid #374466;border-radius:18px;margin-top:12px;height:clamp(185px,41cqi,320px);background:radial-gradient(ellipse at 75% 126%,#282651,transparent 66%),#0a1027}
    .veil,.stars,.spill{position:absolute;inset:0;pointer-events:none}
    .veil{background:radial-gradient(ellipse 60% 95% at var(--x) -8%,var(--lit),transparent 80%),radial-gradient(ellipse 100% 45% at var(--x) 26%,var(--mist),transparent),radial-gradient(ellipse at 45% 114%,var(--mist),transparent 48%)}
    .veil::after{content:'';position:absolute;inset:-40%;transform:rotate(-16deg);background:radial-gradient(ellipse 52% 14% at 50% 46%,#cdb4ff73,transparent),radial-gradient(ellipse 44% 8% at 55% 54%,#7b7eff69,transparent)}
    .stars{opacity:.84}
    .spill{background:radial-gradient(ellipse 22% 39% at 50% 58%,var(--blend),transparent)}
    .sky svg{position:absolute;top:53%;width:33%;overflow:visible;transform:translate(-50%,-50%)}
    .glint{display:none}
    .pair,.sliders{grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
    .pair section{min-width:0}
    .pair label{display:flex;align-items:center;gap:8px}
    select{flex:1}
    small{font-size:12px;color:#bbd8fd}
    p{font-size:13px;margin:5px 0 0;color:#c6d6ed;word-break:keep-all}
    .settings{padding:12px 14px;background:#182235;border:1px solid #354562;border-radius:15px}
    .sliders{grid-template-columns:repeat(3,minmax(0,1fr));margin:0}
    output{float:right;color:#b3d6ff;font-variant-numeric:tabular-nums}
    input{margin:0;accent-color:#aed7ff;cursor:pointer}
    input[type=range]{display:block;width:100%;height:34px}
    .checks,.actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
    .checks{justify-content:space-between;border-bottom:1px solid #37475d;margin-bottom:10px}
    .checks label{min-height:44px;display:flex;align-items:center;gap:5px}
    input[type=checkbox]{width:17px;height:17px}
    .actions output{margin-left:auto}
    :disabled{opacity:.55;cursor:default}
    @container(max-width:560px){
      .clouds{grid-template-columns:repeat(3,1fr)}.sliders{grid-template-columns:1fr;gap:1px}
      .pair label{flex-direction:column;gap:3px}.pair select{width:100%}
      .checks,.actions{font-size:12px;gap:5px}
      .actions button{padding:4px 7px}.settings{padding:9px}.pair p{text-align:center}
    }
  </style>
  <div class="clouds" role="group" aria-label="성운의 빛">${clouds.map(([name,color],i)=>`<button value="${i}"><i style="background:${color}"></i>${name}</button>`).join('')}</div>
  <div class="sky"><div class="veil"></div><div class="stars"></div><div class="spill"></div></div>
  <div class="pair">${['왼쪽','오른쪽'].map(side=>`<section><label><select aria-label="${side} 별">${choices}</select><small></small></label><p></p></section>`).join('')}</div>
  <div class="settings"><div class="sliders">
    <label>빛의 방향<output></output><input class="dir" type="range" min="-100" max="100" value="-72"></label>
    <label>환경광 강도<output></output><input class="power" type="range" value="85"></label>
    <label>두 별의 거리<output></output><input class="gap" type="range" value="24"></label>
  </div><div class="checks">
    <label><input type="checkbox" class="env" checked>환경광</label>
    <label><input type="checkbox" class="own" checked>자체 발광</label>
    <label><input type="checkbox" class="mix" checked>이웃빛</label>
  </div><div class="actions"><button class="play">반응 재생</button><button class="peak">대표 순간</button><button class="reset">기본</button><output></output></div>
  <input type="range" class="time" min="0" max="6000" value="2400" aria-label="성운 반응 시점"></div>`;
  const sky=q('.sky'),veil=q('.veil'),spill=q('.spill'),time=q('.time'),play=q('.play');
  const env=q('.env'),own=q('.own'),mix=q('.mix'),dir=q('.dir'),power=q('.power'),gap=q('.gap');
  const selects=[...root.querySelectorAll('select')],buttons=[...root.querySelectorAll('.clouds button')];
  selects[1].value='soot';
  q('.stars').style.background=Array.from({length:96},(_,i)=>
    `radial-gradient(circle at ${(i*73.87)%100}% ${(i*i*12.43+13)%100}%,#fff${i%4?'7':'d'},transparent ${i%7?1:2}px)`).join(',');
  const clock=q('.actions output');
  let cloud=0,ms=2400,frame=0,actors=[];
  function mount(model,i){
    const id=model.id,prefix='nebula-'+i+'-',actor=create(prefix,model);
    const svg=actor.svg,find=s=>svg.querySelector(s);
    svg.setAttribute('viewBox','-10 -11 120 122');
    sky.append(svg);
    const paint=makeMaterial(actor,id,smooth,set,prefix+'finish');
    const surface=find('.surface'),spark=find('.specular'),shadow=find('ellipse');
    // 반사광을 무늬와 얼굴 아래에만 더한다. 기존 재질의 클리핑 경로를 공유한다.
    find('defs').insertAdjacentHTML('beforeend',`<linearGradient id="${prefix}ray" gradientUnits="userSpaceOnUse">
      <stop offset="0"/><stop offset=".41" stop-opacity="0"/><stop offset=".62" stop-color="#262047" stop-opacity="0"/><stop offset="1" stop-color="#151031" stop-opacity=".74"/></linearGradient>
      <radialGradient id="${prefix}near" cx="${i?'9':'91'}%" cy="55%" r="35%"><stop/><stop offset="1" stop-opacity="0"/></radialGradient>`);
    const ray=find('#'+prefix+'ray'),near=find('#'+prefix+'near');
    surface.insertAdjacentHTML('beforeend',`<rect class="ray" width="100" height="100" fill="url(#${prefix}ray)"/><rect class="near" width="100" height="100" fill="url(#${prefix}near)"/>`);
    const wash=find('.ray'),bounce=find('.near'),p=starIdleProfiles[id],prefs=traits[id];
    const section=selects[i].closest('section');
    section.querySelector('small').textContent=clouds[prefs[0]][0]+' 선호';
    const note=section.querySelector('p');
    const shade=find('.shade'),baseShade=find('#'+prefix+'finish-shade');
    const glow=starLightProfiles[id].edge;
    function light(color,other,d,intensity,nearby){
      ray.firstElementChild.setAttribute('stop-color',color);
      ray.children[1].setAttribute('stop-color',color);
      near.lastElementChild.setAttribute('stop-color',other);
      near.firstElementChild.setAttribute('stop-color',other);
      const rise=Math.sqrt(1-.72*d*d);
      set(ray,{x1:50+40*d,y1:50-40*rise,x2:50-40*d,y2:50+40*rise});
      wash.setAttribute('opacity',(id==='soot'||id==='night'?.49:.68)*intensity);
      bounce.setAttribute('opacity',.66*nearby);
      const text=!intensity?'성운 반응을 쉬어요.':prefs[0]===cloud?prefs[3]:
        id==='soot'&&intensity>.4?'빛을 피해 작게 웅크려요.':'빛이 오는 쪽을 가만히 살펴요.';
      if(note.textContent!==text)note.textContent=text;
    }
    function draw(t,d,intensity,distance){
      const [favorite,start,duration]=prefs;
      const pulse=(delay,len)=>smooth((t-delay)/len)-smooth((t-3.5)/2.35);
      const likes=cloud===favorite,avoid=id==='soot'&&!likes&&intensity>.4;
      const strength=Math.min(1,intensity*(likes&&id==='soot'?6:1.54))*(likes||avoid?1:.28);
      const act=pulse(start,duration)*strength,eyes=pulse(start*.5,duration*.67)*strength;
      const breath=reduced.matches?0:starBreath(((t+p.offset)%p.period)/p.period,smooth);
      const toward=avoid?-d:d;
      let x=0,y=-2*breath,angle=2*toward*act,scale=1+p.depth*breath,tip=0;
      let lids=[0,0];
      if(id==='crumb'){x=10*toward*act;y-=4*act;lids.fill(likes?act:0)}
      if(id==='mint'){angle=12*toward*act;lids[1]=1-((likes?.96:.4)*eyes*(1-smooth((t-.68)/.48)));y-=3*act}
      if(id==='soot'){x=avoid?12*toward*act:0;scale+=(avoid?-.115:.045)*act;lids.fill((likes?1:.54)*act);angle=6*toward*act}
      if(id==='pink'){scale-=.058*act;y-=5*act;angle=-3*d*act;lids.fill(.55*eyes)}
      if(id==='dew'){tip=5.4*d*act;angle=6*d*act;y-=3*act}
      if(id==='night'){angle=10*d*act;lids.fill(1-.62*eyes*(1-smooth((t-1.12)/.94)))}
      // 가까운 두 별이 서로의 얼굴을 가리지 않도록 안쪽 이동을 제한한다.
      if(i?x<0:x>0)x*=.19+.81*distance;
      const u=.42*toward*eyes;
      paint(u,-.18*eyes,t,1,.68,own.checked,2,{x,y,angle,scale,lids,look:[1.4*toward*eyes,-.8*eyes],breath,tip});
      set(shadow,{cx:50+x-13*d*intensity,cy:93+intensity*2});
      set(baseShade,{cx:.41+(.09+.29*d)*intensity,cy:.31-.07*intensity});
      if(intensity){
        shade.setAttribute('opacity',id==='pink'?.35:.62);
        const cx=(id==='night'?34:45)+d*(id==='night'?14:23);
        set(spark,{transform:`translate(${cx} ${31+3*Math.abs(d)}) rotate(${33*d})`});
      }
    }
    return {id,svg,glow,light,draw};
  }
  // 성운을 바꿀 때만 이전 색에서 출발한다. 반복 재생과 시간 탐색에는 선택한 색을 쓴다.
  let d,intensity,distance,shown=clouds[0],source=null;
  function blend(a,b,k){
    return '#'+[1,3,5].map(i=>{
      const channel=c=>parseInt(c.slice(i,i+2),16);
      return Math.round(channel(a)*(1-k)+channel(b)*k).toString(16).padStart(2,'0');
    }).join('');
  }
  function render(value){
    ms=Math.min(6000,value);
    for(const actor of actors)actor.draw(ms/1000,d,intensity,distance);
    time.value=Math.round(ms);
    clock.textContent=reduced.matches?(ms?'반응':'기본'):(ms/1000).toFixed(2)+'초';
  }
  function update(){
    const target=clouds[cloud];
    if(ms>=560||reduced.matches)source=null;
    const k=smooth(ms/560);
    shown=source?[target[0],blend(source[1],target[1],k),blend(source[2],target[2],k),source[3]*(1-k)+target[3]*k]:target;
    const [,color,mist,gain]=shown;
    d=+dir.value/100;intensity=env.checked?gain*power.value/100:0;distance=gap.value/100;
    for(const b of buttons)b.setAttribute('aria-pressed',String(+b.value===cloud));
    const position=d===0?'위':(d<0?'왼쪽 ':'오른쪽 ')+Math.abs(+dir.value);
    const outputs=[position,power.value+'%',gap.value+'%'];
    [dir,power,gap].forEach((el,i)=>el.previousElementSibling.textContent=outputs[i]);
    dir.setAttribute('aria-valuetext',position);
    dir.disabled=power.disabled=!env.checked;mix.disabled=!own.checked;
    const nearby=own.checked&&mix.checked?smooth(1-distance):0;
    veil.style.setProperty('--lit',color);veil.style.setProperty('--mist',mist);
    veil.style.setProperty('--x',50+52*d+'%');veil.style.opacity=.48*intensity;
    spill.style.setProperty('--blend','color-mix(in srgb,'+actors[0].glow+','+actors[1].glow+')');
    spill.style.opacity=.24*nearby;
    actors.forEach((a,i)=>{
      a.svg.style.left=50+(i?1:-1)*(15.4+15.6*distance)+'%';
      a.light(color,actors[1-i].glow,d,intensity,nearby);
    });
    render(ms);
  }
  function build(){
    actors.forEach(a=>a.svg.remove());
    actors=selects.map((s,i)=>mount(models.find(m=>m.id===s.value),i));
    update();
  }
  let resume=false;
  function stop(paused=false){
    cancelAnimationFrame(frame);frame=0;resume=paused;
    if(source&&!paused){source=null;update()}
    play.textContent=reduced.matches?'반응 보기':paused?'이어서 재생':'반응 재생'}
  function start(from,previous=null){
    stop(true);source=previous;
    ms=from;update();
    if(reduced.matches){render(2400);stop();return}
    let last;render(from);play.textContent='정지';
    function tick(now){
      ms=Math.min(6000,ms+(last===undefined?0:now-last));last=now;
      if(source)update();else render(ms);
      if(ms<6000)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  buttons.forEach(b=>b.onclick=()=>{const previous=env.checked&&cloud!==+b.value?shown:null;
    cloud=+b.value;env.checked=true;start(0,previous)});
  selects.forEach((s,i)=>s.onchange=()=>{
    if(s.value===selects[1-i].value)selects[1-i].value=actors[i].id;
    stop();build();
  });
  for(const el of [env,own,mix,dir,power,gap])el.oninput=update;
  play.onclick=()=>frame?stop(true):start(resume?ms:0,resume?source:null);
  q('.peak').onclick=()=>{render(2400);stop()};
  q('.reset').onclick=()=>{render(0);stop()};
  time.oninput=()=>{ms=+time.value;source=null;update();stop(ms>0&&ms<6000)};
  function mode(){time.disabled=reduced.matches;render(2400);stop()}
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  build();mode();
};
