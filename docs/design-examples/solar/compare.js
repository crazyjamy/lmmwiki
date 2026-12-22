// 다섯 감정의 비교 시안. 재생과 시간 탐색에서 같은 시각은 항상 같은 자세를 그린다.
window.mountSolarComparison=(host,make,{smooth,mix,reduced,eyeShape})=>{
  const root=host.attachShadow({mode:'open'});
  if(host.localName==='star-eyes'){
    const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
    window.mountStarEyes(root,models,reduced,smooth,model=>window.makeShapeActor(
      model,'happy',make,{},deform,null,smooth,true,false,'expression-'));
    return;
  }
  if(host.localName==='star-nebula'||host.localName==='star-encounter'){
    const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
    const mount=host.localName==='star-encounter'?window.mountEncounter:window.mountNebula;
    mount(root,models,reduced,smooth,(prefix,model)=>window.makeShapeActor(
      model,'happy',make,{},deform,null,smooth,true,false,prefix,starLightProfiles[model.id].eye));
    return;
  }
  if(host.localName==='star-materials'){
    const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
    window.mountSolarDepth(root,reduced,smooth,(prefix,model)=>window.makeShapeActor(
      model,'happy',make,{},deform,null,smooth,true,false,prefix),models);
    return;
  }
  if(host.localName==='solar-depth'){
    window.mountSolarDepth(root,reduced,smooth,prefix=>window.makeShapeActor(
      {id:'crumb',shape:'blob'},'happy',make,{},deform,null,smooth,true,false,prefix));
    return;
  }
  if(host.localName==='solar-glow'){
    window.mountSolarGlow(root,reduced,smooth,prefix=>make('happy',prefix,{
      model:{id:'crumb',shape:'blob'},portrait:individualPortrait
    }));
    return;
  }
  const radiance=host.localName==='solar-radiance';
  const integrated=radiance||host.localName==='star-reactions';
  const growth=host.localName==='solar-growth',shapes=integrated||host.localName==='star-shapes';
  const lighting=host.localName==='star-light',idle=host.localName==='star-idle'||lighting;
  const models=radiance?window.solarStages:shapes||idle?[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes]:[];
  if(idle){
    window.mountStarIdle(root,models,reduced,smooth,model=>
      window.makeShapeActor(model,'happy',make,{},deform,null,smooth,true,false,lighting?'lit-':'idle-'),lighting?window.mountStarLight:null);
    return;
  }
  const formLabels={blob:'기준 · 별',fluff:'둥근 돌기',square:'둥근 네모',diamond:'마름모 · 윙크',moon:'초승달 · 감은 눈',drop:'물방울 · 둥근 입'};
  const shapeNotes={
    happy:'움브라의 둥근 돌기와 셀레네의 물방울 끝이 착지할 때 어떻게 따라오는지 보세요.',
    angry:'로제타는 네모난 모서리를 유지한 채 납작해져요. 해왕성은 눈썹이 안쪽 곡선에 닿지 않게 힘을 줘요.',
    sad:'해왕성은 눈을 천천히 감고 몸을 기울여요. 셀레네는 동그랗던 입꼬리가 내려가요.',
    surprise:'루나는 감고 있던 한쪽 눈을, 해왕성은 양쪽 눈을 떠요. 셀레네의 둥근 입은 세로로 길어져요.',
    love:'루나가 다시 윙크하고, 로제타의 처진 입꼬리가 올라가요. 해왕성은 작은 박동 뒤 눈을 감아요.'
  };
  let ensemble=[],individual=true,unique=true;
  const motionNotes={
    happy:'해왕성이 먼저 튀어 오르고 루나는 옆으로 통통 뛰어요. 움브라는 제자리에서 몸을 꾹 눌러요.',
    angry:'루나는 짧게 발끈하고, 움브라는 한 박자 늦게 힘을 줘요.',
    sad:'로제타가 몸을 움츠렸다 고개를 내밀어요. 셀레네는 고개를 숙인 뒤에도 끝이 살짝 흔들려요.',
    surprise:'모두 0.08초 뒤에 반응해요. 착지하고 다시 바라보는 속도를 비교해 보세요.',
    love:'루나는 재빨리 기울고, 솔라는 두근거린 뒤 몸을 양쪽으로 번갈아 눌러요.'
  };
  const faceNotes={
    happy:'움브라는 눈을 뜬 채 살짝 웃고 로제타는 두 눈을 접어요. 루나는 한쪽만 찡긋해요.',
    angry:'움브라는 짧은 입을 꾹 다물고, 셀레네는 둥근 입을 크게 벌려요.',
    sad:'로제타의 처진 눈과 내려간 입꼬리, 해왕성의 가늘게 감긴 눈을 비교해 보세요.',
    surprise:'작은 점눈의 움브라와 크고 둥근 눈의 셀레네를 비교해 보세요. 루나는 윙크를 풀어요.',
    love:'루나는 한쪽 입꼬리를 올리고 해왕성은 조용히 눈을 감아요. 셀레네의 미소에는 동그란 입이 남아요.'
  };
  const young=growth?[1,2,3,4].map(level=>window.makeYoungSolar(level,{smooth,eyeShape})):[];
  const notes={
    happy:'Lv.3은 작게 뛰고 Lv.4는 착지 뒤 한 번 더 튀어요. Lv.6은 기쁨이 가라앉을 때 좌우로 꾹 눌러요.',
    angry:'Lv.3은 입을 다물고 몸을 떨어요. Lv.4는 눈썹을 세우고, Lv.6은 짧게 떨고 천천히 힘을 풀어요.',
    sad:'Lv.3은 눈을 감았다 천천히 떠요. Lv.4는 눈썹도 처지고, Lv.6은 고개를 숙인 채 한숨을 내쉬어요.',
    surprise:'Lv.3은 눈과 입이 커져요. Lv.4는 다시 흘긋 보고, Lv.6은 한 박자 늦게 시선을 되돌려요.',
    love:'Lv.3은 한 번, Lv.4부터 두 번 두근거려요. Lv.6은 눈웃음을 지으며 천천히 몸을 기울여요.'
  };
  const reactionEnd=1800, cycle=reactionEnd+1200, matureRate=1.25;
  const duration=growth||radiance?cycle*matureRate:cycle;
  // 100 단위 원화 좌표에서 오른쪽 얼굴만 조정한다.
  const proportions={
    happy:{smileLift:1.1},angry:{browGap:5.55},sad:{browGap:5.65},
    surprise:{eyeScale:.92},love:{eyeScale:.93,smileLift:1.2}
  };
  const scenes={
    happy:['기쁨','살짝 웅크렸다가 눈을 꼭 감고 뛰어요. 착지한 뒤 미소가 남아요.',[220,335,810,1140],['발견','웅크림','도약','착지','미소']],
    angry:['화남','눈을 감고 힘을 모아요. 양옆이 벌어지며 발끈한 뒤 숨을 내쉬어요.',[180,420,650,1100],['눈살 찌푸리기','힘 모으기','발끈','떨림','숨 고르기']],
    sad:['슬픔','시선을 피하다 눈을 감아요. 고개가 내려간 뒤 입술이 살짝 떨려요.',[260,480,940,1350],['시선 피하기','눈 감기','고개 숙이기','입술 떨림','한숨']],
    surprise:['놀람','흘긋 보고 잠깐 멈춰요. 눈을 크게 뜨고 튄 다음 한 번 더 확인해요.',[130,300,540,1030],['흘긋','멈칫','움찔','착지','다시 보기']],
    love:['애정','눈을 맞추고 수줍게 기울어요. 첫 박동보다 두 번째 박동이 작아요.',[240,470,810,1150],['눈 맞춤','기울기','첫 박동','두 번째 박동','눈웃음']]
  };
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#ebf2fb;line-height:1.5}
    *{box-sizing:border-box}
    button,input{touch-action:manipulation;cursor:pointer;accent-color:#98c9ff}
    button{min-height:44px;font:inherit;font-size:14px;color:#d3deea;background:#252c35;border:1px solid #394452;border-radius:12px;padding:6px 12px}
    button:hover{background:#323f50}button:focus-visible,input:focus-visible{outline:3px solid #91bdfe;outline-offset:2px}
    nav{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:12px}
    nav button{padding:4px 0;font-weight:600}
    button[aria-pressed=true]{background:#a9d1ff;color:#162c46;border-color:transparent}
    .box{border:1px solid #34404e;border-radius:18px;overflow:hidden;background:#1c232c}
    .pair{display:grid;grid-template-columns:1fr 1fr;background:radial-gradient(ellipse at center,#273344,#171e28)}
    .pair div{padding:16px 0 6px;text-align:center;color:#c6d3e3;font-size:14px;font-weight:600}
    .pair div+div{border-left:1px solid #354251;color:#a9d1ff}
    .levels{grid-template-columns:repeat(3,minmax(0,1fr))}
    .levels div{min-width:0;padding:10px 0 0}
    .levels div:nth-child(3n+1){border-left:none;color:#c6d3e3}
    .levels div:nth-child(n+4){border-top:1px solid #354251}
    .levels svg{max-width:170px}
    .levels small{display:block;color:#b8c7da;font-size:12px;font-weight:400}
    .levels.short div:nth-child(3),.levels.short div:nth-child(4),.levels.short div:nth-child(6){display:none}
    .levels.short div:nth-child(5){border-top:none}
    .options{display:flex;gap:8px 20px;flex-wrap:wrap}
    .zoom{display:flex;align-items:center;gap:8px;min-height:44px;font-size:14px;margin-bottom:6px}
    .zoom input{width:18px;height:18px;margin:0}
    .face-tools{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px}
    .face-tools button{font-size:13px;padding:5px 10px;flex:1;white-space:nowrap}
    .face-tools .zoom{margin:0 0 0 auto;font-size:13px}
    .heads .pose>g:not(.face),.heads svg>ellipse,.heads .cheeks,.heads .tear{display:none}
    .heads .pose{transform:none}
    .heads .face{transform:translate(0px,-9px) scale(2.25);transform-origin:50px 52px}
    .heads svg{background:#f6efdf;border-radius:12px;width:90%;max-width:156px;margin:10px auto 14px;overflow:hidden}
    .heads small,.body-only small,.body-only .face{display:none}
    .levels span{display:block;font-size:12px;font-weight:400;color:#a9d1ff;font-variant-numeric:tabular-nums}
    @container(max-width:420px){.levels span,.levels small{font-size:11px}.face-tools button{padding:4px}}
    @container(max-width:360px){:host(solar-radiance) .levels div{font-size:12px}}
    .integrated{background:#111a2e}
    .integrated div{background:radial-gradient(ellipse at 50% 116%,#34305a,transparent 66%);overflow:hidden}
    .silent .mouth,.silent .tongue{display:none}
    .integrated svg{max-width:177px}
    .face-tools:has(.symbol){justify-content:space-evenly}
    .face-tools:has(.symbol) .zoom{margin:0}
    .peak{font-size:13px}
    .pair.no-color .tint{visibility:hidden}
    .pair .plain-eyes .glint{display:none}
    svg{display:block;width:100%;max-width:276px;margin:auto;overflow:visible}
    .panel{padding:16px;border-top:1px solid #324052}
    p{font-size:14px;color:#d2deec;margin:0 0 16px;min-height:3em;word-break:keep-all}
    .row{display:flex;align-items:center;justify-content:space-between;gap:6px}
    output{font-variant-numeric:tabular-nums;color:#bac9db;font-size:13px}
    strong{font-size:14px;color:#a9d1ff}
    input{width:100%;height:30px;margin:2px 0 8px}
    .row button:last-child{margin-left:auto}
    @container(max-width:400px){.panel{padding:12px}.row button{font-size:13px;padding:5px 9px}p{min-height:4.5em;margin-bottom:8px}}
  </style>
  <nav aria-label="감정 선택"></nav>
  ${integrated?`<div class="face-tools">
    <label class="zoom"><input type="checkbox" class="color" checked>감정색</label>
    <label class="zoom"><input type="checkbox" class="glow" checked>자체 발광</label>
    <label class="zoom"><input type="checkbox" class="symbol" checked>강조 눈</label></div>`:shapes?'<div class="face-tools"><button class="standard" aria-pressed="false">기존 얼굴</button><button class="personal" aria-pressed="true">고유 얼굴</button><label class="zoom"><input class="only" type="checkbox">얼굴만 보기</label></div><div class="face-tools"><button class="common-motion" aria-pressed="false">공통 모션</button><button class="unique-motion" aria-pressed="true">고유 모션</button><label class="zoom"><input class="body" type="checkbox">몸짓만 보기</label></div>':''}
  <div class="box">
    <div class="pair${growth||shapes?' levels':''}">${shapes?models.map(m=>`<div data-star="${m.id}">${m.name}<small>${formLabels[m.shape]}</small><span></span></div>`).join(''):growth?['점눈','작은 입','작은 반동','눈썹과 시선','온몸의 반응','느린 꾹꾹이'].map((text,i)=>`<div>Lv.${i+1}<small>${text}</small></div>`).join(''):'<div>기존</div><div>개선안</div>'}</div>
    <div class="panel"><p></p>
      <div class="row"><strong></strong><output aria-live="off"></output></div>
      <input type="range" aria-label="모션 재생 시점" min="0" max="${duration}" step="1" value="0">
      ${integrated?'<div class="row"><label class="zoom"><input type="checkbox" class="mouthToggle" checked>입 표시</label><button class="peak">대표 순간</button></div>':shapes?'<div class="options"><label class="zoom"><input type="checkbox" class="color" checked>감정색 표시</label></div>':growth?'<div class="options"><label class="zoom"><input type="checkbox">Lv.1·2 확대</label><label class="zoom"><input class="short" type="checkbox">Lv.1·2·5만</label></div>':''}
      <div class="row"><button class="play">재생</button><button class="reset">처음으로</button>
      <button class="slow" aria-pressed="false">0.5배속</button></div>
    </div>
  </div>`;
  const one=s=>root.querySelector(s);
  const range=one('input[type=range]'),play=one('.play'),slow=one('.slow'),reset=one('.reset');
  const options=integrated?{glow:one('.glow'),symbol:one('.symbol')}:null;
  const buttons=new Map();
  let id,left,right,warp,mature,warpMature,time=0,frame=0,speed=1,last=0;
  // 솔라의 원래 베지어 제어점에 꼭짓점별 가중치를 적용한다.
  // 원화·빛·반사광·무늬 마스크가 동일한 윤곽을 공유한다.
  function deform(svg){
    const surface=svg.querySelector('.tint'),original=surface.getAttribute('d');
    const paths=[...svg.querySelectorAll('path')].filter(p=>p.getAttribute('d')===original);
    const num=/-?\d+(?:\.\d+)?/g;
    const points=original.match(num).map(Number),weights=[];
    for(let i=0;i<points.length;i+=2){
      const x=points[i],y=points[i+1];
      const weight=(cx,cy)=>Math.exp(-((x-cx)**2+(y-cy)**2)/365);
      weights.push([weight(50,12),weight(11,43),weight(89,43),weight(27,89),weight(73,90)]);
    }
    return (top,side,feet,tilt)=>{
      let n=0;
      const d=original.replace(num,()=>{
        const k=n++,[a,b,c,l,r]=weights[k>>1];
        const delta=k%2 ? a*top+(b+c)*side*.34+(l+r)*feet+(c-b+r-l)*tilt
                        : (c-b)*side+(r-l)*feet*.55-a*tilt*.5;
        return +(points[k]+delta).toFixed(2);
      });
      paths.forEach(p=>p.setAttribute('d',d));
    };
  }
  function improved(t,actor,outline,senior=false,emotion=id){
    const rise=(a,b)=>smooth((t-a)/(b-a));
    const pulse=(a,b,c,d)=>rise(a,b)-rise(c,d);
    const arc=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return 4*u*(1-u)};
    const wobble=(a,b,period)=>pulse(a,a+55,b-100,b)*Math.sin((t-a)*2*Math.PI/period);
    let x=0,y=0,r=0,sy=1,eye=0,lip=0,accent=0,gaze=0,turn=0,light=0,beat=0;
    let top=0,side=0,feet=0,tilt=0;
    const extra={};
    if(emotion==='happy'){
      const tuck=pulse(210,310,314,395),jump=arc(335,810),land=pulse(775,859,866,995);
      const rebound=arc(911,1110),breath=arc(1250,1800);
      gaze=pulse(0,100,210,380);turn=pulse(70,188,260,470);
      eye=rise(70,185);lip=rise(165,330);accent=rise(250,590);
      extra.widen=.25*pulse(65,155,205,300);
      extra.blink=pulse(255,368,976,1200);extra.bend=-2.35;
      extra.open=pulse(314,505,920,1220);
      extra.blush=.38*pulse(380,620,1100,1650);
      y=-15*jump-3.2*rebound-1.2*breath;
      sy+=-.12*tuck+.058*pulse(330,430,482,610)-.12*land+.03*rebound;
      r=4*jump-2*rebound;light=.7*rise(280,605)+.3*pulse(401,610,865,1240);
      top=4*tuck-4*pulse(310,398,436,587)+4*land-2*rebound;
      feet=4*pulse(340,465,488,620)-3*pulse(630,767,770,870);
      side=4*tuck-2*jump+4*land+1.4*wobble(910,1320,225);
      tilt=2.1*wobble(385,1090,530);
    }else if(emotion==='angry'){
      const tense=pulse(120,350,397,492),burst=arc(424,665),shake=wobble(625,1100,130);
      const huff=arc(1120,1730);
      eye=rise(50,231);lip=rise(388,530);accent=rise(290,635);
      gaze=rise(0,120)-.72*rise(450,690);turn=.4*rise(110,315);
      extra.blink=pulse(170,254,397,460);extra.bend=-.8;
      extra.mouth=mix(mix([50,57,4.2,1.05,1.7],[50,58,2.8,.9,-.45],rise(80,215)),[50,59,4.3,3.6,-.7],lip);
      light=rise(205,520)-.26*rise(990,1670);
      sy+=-.105*tense+.045*burst-.045*arc(670,852)+.032*huff;
      x=2.45*shake;y=-6*burst;r=-3*tense+2*shake;
      top=4*tense-5*burst-1.5*huff;side=-3*tense+6*burst+2*huff;
      feet=3*burst;tilt=2*shake;
    }else if(emotion==='sad'){
      const sink=rise(440,973),sigh=arc(1290,1790);
      gaze=rise(0,214)-.31*rise(880,1280);turn=rise(120,608)-.3*rise(910,1300);
      eye=rise(175,790);lip=rise(182,905);light=rise(380,1210);
      extra.blink=pulse(250,389,483,695);extra.brow=-.48*rise(205,530);
      extra.mouth=mix([50,57,4.2,1.05,1.7],[50,59,3.52,1,-2.52],lip);
      extra.mouth[1]+=.58*wobble(926,1360,160);
      sy+=.027*arc(125,445)-.072*sink+.014*sigh;r=-6*sink;
      top=4.3*sink+1.4*sigh;side=-1.6*sink;feet=-.7*sink;tilt=-2.3*sink;
    }else if(emotion==='surprise'){
      const recoil=pulse(172,261,288,356),pop=arc(302,669),land=arc(665,854);
      const glance=arc(1070,1580);
      gaze=rise(0,104)-.93*rise(309,450)+.68*glance;turn=rise(60,154)-.94*rise(370,633)+.44*arc(1150,1690);
      eye=rise(287,374);lip=rise(330,516);accent=rise(330,434);
      extra.blink=pulse(188,258,282,330)+pulse(873,927,947,1035);
      extra.widen=.29*pop;light=rise(278,397)-.6*rise(455,938);
      y=-13*pop;sy+=-.08*recoil+.08*pop-.092*land;
      r=-6*pop-3.8*glance;top=3*recoil-5*pop+2*land;
      side=3*pop+2*land;feet=4*arc(344,575);tilt=1.7*wobble(626,1010,250);
    }else{
      const first=arc(470,810),second=arc(810,1150),settle=arc(1200,1800);
      beat=first+.65*second;
      eye=rise(88,360);lip=rise(245,610);accent=rise(266,622);
      gaze=pulse(0,115,180,312)-.7*pulse(320,445,480,625);
      turn=.72*pulse(91,190,258,385)-.5*pulse(396,526,560,722);
      extra.blink=pulse(1160,1340,1470,1700);extra.bend=-1.7;
      light=.61*rise(240,520)+.39*beat;
      r=-8*rise(190,479)+4*rise(574,1144);y=-2.5*beat-.9*settle;
      top=-2.7*beat;side=2.4*beat;feet=1.7*(arc(542,872)+.65*arc(872,1212));tilt=-1.6*settle;
    }
    // 마지막 표정에서 한 번만 들이쉬고 더 천천히 내쉰다.
    const inhale=rise(reactionEnd,reactionEnd+455)-rise(reactionEnd+455,cycle);
    sy+=.016*inhale;
    side+=.72*inhale;
    top-=.48*inhale;
    if(senior){
      // 솔라는 좌우로 번갈아 몸을 낮춘다. 감정별로 꾹 누르는 깊이를 다르게 한다.
      const depth={happy:1,angry:.52,sad:.26,surprise:.45,love:.86}[emotion];
      const a=depth*pulse(1120,1440,1510,1870),b=depth*pulse(1720,2080,2170,2610);
      const press=a+b,shift=b-a;
      x=x*.57+shift*3.1;
      r=r*.74+shift*5.2;
      y*=.72;
      sy=1+(sy-1)*.76-press*.082;
      side=side*.73+press*2.7;
      top=top*.65+press*1.9;
      tilt+=shift*2.25;
      if(emotion==='happy'||emotion==='love'){
        extra.blink=Math.max(extra.blink||0,pulse(1240,1490,2110,2450));
        extra.bend=-1.7;
      }
    }
    if(host.localName==='star-focus'||host.localName==='star-touch'||host.localName==='star-reply'||host.localName==='star-age'||host.localName==='star-rest'||host.localName==='star-neighbor'||host.localName==='star-life'||host.localName==='star-habitat'){
      // 다음 감정과 이어지는 구간에서 입과 몸을 기본 자세로 풀어 준다.
      const settle=1-rise(2340,3000);
      eye*=settle;lip*=settle;accent*=settle;r*=settle;light*=settle;
      if((host.localName==='star-rest'||host.localName==='star-neighbor'||host.localName==='star-life'||host.localName==='star-habitat')&&emotion==='love')lip+=.78*(1-settle);
    }
    actor.draw([x,y,r,sy,eye,lip,accent,gaze*.7,turn,light,beat],extra);
    outline(top,side,feet,tilt);
  }
  const mount={'star-density':window.mountDensity,'star-continuity':window.mountContinuity,'star-habitat':window.mountStarLife,'star-life':window.mountStarLife,'star-neighbor':window.mountNeighbor,'star-rest':window.mountStarFocus,'star-age':window.mountStarFocus,'star-reply':window.mountStarFocus,'star-touch':window.mountStarFocus,'star-focus':window.mountStarFocus,'star-tempo':window.mountStarLift,'star-lift':window.mountStarLift,'star-room':window.mountStarRoom,'star-compact':window.mountCompact}[host.localName];
  if(mount){
    mount(root,scenes,reduced,(model,key,prefix)=>{
      id=key;
      const motion=(t,actor,outline,senior)=>improved(t,actor,outline,senior,key);
      return window.makeShapeActor(model,key,make,proportions[key],deform,motion,smooth,true,true,prefix,starLightProfiles[model.id].eye);
    },smooth);
    return;
  }
  if(host.localName==='solar-sizes'){
    window.mountSolarSizes(root,scenes,reduced,(level,key,prefix)=>{
      id=key;
      if(level<=4){
        const child=window.makeYoungSolar(level,{smooth,eyeShape},prefix);
        return {svg:child.svg,draw:t=>child.draw(key,t,false,reduced.matches)};
      }
      const actor=make(key,prefix,proportions[key]),outline=deform(actor.svg);
      actor.svg.classList.add('plain-eyes');
      return {svg:actor.svg,draw(t){
        if(reduced.matches){
          if(t)actor.still();else actor.draw(actor.idle);
          outline(0,0,0,0);
        }else improved(level===6?t/matureRate:t,actor,outline,level===6);
      }};
    });
    return;
  }
  function render(t){
    time=Math.min(t,duration);
    const [, ,cuts,labels]=scenes[id];
    const common=Math.min(time,cycle);
    for(const child of young)child.draw(id,common,one('.zoom input').checked,reduced.matches);
    if(shapes){
      for(const actor of ensemble)actor.render(time,reduced.matches);
    }else if(reduced.matches){
      if(time){left?.still();right.still();mature?.still()}
      else {left?.draw(left.idle);right.draw(right.idle);mature?.draw(mature.idle)}
      warp(0,0,0,0);warpMature?.(0,0,0,0);
    }else{
      left?.draw(left.at(time));
      improved(common,right,warp);
      if(mature)improved(time/matureRate,mature,warpMature,true);
    }
    const phase=shapes&&unique&&time&&!reduced.matches&&time<duration?scenes[id][0]+' · 고유 모션':!time?'기본 얼굴':reduced.matches?'최종 표정':time===duration?'마무리':time>cycle?(one('input.short').checked?'마무리':'Lv.6 · 호흡'):time>reactionEnd?'호흡':labels[cuts.filter(c=>time>=c).length];
    if(shapes){
      const description=reduced.matches?'동작 줄이기가 켜져 있어 기본 표정과 최종 표정만 보여요.':
        radiance?window.radianceHint(id,time,options.glow.checked):
        integrated?(time?(!options.glow.checked?'자체 발광을 껐어요. 원화 위에서 표정과 몸짓을 확인하세요.':id==='love'&&!options.symbol.checked?'몸의 박동을 따라 빛이 두 번 퍼져요. 두 번째 박동은 첫 번째보다 작아요.':window.starReactionNotes[id][0]):'감정에 마우스를 올리거나 탭해 보세요. ‘대표 순간’에서 감정색과 자체 발광을 따로 꺼 볼 수 있어요.'):
        unique&&!one('.only').checked?(time?motionNotes[id]:'감정에 마우스를 올리거나 탭하세요. 숫자는 반응 시작까지 걸리는 시간과 주요 동작의 속도예요.'):
        time?(unique&&individual&&id==='happy'?'움브라는 천천히 깜빡이고, 로제타는 두 눈을 접어요. 루나는 한쪽만 찡긋해요.':individual?faceNotes[id]:shapeNotes[id]):'기본 얼굴에서 눈 사이 간격과 입꼬리를 비교해 보세요. 감정을 고르면 여섯 별이 함께 반응해요.';
      if(one('p').textContent!==description)one('p').textContent=description;
    }
    one('strong').textContent=growth&&time&&time<=reactionEnd&&!reduced.matches?'Lv.5 · '+phase:phase;
    one('output').textContent=(time/1000).toFixed(2)+' / '+(duration/1000).toFixed(2)+'초';
    range.value=time;
    range.setAttribute('aria-valuetext',phase+' '+(time/1000).toFixed(2)+'초');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;
    play.textContent=time>=duration?'다시 재생':time?'이어서 재생':'재생';
  }
  function tick(now){
    render(time+Math.max(0,now-last)*speed);last=now;
    if(time<duration)frame=requestAnimationFrame(tick);
    else stop();
  }
  function start(){
    stop();
    if(reduced.matches){render(duration);play.textContent='표정 보기';return}
    if(time===duration)render(0);
    last=performance.now();play.textContent='일시정지';frame=requestAnimationFrame(tick);
  }
  function buildFaces(){
    if(radiance){
      ensemble=window.buildRadiance(root,id,options,{smooth,eyeShape},cycle,matureRate,prefix=>
        window.makeShapeActor({id:'crumb',shape:'blob'},id,make,proportions[id],deform,improved,smooth,true,true,prefix,starLightProfiles.crumb.eye));
      return;
    }
    ensemble=models.map(model=>window.makeShapeActor(model,id,make,proportions[id],deform,improved,smooth,individual,unique,
      integrated?'reaction-':'shape-',integrated?starLightProfiles[model.id].eye:null));
    root.querySelectorAll('.pair div').forEach((el,i)=>{
      el.querySelector('svg')?.remove();
      const svg=ensemble[i].svg;
      svg.setAttribute('viewBox','-9 -23 118 129');
      el.querySelector('small').textContent=individual?window.starPortraitStyles[models[i].id].label:formLabels[models[i].shape];
      el.querySelector('span').textContent=reduced.matches?'':unique?ensemble[i].delay+'ms · '+ensemble[i].rate+'배':'0ms · 1배';
      el.append(svg);
      if(integrated){
        el.querySelector('small').textContent=window.starMaterials[models[i].id].label;
        window.connectStarReaction(ensemble[i],models[i].id,id,options,smooth);
      }
    });
  }
  function select(key,auto=true){
    stop();
    if(id!==key){
      id=key;
      if(shapes){
        buildFaces();
      }else{
        left=growth?null:make(id,'before-');
        right=make(id,growth?'grown-':'after-',proportions[id]);
        right.svg.classList.add('plain-eyes');
        warp=deform(right.svg);
        if(growth){
          mature=make(id,'senior-',proportions[id]);
          mature.svg.classList.add('plain-eyes');
          warpMature=deform(mature.svg);
        }
      }
      if(!shapes)root.querySelectorAll('.pair div').forEach((el,i)=>{
        el.querySelector('svg')?.remove();
        const svg=growth?[...young,right,mature][i].svg:i?right.svg:left.svg;
        svg.setAttribute('viewBox','-9 -23 118 129');
        el.append(svg);
      });
      buttons.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(k===id)));
      if(!shapes)one('p').textContent=growth&&!one('input.short').checked?notes[id]:scenes[id][1];
    }
    render(0);stop();
    if(auto)start();
  }
  for(const [key,[name]] of Object.entries(scenes)){
    const btn=document.createElement('button');
    btn.type='button';btn.textContent=name;
    btn.onpointerenter=e=>{if(e.pointerType==='mouse')select(key)};
    btn.onclick=()=>select(key);
    buttons.set(key,btn);one('nav').append(btn);
  }
  if(integrated){
    one('.color').onchange=e=>one('.pair').classList.toggle('no-color',!e.target.checked);
    one('.mouthToggle').onchange=e=>one('.pair').classList.toggle('silent',!e.target.checked);
    one('.glow').onchange=one('.symbol').onchange=()=>render(time);
    one('.peak').onclick=()=>{render(radiance?window.radiancePeak[id]:window.starReactionNotes[id][1]);stop()};
    one('.reset').textContent='기본 표정';
    one('.pair').classList.add('integrated');
  }else if(shapes){
    const switchFace=enabled=>{
      if(individual===enabled)return;
      individual=enabled;
      one('.personal').setAttribute('aria-pressed',String(enabled));
      one('.standard').setAttribute('aria-pressed',String(!enabled));
      buildFaces();render(time);
    };
    one('.standard').onclick=()=>switchFace(false);
    one('.personal').onclick=()=>switchFace(true);
    function switchMotion(enabled){
      if(unique===enabled)return;
      unique=enabled;
      one('.unique-motion').setAttribute('aria-pressed',String(enabled));
      one('.common-motion').setAttribute('aria-pressed',String(!enabled));
      buildFaces();render(time);
    }
    one('.common-motion').onclick=()=>switchMotion(false);
    one('.unique-motion').onclick=()=>switchMotion(true);
    const only=one('.only'),body=one('.body');
    only.onchange=body.onchange=e=>{
      if(e.target.checked)(e.target===only?body:only).checked=false;
      one('.pair').classList.toggle('heads',only.checked);
      one('.pair').classList.toggle('body-only',body.checked);
      one('.color').parentElement.style.display=only.checked?'none':'';
      render(time);
    };
    one('.color').onchange=e=>one('.pair').classList.toggle('no-color',!e.target.checked);
    one('.reset').textContent='기본 표정';
  }
  if(growth){
    one('.zoom input').onchange=()=>render(time);
    one('input.short').onchange=e=>{
      one('.levels').classList.toggle('short',e.target.checked);
      one('p').textContent=e.target.checked?scenes[id][1]:notes[id];
      render(time);
    };
  }
  range.oninput=()=>{render(Number(range.value));stop()};
  play.onclick=()=>frame?stop():start();
  reset.onclick=()=>select(id,false);
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  function mode(){
    range.disabled=slow.disabled=reduced.matches;
    if(integrated)one('.peak').disabled=reduced.matches;
    if(shapes&&id)buildFaces();
    select(id||'happy',reduced.matches);
    if(reduced.matches)one('strong').textContent='동작 줄이기';
  }
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  mode();
};
