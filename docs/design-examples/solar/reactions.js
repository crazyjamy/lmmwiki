// 같은 재생 위치에서 비교해도 각 별의 도약·착지·박동은 고유 시계를 따른다.
window.starReactionNotes={
  happy:['웃으며 뛰어오를 때 중심이 밝아지고, 착지할 때 빛이 바깥으로 퍼져요.',780],
  angry:['눈썹을 세우고 힘을 모은 뒤 윤곽이 밝아져요. 화가 가라앉으며 빛도 잦아들어요.',745],
  sad:['시선을 피하고 고개를 숙이면 바깥빛이 줄고 몸 안에 작은 빛만 남아요.',1510],
  surprise:['눈을 뜨며 짧게 빛나요. 놀란 뒤 한 번 더 살필 때는 빛이 잦아들어요.',485],
  love:['하트 눈과 함께 빛이 두 번 퍼져요. 두 번째 박동은 첫 번째보다 작아요.',875]
};
window.connectStarReaction=(actor,id,key,options,smooth,uid='pulse-'+id,mature=false)=>{
  const {svg,render}=actor,find=s=>svg.querySelector(s);
  const set=(el,attrs)=>{for(const k in attrs)el.setAttribute(k,attrs[k])};
  const paint=window.makeMaterial(actor,id,smooth,set,uid);
  const face=find('.face'),tint=find('.tint'),body=find('.color'),light=find('.light');
  const rim=find('.rim'),haze=find('.haze'),shadow=find('ellipse'),brows=svg.querySelectorAll('.brow');
  const eyes=svg.querySelectorAll('.eye'),profile=starLightProfiles[id],moon=id==='night';
  const [gap,y,w,h,tilt]=profile.eye;
  // 감정색은 발광 위에, 반사광과 무늬 및 얼굴 아래에 둔다.
  body.after(tint);
  const glyph={happy:id==='mint'?6:id==='night'?3:2,angry:8,sad:9,surprise:5,love:4}[key];
  face.insertAdjacentHTML('beforeend',`<g class="accentEyes">${[-1,1].map(sign=>
    `<g transform="translate(${50+sign*gap} ${y}) rotate(${-sign*tilt*.3}) scale(${-sign} 1)">${window.starEyeDrawing.glyph(glyph,sign===1,w,h)}</g>`).join('')}</g>`);
  const symbols=find('.accentEyes');
  actor.render=(ms,reduced)=>{
    const {t,state:s}=render(ms,reduced);
    const rise=(a,b)=>smooth((t-a)/(b-a));
    const pulse=(a,b,c,d)=>rise(a,b)-rise(c,d);
    const beat=s[10],breath=rise(1800,2255)-rise(2255,3000);
    let power=0,spread=0,edge=0,accent=0;
    if(key==='happy'){
      power=pulse(300,550,650,1040);
      spread=pulse(715,870,948,1360);
      accent=pulse(id==='soot'?400:275,510,935,1240);
    }else if(key==='angry'){
      edge=pulse(395,570,815,1550);
      power=.36*edge;
      accent=pulse(418,546,1080,1430);
    }else if(key==='sad'){
      spread=-.85*rise(300,1160);
      power=-.32*rise(425,1230);
      accent=pulse(330,482,668,953);
    }else if(key==='surprise'){
      power=pulse(287,370,420,670);
      spread=.65*pulse(321,446,482,740);
      accent=pulse(310,388,495,704);
    }else{
      power=beat;spread=beat;
      accent=pulse(352,530,1080,1260);
    }
    const b=.28+.42*power+.22*breath;
    const u=s[8]*.44,v=key==='sad'?.34*s[4]:-.17*s[8];
    const on=options.glow.checked;
    paint(u,v,0,1,.65,on,2,{reaction:true,breath:b,tip:s[2]*.22,y:s[1]});
    // 움브라의 벨벳 테두리도 몸의 변형을 따른다.
    const path=tint.getAttribute('d');
    if(id==='soot')find('.extra path').setAttribute('d',path);
    const ink=on?profile.ink:(moon||id==='soot'?'#292040':profile.ink);
    brows.forEach(el=>el.setAttribute('stroke',ink));
    // 눈꺼풀을 잠깐 좁혀 두 눈 모양이 겹쳐 읽히지 않도록 교체한다.
    const mix=options.symbol.checked?smooth((accent-.39)/.22):0;
    const k=(moon?.86:1)*(.8+.2*mix+.12*beat+.07*power);
    set(symbols,{color:ink,opacity:mix,transform:`translate(50 ${y}) scale(${k}) translate(-50 ${-y})`});
    eyes.forEach(el=>{
      const squash=options.symbol.checked?1-.6*smooth(accent/.48):1;
      set(el,{opacity:1-mix,transform:`translate(0 ${y}) scale(1 ${squash}) translate(0 ${-y}) ${el.getAttribute('transform')}`});
    });
    if(key==='angry')brows.forEach(el=>el.setAttribute('opacity',+el.getAttribute('opacity')*(1-mix)));
    if(on){
      // 성장 완료 시에는 기존 정점보다 어두운 잔광만 남긴다.
      let boost=.28*power+.37*spread+.16*edge;
      if(mature&&key!=='sad'){
        const start=key==='surprise'?390:key==='angry'?600:870;
        boost=Math.max(boost,.14*pulse(start-150,start,start+80,start+1050));
      }
      const halo=.22+boost;
      const radius=1+.19*spread+.035*power;
      set(haze,{opacity:Math.max(.015,halo),transform:`translate(50 50) scale(${radius}) translate(-50 -50)`});
      set(light,{opacity:.68+.31*power+.10*breath});
      set(rim,{opacity:Math.min(1,(id==='dew'?.16:.49)+.48*edge+.19*spread)});
      // 슬픔은 몸의 고유색을 유지한 채 바깥빛만 줄인다.
      set(body,{opacity:.85+.13*power});
    }
    const height=Math.max(0,-s[1]),press=Math.max(0,1-s[3]);
    set(shadow,{cx:50+s[0]*.65,rx:Math.max(17,37-height*.82+press*46),
      ry:5+height*.14+press*9,opacity:Math.max(.16,.61-height*.021+press)});
  };
};
