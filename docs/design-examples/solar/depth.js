// 솔라의 앞면을 완만한 구면으로 근사한다. 좌표는 원화의 100×100 공간이다.
window.mountSolarDepth=(root,reduced,smooth,create,models)=>{
  const sizes=window.solarSizes['390×844'][4];
  let mode=2;
  const labels=models?models.map(m=>window.starMaterials[m.id].label):['기존 솔라','곡면 무늬','음영과 반사광','얼굴과 그림자'];
  const fields=[['yaw','좌우',-32,32,22],['pitch','상하',-22,22,0],['pattern','무늬 농도',0,100,65],['shadow','바닥 그림자',0,100,65]];
  root.innerHTML=`<style>
    :host{display:block;container-type:inline-size;color:#edf2ff;font-size:14px;line-height:1.5}
    *{box-sizing:border-box}button,select,input{font:inherit;cursor:pointer;accent-color:#ccbaff}
    button,select{background:#252f43;color:inherit;border:1px solid #43516a;border-radius:11px;padding:5px 11px;min-height:44px}
    button[aria-pressed=true]{background:#d6ceff;color:#241f44}button:hover{border-color:#c5b7ff}
    button:disabled{opacity:.5;cursor:default}:focus-visible{outline:2px solid #cfc4ff}
    header,footer,label{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    header{margin-bottom:12px}header label,footer button:last-child{margin-left:auto}
    header input{width:18px;height:18px}
    section{background:#1c2535;border-radius:18px;overflow:hidden;border:1px solid #374361}
    .stage{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));background:#35415b;gap:1px}
    figure{margin:0;background:radial-gradient(ellipse at 46% 110%,#34305a,transparent 63%),#10182d;overflow:hidden}
    .art{height:clamp(178px,28cqi,240px);display:grid;place-items:center;touch-action:none;cursor:crosshair}
    svg{display:block;width:min(80%,176px);overflow:visible;pointer-events:none}.glint{display:none}
    figcaption{text-align:center;font-size:13px;background:#172135;padding:9px 1px}
    b{color:#d4c5ff;margin-right:6px}article{padding:14px}
    .settings{display:grid;grid-template-columns:1fr 1fr;gap:4px 22px;margin:8px 0 12px}
    .settings label{justify-content:space-between;gap:0;font-size:13px}
    output{font-variant-numeric:tabular-nums;color:#d4c5ff}
    input[type=range]{width:100%;margin:0;height:32px}
    p{color:#c8d3e6;margin:0;font-size:13px;word-break:keep-all}
    @container(max-width:630px){.stage{grid-template-columns:repeat(2,minmax(0,1fr))}.art{height:clamp(145px,48cqi,204px)}
    figcaption{font-size:12px;padding:6px 0}button,select{font-size:13px;padding:4px 7px}article{padding:11px}
    .settings{column-gap:15px}footer{gap:5px}}
    .views{display:flex;gap:6px;margin-bottom:10px}.views button{flex:1}
    .six{grid-template-columns:repeat(3,minmax(0,1fr))}
    .six .art{height:clamp(128px,30cqi,216px)}
    .six figcaption{word-break:keep-all}
    @container(max-width:520px){.six figcaption b{display:block;margin:0}.six .art{height:clamp(100px,32cqi,157px)}.views button{padding:5px 1px}}
  </style>
  ${models?'<div class="views"><button aria-pressed="false">기존 발광</button><button aria-pressed="false">공통 음영</button><button aria-pressed="true">고유 재질</button></div>':''}
  <header><select aria-label="표시 크기"><option value="large">확대 비교</option>
    ${Object.entries({dock:'교감 패널',room:'은하계',catalog:'별 도감',detail:'별 상세'}).map(([k,v])=>`<option value="${k}">${v} · ${+sizes[k][0].toFixed(2)}px</option>`).join('')}</select>
    <label><input type="checkbox" checked>고유 발광</label></header>
  <section><div class="stage${models?' six':''}">${labels.map((v,i)=>`<figure><div class="art"></div><figcaption><b>${models?models[i].name:'ABCD'[i]}</b><span>${v}</span></figcaption></figure>`).join('')}</div>
  <article><p></p><div class="settings">${fields.map(([key,label,min,max,v])=>`<label>${label}<output for="${key}"></output><input type="range" aria-label="${label}" id="${key}" min="${min}" max="${max}" value="${v}"></label>`).join('')}</div>
  <footer><button class="play">자동 회전</button><button class="front">정면</button><button class="slow" aria-pressed="false">0.5배속</button></footer></article></section>`;
  const q=s=>root.querySelector(s),play=q('.play'),slow=q('.slow'),glow=q('header input');
  const inputs=fields.map(([name])=>q('#'+name));
  const set=(node,attrs)=>{for(const k in attrs)node.setAttribute(k,attrs[k])};
  const actors=Array.from(root.querySelectorAll('.art'),(box,i)=>{
    if(models){
      const model=models[i],actor=create('material-',model);
      box.append(actor.svg);actor.svg.setAttribute('viewBox','0 0 100 100');
      return window.makeMaterial(actor,model.id,smooth,set);
    }
    const uid='volume-'+i,actor=create(uid+'-'),svg=actor.svg;
    const paint=window.makeStarLight('crumb',actor,uid);
    box.append(svg);svg.setAttribute('viewBox','0 0 100 100');
    const get=s=>svg.querySelector(s),pattern=get('.star-pattern'),shadow=get('ellipse'),face=get('.face');
    const eyes=svg.querySelectorAll('.eye'),mouth=get('.mouth');
    const marks=[[38,30,6],[64,68,5]];
    if(i){
      pattern.innerHTML=marks.map(()=>'<path/>').join('');
      pattern.setAttribute('opacity',1);
    }
    if(i>=2){
      const clip=get('clipPath').id;
      pattern.insertAdjacentHTML('beforebegin',`<defs>
        <radialGradient id="${uid}-shade" cx=".39" cy=".31" r=".66">
          <stop offset=".33" stop-color="#da737e" stop-opacity="0"/><stop offset=".78" stop-color="#b4536d" stop-opacity=".21"/>
          <stop offset="1" stop-color="#653461" stop-opacity=".47"/></radialGradient>
        <radialGradient id="${uid}-spark"><stop stop-color="#fffdf4" stop-opacity=".94"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <radialGradient id="${uid}-bounce"><stop stop-color="#ffdfac" stop-opacity=".85"/><stop offset="1" stop-color="#ffc8db" stop-opacity="0"/></radialGradient>
        </defs><g clip-path="url(#${clip})"><rect width="100" height="100" fill="url(#${uid}-shade)"/>
        <ellipse class="spark" rx="23" ry="10" fill="url(#${uid}-spark)"/>
        <ellipse cx="63" cy="87" rx="35" ry="9" fill="url(#${uid}-bounce)"/></g>`);
    }
    if(i===3){
      shadow.insertAdjacentHTML('beforebegin',`<defs><radialGradient id="${uid}-floor"><stop stop-color="#020316"/><stop offset=".5" stop-color="#08091f" stop-opacity=".72"/><stop offset="1" stop-color="#06071a" stop-opacity="0"/></radialGradient></defs>`);
      shadow.setAttribute('fill',`url(#${uid}-floor)`);
    }
    const spark=get('.spark'),paths=pattern.querySelectorAll('path');
    return (yaw,pitch,breath,jump,land,density,darkness)=>{
      const u=yaw/32,v=pitch/22;
      paint({x:0,y:-jump*9,angle:2*u,scale:1+.031*breath-.065*land,lids:[0,0],look:[u*1.5,v],breath},2,glow.checked?.85:0);
      if(i===0)pattern.setAttribute('opacity',.24*density);
      else marks.forEach(([x,y,r],j)=>{
        // 무늬의 꼭짓점을 구면 위에서 회전하고 정면에 가까울수록 진하게 한다.
        const turn=yaw*Math.PI/240,tilt=pitch*Math.PI/340;
        const project=(a,b)=>{
          const z=Math.sqrt(Math.max(0,32*32-a*a-b*b));
          const left=a*Math.cos(turn)+z*Math.sin(turn),depth=z*Math.cos(turn)-a*Math.sin(turn);
          return [50+left,50+b*Math.cos(tilt)+depth*Math.sin(tilt),(depth*Math.cos(tilt)-b*Math.sin(tilt))/32];
        };
        const [mx,my,z]=project(x-50,y-50);
        // 얼굴이 고정된 B와 C에서는 눈·입에 가까워진 무늬를 부드럽게 지운다.
        const gap=Math.hypot(Math.max(0,Math.abs(mx-50)-12),Math.max(0,Math.abs(my-53)-6));
        const visibility=i===3?1:smooth((gap-1)/6);
        const d=Array.from({length:8},(_,n)=>{
          const angle=n*Math.PI/4,size=n%2?r*.46:r;
          const [sx,sy]=project(x-50+size*Math.cos(angle),y-50+size*Math.sin(angle));
          return (n?'L':'M')+sx.toFixed(2)+' '+sy.toFixed(2);
        }).join('')+'Z';
        set(paths[j],{d,opacity:density*.42*smooth((z-.14)/.86)*visibility});
      });
      if(spark)set(spark,{transform:`translate(${38-8*u} ${33-6*v}) rotate(${-32+12*u})`});
      if(i===3){
        // 가까운 눈은 조금 넓히고 먼 쪽은 곡면을 따라 좁힌다.
        const shift=9*u,dy=6*v;
        set(face,{transform:`translate(${shift} ${dy})`});
        eyes.forEach((eye,k)=>{
          const sign=k?1:-1,x=50+sign*9.6;
          set(eye,{transform:`translate(${x-sign*1.55*u*u} ${47.7+sign*u*v}) scale(${1-.15*sign*u-.10*u*u} ${1-.07*sign*u-.08*v*v}) translate(${-x} -47.7)`});
        });
        set(mouth,{transform:`translate(${50-1.65*u} ${56.6-v*v}) rotate(${u*6}) scale(${1-.18*u*u} ${1-.09*v*v}) translate(-50 -56.6)`});
        set(shadow,{cx:52+u*3,cy:93+v,rx:36+land*6-jump*10,ry:5+2*jump+land,opacity:darkness*(.86+.12*land-.49*jump)});
      }else shadow.setAttribute('opacity',darkness*(.48-.16*jump));
    };
  });
  let frame=0,time=0,last=0,speed=1,startTime=0,fromX=0,fromY=0;
  function render(){
    const [yaw,pitch,density,darkness]=inputs.map(el=>+el.value);
    const phase=(time%3.8)/3.8,breath=window.starBreath(phase,smooth);
    const jump=Math.sin(Math.PI*smooth((phase-.31)/.37)),land=Math.sin(Math.PI*smooth((phase-.65)/.19));
    if(models)actors.forEach(draw=>draw(yaw/32,pitch/22,time,density/65,darkness/100,glow.checked,mode));
    else actors.forEach(draw=>draw(yaw,pitch,breath,jump,land,density/65,darkness/100));
    inputs.forEach((el,i)=>el.previousElementSibling.textContent=el.value+(i<2?'°':'%'));
  }
  function stop(){cancelAnimationFrame(frame);frame=0;play.textContent='자동 회전'}
  function tick(now){
    time+=Math.max(0,now-last)*speed/1000;last=now;
    const blend=smooth((time-startTime)/.55);
    inputs[0].value=fromX*(1-blend)+blend*31*Math.sin(time*Math.PI/3.8);
    inputs[1].value=fromY*(1-blend)+blend*18*Math.sin(time*Math.PI/1.9);
    render();frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
    if(frame)return stop();
    startTime=time;fromX=+inputs[0].value;fromY=+inputs[1].value;
    last=performance.now();play.textContent='일시정지';frame=requestAnimationFrame(tick);
  };
  slow.onclick=()=>{speed=speed===1?.5:1;slow.setAttribute('aria-pressed',String(speed===.5))};
  function aim(x,y){
    stop();inputs[0].value=x;inputs[1].value=y;render();
  }
  q('.front').onclick=()=>{time=0;aim(0,0)};
  for(const art of root.querySelectorAll('.art')){
    const point=e=>{
      const rect=art.getBoundingClientRect();
      aim(64*((e.clientX-rect.left)/rect.width-.5),44*((e.clientY-rect.top)/rect.height-.5));
    };
    art.onpointerdown=e=>{art.setPointerCapture(e.pointerId);point(e)};
    art.onpointermove=e=>{
      if(art.hasPointerCapture(e.pointerId)||(e.pointerType==='mouse'&&!frame&&!reduced.matches))point(e);
    };
  }
  inputs.forEach((el,i)=>el.oninput=()=>{if(i<2)stop();render()});
  glow.onchange=render;
  const views=root.querySelectorAll('.views button');
  views.forEach((button,index)=>button.onclick=()=>{
    mode=index;
    views.forEach((el,k)=>el.setAttribute('aria-pressed',String(k===mode)));
    root.querySelectorAll('figcaption span').forEach((el,k)=>el.textContent=mode===2?labels[k]:mode===1?'공통 음영':'기존 발광');
    render();
  });
  q('select').onchange=e=>{
    const width=sizes[e.target.value]?.[0];
    if(models){
      const stage=q('.stage');
      stage.style.gridTemplateColumns=width>90?'repeat(2,minmax(0,1fr))':'';
      stage.querySelectorAll('.art').forEach(box=>box.style.minHeight=width>90?'149px':'');
    }
    root.querySelectorAll('svg').forEach(svg=>svg.style.width=width?width+'px':'');
  };
  function motionPreference(){
    stop();play.disabled=slow.disabled=reduced.matches;
    q('p').textContent=reduced.matches?'동작 줄이기 · 각도 조절이나 드래그로 비교하세요.':'별 위에서 마우스를 움직이거나 드래그하세요. 자동 회전 중 별을 누르면 직접 조절할 수 있어요.';
    if(models&&!reduced.matches)q('p').textContent='별 위에서 마우스를 움직이거나 드래그해 보세요. 각도를 고정하고 공통 음영과 고유 재질을 바꿔 볼 수 있어요.';
    if(reduced.matches)time=0;
    render();
  }
  reduced.addEventListener('change',motionPreference);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  motionPreference();
};
