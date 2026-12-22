// 한 번에 선택한 별의 여섯 단계만 움직인다. 전체 비교는 정지 상태로 그린다.
window.mountContinuity=(root,scenes,reduced,create,smooth)=>{
  const models=[{id:'crumb',name:'솔라',shape:'blob'},...window.starShapes];
  const profiles=[
    ['crumb','포동한 몸이 별 모양으로 펼쳐져요. 꿀빛을 머금고 뛰었다가 천천히 발을 눌러요.',10,4],
    ['mint','기울어진 눈과 한쪽 윙크가 남아요. 마름모로 자라면서 은빛이 선명해져요.',8,-6],
    ['soot','길쭉한 흰 눈과 보랏빛이 남아요. 둥근 돌기가 생기면서 몸을 더 느긋하게 눌러요.',3,6],
    ['pink','작은 점눈과 분홍빛을 유지해요. 옆으로 살짝 움직이며 모서리를 펼쳐요.',5,3],
    ['dew','긴 눈이 동그랗게 변해요. 끝이 좁아지며 물방울 위쪽에 빛이 모여요.',7,-4],
    ['night','졸린 흰 눈이 초승달 안쪽으로 이동해요. 남빛이 짙어지며 천천히 눈을 감아요.',4,-3]
  ];
  const one=s=>root.querySelector(s);
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#edf4ff;font:14px/1.5 system-ui,sans-serif}
    *{box-sizing:border-box}
    .tools,.controls,.choose{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0}
    button,select{border-radius:11px;background:#222c3e;color:inherit;border:1px solid #435373;min-height:44px;cursor:pointer;font:inherit;padding:5px 12px}
    button[aria-pressed=true]{background:#b7dbff;color:#132435;font-weight:650}
    button:focus-visible,select:focus-visible{outline:2px solid white}
    button:disabled,input:disabled{opacity:.55;cursor:default}
    .tools button{flex:1;padding:4px;white-space:nowrap}
    .board{background:radial-gradient(ellipse at 90% 65%,#292549,transparent 75%),#111b31;border:1px solid #364465;border-radius:16px;overflow:hidden}
    .line{display:grid;grid-template-columns:76px repeat(6,minmax(0,1fr));align-items:center;text-align:center;min-height:44px}
    .line+.line{border-top:1px solid #2e3c59}
    .line button{font-size:13px;padding:0;margin:4px}
    .head,small{font-size:12px;color:#b9cbe5}
    .line.chosen{background:#92bdff0d}
    svg{width:100%;display:block;overflow:visible;margin:auto;max-width:188px}
    .glint,small,.zoom .line{display:none}
    .zoom .chosen{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:0}
    .zoom .chosen button{display:none}
    .zoom .chosen div{padding:8px 0}
    .zoom small{display:block}
    .choose{justify-content:space-between}
    label{display:flex;align-items:center;gap:5px;min-height:44px}
    input{accent-color:#b7dbff;cursor:pointer}
    input[type=checkbox]{width:18px;height:18px}
    input[type=range]{width:100%;height:30px;margin:0}
    p{margin:10px 0;color:#c0d3ef;font-size:13px;word-break:keep-all;min-height:3em}
    output{margin-left:auto;font-variant-numeric:tabular-nums;color:#b7dbff}
    @container(max-width:560px){
      .line{grid-template-columns:58px repeat(6,minmax(0,1fr))}
      .line button{font-size:11px;margin:2px}
      .head{font-size:11px}.controls button,.tools button{font-size:12px;padding:4px 6px}
      .choose{font-size:13px}.zoom small{font-size:11px}
    }
  </style>
  <div class="tools"><button class="matrix">전체 보기</button><button class="detail">한 별 확대</button><button class="peak">전체 대표 순간</button></div>
  <div class="choose"><select aria-label="성장 비교 대상"></select><label><input type="checkbox" checked>자체 발광</label></div>
  <div class="board"><div class="head line"><span>성장</span>${solarStages.map((s,i)=>'<span>Lv.'+(i+1)+'</span>').join('')}</div></div>
  <p></p>
  <div class="controls"><button class="play">기쁨 재생</button><button class="reset">기본</button><button class="slow" aria-pressed="false">0.5배속</button><output></output></div>
  <input type="range" min="0" max="3750" value="0" aria-label="선택한 별의 기쁨 재생 시점">`;
  const board=one('.board'),select=one('select'),range=one('[type=range]'),play=one('.play'),slow=one('.slow');
  const options={glow:one('[type=checkbox]'),symbol:{checked:true}};
  const rows=[],length=3750;
  let selected=0,frame=0,time=0,all=false,zoom=false,speed=1;
  profiles.forEach(([id,note,height,tilt],i)=>{
    const model=models.find(m=>m.id===id),star=youngStars.stars.find(s=>s.id===id);
    const line=document.createElement('div');line.className='line';
    const btn=document.createElement('button');btn.textContent=model.name;line.append(btn);
    board.append(line);select.add(new Option(model.name,i));
    const actors=solarStages.map((stage,j)=>{
      const level=j+1,prefix='series-'+id+'-'+level+'-';
      const actor=level<5?makeJuniorStar(star,level,prefix,height,tilt,options,smooth):create(model,'happy',prefix);
      actor.svg.setAttribute('viewBox','-9 -23 118 129');
      const cell=document.createElement('div');
      cell.innerHTML='<small>'+stage.name+'</small>';cell.append(actor.svg);line.append(cell);
      if(level>=5)connectStarReaction(actor,id,'happy',options,smooth,prefix+'pulse',level===6);
      return actor;
    });
    rows.push({line,btn,actors,note});
    btn.onclick=()=>{choose(i);start(0)};
    btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches&&!all)btn.click()};
  });
  function drawRow(i,t){
    rows[i].actors.forEach((a,j)=>a.render(Math.min(3000,j===5?t/1.25:t),reduced.matches));
  }
  function draw(t){
    time=Math.min(length,t);range.value=Math.round(time);
    drawRow(selected,time);
    one('output').textContent=reduced.matches?(time?'기쁨':'기본'):((time/1000).toFixed(2)+' / 3.75초');
  }
  function stop(){
    cancelAnimationFrame(frame);frame=0;play.textContent=reduced.matches?'기쁨 보기':'기쁨 재생';
  }
  function refresh(){
    rows.forEach(({line,btn},i)=>{
      line.classList.toggle('chosen',selected===i);
      btn.setAttribute('aria-pressed',String(i===selected));
      if(i!==selected)drawRow(i,all?time:0);
    });
    select.value=selected;
    one('p').textContent=rows[selected].note;
    draw(time);
  }
  function choose(i){stop();selected=i;refresh()}
  function single(){
    if(all){all=false;refresh()}
  }
  function start(from){
    stop();single();
    if(reduced.matches){draw(length);return}
    play.textContent='정지';let last;
    draw(from);
    function tick(now){
      draw(time+(last===undefined?0:now-last)*speed);last=now;
      if(time<length)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  }
  function layout(value){
    zoom=value;board.classList.toggle('zoom',zoom);
    one('.detail').setAttribute('aria-pressed',zoom);one('.matrix').setAttribute('aria-pressed',!zoom);
  }
  select.onchange=()=>choose(+select.value);
  one('.detail').onclick=()=>layout(true);one('.matrix').onclick=()=>layout(false);
  play.onclick=()=>frame?stop():start(time>=length||all?0:time);
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',speed===.5)};
  one('.reset').onclick=()=>{stop();time=0;all=false;refresh()};
  one('.peak').onclick=()=>{stop();layout(false);all=true;time=reduced.matches?length:600;refresh()};
  range.oninput=()=>{const t=+range.value;stop();single();draw(t)};
  options.glow.onchange=refresh;
  function mode(){range.disabled=slow.disabled=reduced.matches;one('.reset').click()}
  reduced.addEventListener('change',mode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  layout(false);mode();
};

// 어린 별의 원화와 재질을 성장별 기쁨과 답례에서 공유한다.
window.makeJuniorStar=(star,level,prefix,height,tilt,options,smooth,gesture)=>{
    const id=star.id,light=starLightProfiles[id];
    const [gap,y,w,h,angle]=light.eye;
    const bud=level>=3?{...starBuds[id][level-3],eye:[gap,w,h,angle,2.4],y}:null;
    const {svg,draw}=youngPortrait(star,level,false,prefix,bud);
    const [,,colors,accent,duration]=starPalette.blends[id];
    const wash=starPalette.addWash(svg,prefix,[...colors,accent]);
    const flash=wash.querySelector('.accent');
    wash.setAttribute('opacity',.75);
    const body=svg.querySelector('.body'),face=body.querySelector('g:not(.wash)'),mouth=body.querySelector('.mouth');
    const style=starPortraitStyles[id];
    if(bud){
      mouth.setAttribute('fill',mouth.getAttribute('stroke'));
      mouth.setAttribute('stroke-width',level===3?2.25:2);
      mouth.setAttribute('stroke-linejoin','round');
      face.setAttribute('transform','translate('+-bud.inset+' '+bud.inset+')');
      mouth.setAttribute('transform',face.getAttribute('transform'));
      const base=body.firstElementChild.cloneNode(false);
      base.setAttribute('fill',light.base);base.setAttribute('opacity',level===3?.26:.48);
      wash.after(base);
      if(id==='night'||id==='mint'||id==='dew'){
        const edge=base.cloneNode(false);
        const uid=prefix+'bounce';
        svg.querySelector('defs').insertAdjacentHTML('beforeend',`<radialGradient id="${uid}" cx="48%" cy="97%" r="49%"><stop stop-color="${starMaterials[id].bounce}"/><stop offset="1" stop-color="${light.edge}" stop-opacity="0"/></radialGradient>`);
        edge.setAttribute('fill','url(#'+uid+')');edge.setAttribute('opacity',level===3?.4:.75);base.after(edge);
      }
    }
    const uid=prefix+'light';
    svg.querySelector('defs').insertAdjacentHTML('beforeend',`<radialGradient id="${uid}"><stop stop-color="${light.glow}"/><stop offset="1" stop-color="${light.edge}" stop-opacity="0"/></radialGradient>`);
    const core=body.firstElementChild.cloneNode(false);
    core.setAttribute('fill','url(#'+uid+')');face.before(core);
    const halo=document.createElementNS(svg.namespaceURI,'ellipse');
    halo.setAttribute('fill','url(#'+uid+')');halo.setAttribute('cx',50);halo.setAttribute('cy',50);
    if(level===4)body.prepend(halo);
    return {svg,render(ms,still){
      const t=Math.min(3000,ms);
      const u=t/(duration*(1+.13*Math.max(0,level-2)));
      const smile=still?Number(t>0):smooth(u/.33)-smooth((u-.65)/.35);
      const pulse=still?smile:smooth((u-.2)/.19)-smooth((u-.5)/.26);
      const pose=gesture?.(u,still);
      draw(pose?pose.face:smile,pose);

      flash.setAttribute('opacity',pulse*(level===1?.48:1));
      const breath=still?0:Math.sin(Math.PI*smooth((t-1800)/1200));
      const gain=options.glow.checked?(level-1)/4:0;
      core.setAttribute('opacity',gain*(.34+.42*pulse+(level>=3?.2*breath:0)));
      if(bud){
        const hop=still||pose?0:Math.sin(Math.PI*smooth((u-.14)/.59));
        const k=(level-2)/2;
        body.setAttribute('transform',`translate(0 ${-hop*height*k}) rotate(${hop*tilt*k} 50 50) `+body.getAttribute('transform'));
        // 공통 작은 입에서 각 성체의 입 너비, 높이, 두 곡선과 입꼬리로 이어진다.
        const [width,cy,top,bottom,slant]=[3,58,1.5,1.5,0].map((v,i)=>{
          const rest=style.rest[i]||0,joy=style[gesture?"love":"happy"][i]||0;
          return v+(rest+(joy-rest)*(pose?pose.face:smile)-v)*(level-2)/3;
        });
        const left=50-width,right=50+width;
        mouth.setAttribute('d',`M${left} ${cy+slant}Q50 ${cy+2*top} ${right} ${cy-slant}Q50 ${cy+2*bottom} ${left} ${cy+slant}Z`);
        if(level===4){
          const land=still?0:Math.sin(Math.PI*smooth((u-.58)/.34));
          halo.setAttribute('rx',48+6*land);halo.setAttribute('ry',48+6*land);
          halo.setAttribute('opacity',gain*(.45+.38*land+.15*breath));
        }
      }
    }};
  };
