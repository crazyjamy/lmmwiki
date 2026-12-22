const starLightProfiles={
    crumb:{label:'햇살 · 확산',base:'#ffba94',edge:'#ffe895',glow:'#fffdd7',spot:[50,51,35,34],ink:'#392b45',eye:[9.6,47.7,2.72,3.16,0]},
    soot:{label:'보라 · 윤곽',base:'#241947',edge:'#bd95ff',glow:'#7360b3',spot:[47,72,43,22],ink:'#fff6df',eye:[8.8,48.5,2.6,4.55,-6]},
    pink:{label:'장미 · 양 볼',base:'#ffcce1',edge:'#ff94bf',glow:'#ff88a1',spot:[30,57,16,14],ink:'#642749',eye:[9,48.8,2.4,3.25,20]},
    mint:{label:'은빛 · 반사',base:'#8ee7d5',edge:'#c3caff',glow:'#f5ffff',spot:[47,42,44,14],ink:'#223953',eye:[10,47.8,2.9,3.65,0]},
    night:{label:'남빛 · 물결',base:'#142660',edge:'#686bdf',glow:'#365fce',spot:[44,68,45,20],ink:'#e4faff',eye:[8.5,48,2.55,3.4,0]},
    dew:{label:'오팔 · 끝빛',base:'#8ecdfb',edge:'#c1a5ff',glow:'#edffff',spot:[50,23,20,28],ink:'#273669',eye:[10,49,3.45,3.65,0]}
  };
// 각 별의 원화 마스크와 3-3의 호흡, 시선, 눈꺼풀을 그대로 사용한다.
window.mountStarLight=(root,actors,redraw)=>{
  const q=s=>root.querySelector(s);
  const controls=document.createElement('div');
  controls.innerHTML=`<style>
    .variants{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
    .variants button{padding:5px 2px;font-size:13px}
    .variants b{margin-right:6px}
    .variants button[aria-pressed=true]{background:#d6ceff;color:#211d46}
    .note{color:#cbd7ea;font-size:13px;margin:8px 0 12px;word-break:keep-all}
    .stars button{background:radial-gradient(ellipse at 50% 115%,#302e54,transparent 70%),#10182d}
    .stars button:hover{background-color:#1a2745}
    .stars svg{max-width:174px}
    .stars.small svg{width:65.52px;height:65.52px}
    .stars.small button{padding-bottom:10px}
    .stars.zoom svg{max-width:165px;overflow:hidden}
    .tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
    .tools label{display:flex;align-items:center;gap:6px;flex:1;min-width:168px;font-size:13px}
    .tools input{margin:0;flex:1;min-width:50px;accent-color:#cabaff}
    .tools output{width:38px;text-align:right}
    select{font:inherit;font-size:13px;color:#eff3ff;background:#232c40;min-height:44px;border:1px solid #485471;border-radius:10px;padding:4px}
    @container(max-width:530px){.variants b{display:block;margin:0}.variants button{font-size:12px}.note{min-height:3em}.tools{gap:4px}.tools select{flex:1}.stars small{font-size:11px}}
  </style><div class="variants">${['원화','고유 발광','새 눈','입 최소화'].map((v,i)=>`<button aria-pressed="${i===2}"><b>${'ABCD'[i]}</b>${v}</button>`).join('')}</div>
  <div class="note"></div>`;
  q('header').before(controls);
  q('article').insertAdjacentHTML('afterbegin',`<div class="tools">
    <label>발광 강도<input type="range" min="0" max="100" value="85" aria-label="발광 강도"><output></output></label>
    <select aria-label="비교 크기"><option value="large">전체 보기</option><option value="small">축소 · 65.52px</option><option value="zoom">얼굴 확대</option></select></div>`);
  const power=q('.tools input'),stars=q('.stars');
  const notes=['원화 색과 기존 고유 얼굴을 기준으로 봅니다.','같은 얼굴에 별마다 다른 색과 빛의 움직임을 더했어요.','고유 발광 위에서 눈의 크기와 기울기, 윙크를 비교해 보세요.','솔라·로제타·셀레네는 입을 줄이고, 나머지 세 별은 눈만 남겼어요.'];
  let mode=2;
  for(const {id,actor} of actors){
    const paint=window.makeStarLight(id,actor,'aura-'+id);
    actor.drawIdle=state=>paint(state,mode,mode?power.value/100:0);
  }
  function update(){
    q('.note').textContent=notes[mode];
    power.disabled=mode===0;q('.tools output').textContent=(mode?power.value:0)+'%';
    root.querySelectorAll('.variants button').forEach((el,i)=>el.setAttribute('aria-pressed',String(mode===i)));
    root.querySelectorAll('.stars small').forEach((el,i)=>el.textContent=mode?starLightProfiles[actors[i].id].label:'원화');
    redraw();
  }
  root.querySelectorAll('.variants button').forEach((btn,i)=>btn.onclick=()=>{mode=i;update()});
  q('select').onchange=e=>{
    const view=e.target.value;
    stars.className='stars '+view;
    for(const {actor,id} of actors)actor.svg.setAttribute('viewBox',view==='zoom'?(id==='night'?'21 42 40 40':'26 30 48 48'):view==='small'?'0 0 100 100':'-8 -8 116 114');
  };
  power.oninput=update;
  update();
};

window.makeStarLight=(id,actor,uid)=>{
    const p=starLightProfiles[id],{svg,drawIdle}=actor;
    const find=s=>svg.querySelector(s),surface=find('.tint'),path=surface.getAttribute('d');
    const clip=find('clipPath').id;
    const [cx,cy,rx,ry]=p.spot;
    const spot=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${uid}-light)"/>`;
    surface.insertAdjacentHTML('afterend',`<defs>
      <radialGradient id="${uid}-light"><stop stop-color="${p.glow}"/><stop offset=".38" stop-color="${p.glow}" stop-opacity=".85"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${uid}-base" x2=".32" y2="1"><stop stop-color="${p.edge}"/><stop offset=".48" stop-color="${p.base}"/><stop offset="1" stop-color="${p.edge}"/></linearGradient>
      <filter id="${uid}-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter>
      </defs><g class="color" clip-path="url(#${clip})">
      <rect width="100" height="100" fill="url(#${uid}-base)"/>
      <g class="light">${spot}${id==='pink'?spot.replace('cx="30"','cx="70"'):''}</g>
      <path class="rim" d="${path}" fill="none" stroke="${id==='soot'?p.edge:'#fffdf4'}" stroke-width="${id==='soot'?10:6}" filter="url(#${uid}-blur)"/>
      </g>`);
    find('.pose').insertAdjacentHTML('afterbegin',`<path class="haze" d="${path}" fill="${p.edge}" stroke="${p.edge}" stroke-width="4" filter="url(#${uid}-blur)"/>`);
    const color=find('.color'),light=find('.light'),rim=find('.rim'),haze=find('.haze');
    const mouth=find('.mouth'),eyes=svg.querySelectorAll('.eye');
    const dark=id==='night'||id==='soot';
    const [gap,y,wx,wy,tilt]=p.eye;
    const shifts={mint:b=>`translate(0 ${11-21*b}) rotate(-32 50 50)`,
      night:b=>`translate(${10*b-5} ${-9*b}) rotate(${16*b-8} 45 66)`,
      dew:(b,tip)=>`translate(${tip} ${5-7*b})`};
    return (state,mode,level)=>{
      if(!state.reaction)drawIdle(state);
      const {breath:b,lids=[0,0],look=[0,0]}=state;

      const ink=dark&&level>.57?p.ink:dark?'#292040':mode>=2?p.ink:'#352743';
      color.setAttribute('opacity',level);
      haze.setAttribute('opacity',level*(.24+.15*b));
      rim.setAttribute('opacity',id==='soot'?.65+.35*b:id==='dew'?.18:.68);
      if(id==='dew'||state.reaction){
        rim.setAttribute('d',surface.getAttribute('d'));
        haze.setAttribute('d',surface.getAttribute('d'));
      }
      const scale=.85+.25*b;
      light.setAttribute('transform',shifts[id]?.(b,state.tip)||`translate(50 50) scale(${scale}) translate(-50 -50)`);
      light.setAttribute('opacity',.75+.25*b);
      eyes.forEach((eye,i)=>{
        const sign=i?1:-1;
        const x=50+gap*sign+look[0],v=y+look[1],close=lids[i];
        if(mode>=2&&!state.reaction){
          const h=wy*(1-close),w=wx+close*(3.5-wx);
          const bend=id==='mint'&&i===1?-2.4:id==='night'?1.55:1.05;
          const k=bend*close;
          // 위아래 두 곡선이 같은 중심선으로 모이며 선 끝이 둥글게 남는다.
          const u=.5523*w,mid=v+k,handle=v+k*close*.67;
          const d=`M${x-w} ${v}
            C${x-w} ${handle-.5523*h} ${x-u} ${mid-h} ${x} ${mid-h}
            S${x+w} ${handle-.5523*h} ${x+w} ${v}
            C${x+w} ${handle+.5523*h} ${x+u} ${mid+h} ${x} ${mid+h}
            S${x-w} ${handle+.5523*h} ${x-w} ${v}Z`;
          eye.setAttribute('d',d);
          eye.setAttribute('transform',`rotate(${-sign*tilt*(1-close)} ${x} ${v})`);
          eye.setAttribute('fill',ink);
          eye.setAttribute('stroke-width',close*2.45);
        }
        eye.setAttribute('stroke',ink);
        if(eye.getAttribute('fill')!=='none')eye.setAttribute('fill',ink);
      });
      mouth.setAttribute('stroke',ink);mouth.setAttribute('fill',ink);
      mouth.style.display=mode===3&&['soot','mint','night'].includes(id)?'none':'';
      if(mode===3)mouth.setAttribute('transform','translate(50 56) scale(.62) translate(-50 -58)');
      else mouth.removeAttribute('transform');
    };
  };
