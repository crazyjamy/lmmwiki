// 한 시계로 같은 감정을 그리되 어린 솔라는 점눈, 자세, 작은 입만 사용한다.
window.makeYoungSolar=(level,{smooth,eyeShape})=>{
  const second=level===2;
  const host=document.createElement('div');
  host.innerHTML=`<svg aria-hidden="true">
    <ellipse cx="50" cy="92" rx="18" ry="2.6" fill="#090d16" opacity=".46"/>
    <g class="pose">${window.solarYoung[level-1]}</g></svg>`;
  const svg=host.firstElementChild,pose=svg.querySelector('.pose');
  const face=svg.querySelector('.pet-gaze'),mouth=svg.querySelector('.dust-mouth');
  const ns=svg.namespaceURI;
  const eyes=[...svg.querySelectorAll('.star-eye')].map(group=>{
    const path=document.createElementNS(ns,'path');
    path.setAttribute('stroke','#352743');
    path.setAttribute('stroke-linecap','round');
    path.setAttribute('stroke-linejoin','round');
    group.replaceChildren(path);
    return path;
  });
  const shadow=svg.querySelector('ellipse');
  const surface=svg.querySelector('.dust-body > path');
  const light=surface.cloneNode(false);
  if(second)surface.after(light);
  const hues={happy:'#fff5aa',angry:'#ff6e48',sad:'#87bcea',surprise:'#fffdfa',love:'#ff8fa7'};
  // 원화 내부에 이미 적용된 레벨별 크기를 유지한 상태에서 바닥을 맞춘다.
  const floor=second?70.75:69.76;
  const set=(el,attrs)=>{for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)};
  function draw(id,time,large,still){
    const zoom=large?(second?1.53:1.6):1;
    const t=time;
    const rise=(a,b)=>smooth((t-a)/(b-a));
    const pulse=(a,b,c,d)=>rise(a,b)-rise(c,d);
    const arc=(a,b)=>Math.sin(Math.PI*rise(a,b));
    const breath=arc(1800,3000);
    let close=0,bend=-1.5,size=1,high=1,gx=0,gy=0,angle=0,squish=0,y=0,x=0,tint=0;
    const strength=second?1:.6;
    if(id==='happy'){
      close=pulse(205,410,950,1300)+.18*rise(1350,1550);
      bend=second?-2:-1.65;
      squish=.04*arc(195,393)-.025*arc(380,746)+.03*arc(710,945);
      y=second?-2.9*arc(335,812):-.6*arc(320,865);
      angle=strength*2.4*arc(340,948);
      tint=.11*pulse(280,590,950,1630);
    }else if(id==='angry'){
      const press=pulse(125,390,782,1350);
      squish=.12*press+.03*rise(435,750);
      high=1-.41*rise(150,424)+.12*rise(870,1350);
      gy=1.5*press;
      x=second?1.25*Math.sin((t-445)/42)*arc(445,886):0;
      tint=.14*pulse(220,562,974,1580);
    }else if(id==='sad'){
      close=rise(285,635);bend=1.65;
      gy=2.35*rise(115,795);gx=-.95*rise(150,622);
      angle=-4.3*strength*rise(310,1010);
      squish=.08*rise(274,1030)+.025*arc(1000,1540);
      tint=.105*rise(380,1190);
    }else if(id==='surprise'){
      const pop=arc(283,750);
      size=1+.19*rise(280,381)+.14*pop;
      gx=-1.48*pulse(18,132,335,715);gy=-1.15*rise(280,462);
      close=pulse(146,223,262,315);bend=1.1;
      squish=.067*arc(140,303)-.078*pop+.036*arc(700,943);
      y=-2.7*strength*pop;angle=-4*strength*arc(306,840);
      tint=.12*pulse(270,401,470,865);
    }else{
      const lean=rise(104,725)-.35*rise(1350,1750);
      close=pulse(357,626,1215,1530);bend=-1.35;
      gx=1.15*pulse(61,290,328,651);
      x=2.4*strength*lean;angle=4.8*strength*lean;
      squish=-.032*arc(415,891)-(second?.021*arc(881,1220):0);
      tint=.125*pulse(296,688,1070,1760);
    }
    if(still&&time){
      close={happy:1,angry:0,sad:1,surprise:0,love:1}[id];
      x=y=angle=squish=0;
      if(id==='love')gx=1.4;
      tint=.1;
    }
    const sy=1-strength*squish+.008*strength*breath;
    const sx=1+(1-sy)*.72;
    set(pose,{transform:`translate(${50+x} ${90+y}) rotate(${angle}) scale(${zoom*sx} ${zoom*sy}) translate(-50 ${-floor})`});
    set(shadow,{rx:(second?14.5:12.2)*zoom*sx,opacity:.46+.032*y});
    if(second)set(light,{fill:hues[id],opacity:tint});
    set(face,{transform:`translate(${gx*strength} ${gy*strength})`});
    eyes.forEach((path,i)=>{
      const w=(1-close)*2.5*size+close*3.65;
      set(path,eyeShape([i?59:41,48,w,3.6*size*high,0],bend,close));
    });
    if(mouth){
      const curve={happy:1.4,angry:-3,sad:-5,surprise:-3,love:.8}[id];
      const amount=rise(241,615);
      set(mouth,{d:`M47 58Q50 ${61+curve*amount} 53 58`});
    }
  }
  return {svg,draw};
};
