// 수치는 원화에 더하는 빛의 비교 기준이다. Lv.5의 40%는 3-8의 솔라를 그대로 사용한다.
window.solarStages=['우주먼지','빛방울','별싹','아기별','별','성장 완료'].map((name,i)=>({
  id:'level-'+(i+1),name:'Lv.'+(i+1)+' '+name,shape:'blob',
  power:Math.min(i,4)*10,label:['원화','작은 빛','호흡광','옅은 후광','금빛 확산','느린 잔광'][i]
}));
window.radiancePeak={happy:860,angry:800,sad:1580,surprise:515,love:935};
window.radianceHint=(id,time,on)=>{
  if(!on)return '추가 발광을 껐어요. 원화에 남아 있는 빛과 표정을 비교해 보세요.';
  if(!time)return '감정에 마우스를 올리거나 탭하세요. ‘대표 순간’에서 자체 발광을 껐다 켜면 원화와 비교할 수 있어요.';
  return {
    happy:'뛰어오를 때 몸 안이 밝아져요. Lv.4부터 착지할 때 빛이 밖으로 퍼져요.',
    angry:'힘을 모은 뒤 빛이 또렷해져요. Lv.5부터 가장자리에 금빛이 모여요.',
    sad:'몸을 숙이며 바깥빛이 줄어들어요. 안쪽의 작은 빛은 남아 있어요.',
    surprise:'눈을 크게 뜰 때 짧게 빛나요. Lv.6은 조금 늦게 눈을 떠요.',
    love:'Lv.2·3은 한 번, Lv.4부터 두 번 빛나요. Lv.5와 Lv.6은 같은 세기로 서로 다른 속도로 반응해요.'
  }[id];
};
window.buildRadiance=(root,key,options,tools,cycle,matureRate,makeAdult)=>{
  const {smooth}=tools;
  return Array.from(root.querySelectorAll('.pair div'),(cell,i)=>{
    const level=i+1,stage=window.solarStages[i],prefix='growth-light-'+level+'-';
    const adult=level>=5,senior=level===6;
    const actor=adult?makeAdult(prefix):window.makeYoungSolar(level,tools,prefix);
    const {svg}=actor;
    cell.querySelector('svg')?.remove();
    cell.querySelector('small').textContent=stage.label;
    cell.querySelector('span').textContent=stage.power+'%';
    svg.setAttribute('viewBox','-9 -23 118 129');
    cell.append(svg);
    if(adult){
      window.connectStarReaction(actor,'crumb',key,options,smooth,prefix+'pulse',senior);
      return {render:(ms,still)=>actor.render(Math.min(cycle,senior?ms/matureRate:ms),still)};
    }
    const {surface,light,mouth}=actor;
    mouth?.classList.add('mouth');
    light.classList.add('tint');
    const core=surface.cloneNode(false);
    const halo=document.createElementNS(svg.namespaceURI,'ellipse');
    if(level>1){
      svg.querySelector('defs').insertAdjacentHTML('beforeend',`
        <radialGradient id="${prefix}core" r="${level===2?'.31':'.58'}">
          <stop stop-color="#fffef4"/><stop offset=".52" stop-color="#fff6bc" stop-opacity=".7"/>
          <stop offset="1" stop-color="#ffd68e" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${prefix}halo">
          <stop stop-color="#ffe8aa"/><stop offset=".5" stop-color="#ffcb84" stop-opacity=".48"/><stop offset=".8" stop-color="#ffbd99" stop-opacity=".09"/>
          <stop offset="1" stop-color="#ffa3a0" stop-opacity="0"/>
        </radialGradient>`);
      core.setAttribute('fill','url(#'+prefix+'core)');
      surface.after(core);
      if(level===4){
        halo.setAttribute('fill','url(#'+prefix+'halo)');
        halo.setAttribute('cx',50);halo.setAttribute('cy',49);
        surface.before(halo);
      }
    }
    return {render(ms,still){
      const t=Math.min(ms,cycle);
      actor.draw(key,t,false,still);
      if(level===1)return;
      const rise=(a,b)=>smooth((t-a)/(b-a));
      const arc=(a,b)=>Math.sin(Math.PI*rise(a,b));
      const breath=level>=3?arc(1800,3000):0;
      let pulse=0,spread=0;
      if(key==='happy'){pulse=arc(305,771);spread=arc(706,1100)}
      if(key==='angry')pulse=rise(390,556)-rise(810,1420);
      if(key==='surprise')pulse=arc(287,719);
      if(key==='sad')spread=-.88*rise(300,1150);
      if(key==='love')pulse=spread=arc(445,818)+(level===4?.62*arc(820,1150):0);
      const on=options.glow.checked;
      core.setAttribute('opacity',on?stage.power/40*(.61+.39*pulse+.21*breath):0);
      if(level===4){
        const radius=50+5*spread;
        halo.setAttribute('rx',radius);halo.setAttribute('ry',radius);
        halo.setAttribute('opacity',on?.29*(1+spread+.22*pulse+.2*breath):0);
      }
    }};
  });
};
