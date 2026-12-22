// 반사광의 폭·높이·강도와 이동량, 가장자리 음영과 아래쪽 반사색을 재질별로 정한다.
window.starMaterials={
  crumb:{label:'젤리',shade:'#9f425c',bounce:'#ffdb87',shine:[20,9,.94,8],lift:7},
  soot:{label:'벨벳',shade:'#180937',bounce:'#a57cff',shine:[32,25,.19,3],lift:2},
  pink:{label:'마시멜로',shade:'#aa477f',bounce:'#ffbbcf',shine:[36,22,.59,4],lift:3},
  mint:{label:'진주',shade:'#4b549b',bounce:'#f6bfff',shine:[33,8,.92,12],lift:7},
  night:{label:'오팔',shade:'#110b53',bounce:'#40dbfc',shine:[20,12,.54,6],lift:3},
  dew:{label:'물방울',shade:'#3436af',bounce:'#95fffb',shine:[17,7,.9,9],lift:5}
};

window.makeMaterial=(actor,id,smooth,set)=>{
  const uid='finish-'+id,{svg}=actor,find=s=>svg.querySelector(s);
  const material=window.starMaterials[id],rhythm=window.starIdleProfiles[id];
  const paint=window.makeStarLight(id,actor,uid);
  const pattern=find('.star-pattern'),clip=find('clipPath').id,face=find('.face');
  const shadow=find('ellipse'),mouth=find('.mouth'),eyes=svg.querySelectorAll('.eye');
  const [gap,eyeY]=starLightProfiles[id].eye;
  const moon=id==='night',drop=id==='dew';
  const path=find('.tint').getAttribute('d');
  // 원화의 각 무늬를 따로 투영한다. 별, 사선, 물결은 원래 경로의 각 M으로 나뉜다.
  const original=pattern.querySelector('path');
  if(original){
    for(const part of original.getAttribute('d').match(/M[^M]+/g)){
      const mark=original.cloneNode(false);
      mark.setAttribute('d',part);pattern.append(mark);
    }
    original.remove();
  }
  const marks=Array.from(pattern.children,node=>{
    const box=node.getBBox();
    return {node,x:box.x+box.width/2,y:box.y+box.height/2};
  });
  pattern.setAttribute('opacity',1);
  const soft=(key,color)=>`<radialGradient id="${uid}-${key}"><stop stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  const extras={
    crumb:'<ellipse cx="32" cy="42" rx="5.6" ry="2.3" transform="rotate(-21 32 42)" fill="#fffdf1" opacity=".76"/><circle cx="41" cy="38" r="1.5" fill="#fff"/>',
    soot:`<path d="${path}" stroke="#dcc0ff" stroke-width="3" fill="none" opacity=".48" filter="url(#${uid}-blur)"/>`,
    pink:'<ellipse cx="50" cy="26" rx="29" ry="15" fill="url(#finish-pink-white)" opacity=".46"/>',
    mint:`<ellipse cx="52" cy="55" rx="52" ry="11" transform="rotate(-33 52 55)" fill="url(#${uid}-bounce)" opacity=".58"/>
      <ellipse cx="53" cy="62" rx="52" ry="6" transform="rotate(-33 53 62)" fill="url(#${uid}-aqua)" opacity=".72"/>`,
    night:`<ellipse cx="33" cy="36" rx="26" ry="13" fill="url(#${uid}-aqua)" opacity=".75"/>
      <ellipse cx="46" cy="72" rx="40" ry="11" fill="url(#${uid}-lilac)" transform="rotate(16 46 72)"/>`,
    dew:`<path d="${path}" class="wet" stroke="#ddffff" stroke-width="4.5" fill="none" opacity=".6"/>
      <path d="M27 54Q28 48 35 41" stroke="white" stroke-width="3.6" stroke-linecap="round" fill="none"/><circle cx="26" cy="61" r="1.8" fill="white"/>
      <ellipse cx="54" cy="79" rx="25" ry="7" fill="url(#${uid}-aqua)"/>`
  };
  pattern.insertAdjacentHTML('beforebegin',`<defs>
    <radialGradient id="${uid}-shade" cx=".41" cy=".31" r=".63"><stop offset=".32" stop-color="${material.shade}" stop-opacity="0"/><stop offset="1" stop-color="${material.shade}" stop-opacity=".65"/></radialGradient>
    ${soft('white','#fffdf7')}${soft('bounce',material.bounce)}${soft('aqua','#94fffb')}${soft('lilac','#e398ff')}${soft('floor','#020318')}
    </defs><g class="surface" clip-path="url(#${clip})">
      <rect class="shade" width="100" height="100" fill="url(#${uid}-shade)"/>
      <ellipse class="bounce" cx="55" cy="82" rx="36" ry="11" fill="url(#${uid}-bounce)"/>
      <g class="extra">${extras[id]}</g>
      <ellipse class="specular" fill="url(#${uid}-white)"/>
    </g>`);
  const layer=find('.surface'),shade=find('.shade'),extra=find('.extra'),spark=find('.specular'),bounce=find('.bounce');
  const wet=find('.wet'),tint=find('.tint');
  return (u,v,time,density,darkness,glow,mode)=>{
    const phase=((time+rhythm.offset)%rhythm.period)/rhythm.period;
    const b=window.starBreath(phase,smooth),lift=material.lift*b;
    const tip=drop?2*u+b:0;
    paint({x:0,y:-lift,angle:u*3,scale:1+rhythm.depth*b,lids:moon?[1,1]:[0,id==='mint'?1:0],look:[u*1.5,v],breath:b,tip},2,glow?.85:0);
    const unique=mode===2;
    layer.style.display=mode?'':'none';
    if(mode){
      const [w,h,alpha,travel]=unique?material.shine:[23,10,.86,8];
      set(shade,{opacity:unique&&id==='pink'?.42:.79});
      set(spark,{rx:w,ry:h,opacity:alpha,transform:`translate(${(moon?34:39)-travel*u} ${33-6*v}) rotate(${-32+u*12})`});
      set(bounce,{opacity:unique?.79:.44});
      extra.style.display=unique?'':'none';
      if(wet)set(wet,{d:tint.getAttribute('d')});
      if(id!=='soot'&&!drop)set(extra,{transform:`translate(${-travel*u*.61} ${-4*v})`});
    }
    const dx=u*(moon?2.4:8),dy=v*(moon?3:5);
    if(mode){
      // 초승달은 원래 얼굴의 보정 좌표와 배율을 유지한다.
      face.setAttribute('transform',`translate(${dx} ${dy}) ${face.getAttribute('transform')}`);
      eyes.forEach((eye,k)=>{
        const sign=k?1:-1,x=50+sign*gap;
        eye.setAttribute('transform',`translate(${x-sign*1.4*u*u} ${eyeY+sign*u*v}) scale(${1-.15*sign*u-.1*u*u} ${1-.08*v*v}) translate(${-x} ${-eyeY}) ${eye.getAttribute('transform')}`);
      });
      set(mouth,{transform:`translate(${50-u} ${57-v*v}) rotate(${6*u}) scale(${1-.16*u*u} 1) translate(-50 -57)`});
    }
    for(const {node,x,y} of marks){
      if(!mode){node.removeAttribute('transform');set(node,{opacity:.24*density});continue}
      const a=(x-50)/34,c=(y-50)/34,z=Math.sqrt(Math.max(.01,1-a*a-c*c));
      const turn=u*.4,tilt=v*.21;
      const tx=a*Math.cos(turn)+z*Math.sin(turn),tz=z*Math.cos(turn)-a*Math.sin(turn);
      const ty=c*Math.cos(tilt)+tz*Math.sin(tilt),front=tz*Math.cos(tilt)-c*Math.sin(tilt);
      const angle=Math.atan2(ty,tx)*180/Math.PI;
      set(node,{opacity:.42*density*smooth((front-.14)/.86),
        transform:`translate(${50+tx*34} ${50+ty*34}) rotate(${angle}) scale(${.3+.7*front} 1) rotate(${-angle}) translate(${-x} ${-y})`});
    }
    set(shadow,mode?{cx:52+3*u,cy:93+v,rx:37-lift,ry:6+.18*lift,opacity:darkness*(.93-.05*lift),fill:`url(#${uid}-floor)`}:
      {cx:50,cy:92,rx:29-lift*.55,ry:3.6,opacity:darkness*(.48-lift*.018),fill:'#090d16'});
  };
};
