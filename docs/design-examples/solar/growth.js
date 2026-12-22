// 한 시계로 같은 감정을 그리되 어린 솔라는 점눈, 자세, 작은 입만 사용한다.
window.makeYoungSolar=(level,{smooth,eyeShape},prefix='')=>{
  const second=level>=2,mid=level>=3,advanced=level===4;
  const host=document.createElement('div');
  host.innerHTML=`<svg aria-hidden="true">
    <ellipse cx="50" cy="92" rx="18" ry="2.6" fill="#090d16" opacity=".46"/>
    <g class="pose">${window.solarYoung[level-1].replaceAll('junior',prefix+'junior')}</g></svg>`;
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
  // Lv.4부터 화남과 슬픔을 짧은 눈썹으로 구분한다.
  const brows=advanced?eyes.map(()=>{
    const path=document.createElementNS(ns,'path');
    path.setAttribute('stroke','#352743');
    path.setAttribute('stroke-width','1.35');
    path.setAttribute('stroke-linecap','round');
    face.append(path);
    return path;
  }):[];
  const shadow=svg.querySelector('ellipse');
  const surface=svg.querySelector('.dust-body > path');
  const light=surface.cloneNode(false);
  if(second)surface.after(light);
  const hues={happy:'#fff5aa',angry:'#ff6e48',sad:'#87bcea',surprise:'#fffdfa',love:'#ff8fa7'};
  // 원화 내부에 이미 적용된 레벨별 크기를 유지한 상태에서 바닥을 맞춘다.
  const floor=[0,69.76,70.75,75.72,82.87][level];
  const set=(el,attrs)=>{for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)};
  function draw(id,time,large,still){
    const zoom=large&&!mid?(second?1.53:1.6):1;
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
    let brow=0,open=0;
    if(mid){
      const fade=rise(180,530);
      const weight=advanced?1:.65;
      tint*=advanced?1.95:1.4;
      if(id==='happy'){
        const hop=arc(305,771);
        y=-(advanced?10.5:6)*hop-(advanced?2.4*arc(855,1070):0);
        angle=(advanced?5:3)*hop;
        squish+=weight*(.074*arc(161,342)-.04*hop+.062*arc(700,906));
        open=weight*pulse(315,492,825,1120);
      }else if(id==='angry'){
        brow=.85*fade;
        const recoil=arc(394,673);
        high+=.12*recoil;
        x=weight*2.5*Math.sin((t-482)/35)*arc(474,992);
        y=-4*weight*recoil;
        angle=-weight*4*arc(215,457);
        squish-=.16*weight*recoil;
        open=advanced?.71*pulse(344,517,823,1220):0;
      }else if(id==='sad'){
        brow=-.62*fade;
        close=pulse(270,516,advanced?610:852,advanced?856:1130);
        high=1-.36*rise(560,1070);
        angle=-6*weight*rise(290,922);
        gy+=weight*arc(1010,1440);
      }else if(id==='surprise'){
        const lift=arc(287,719);
        y=-weight*9*lift;
        angle=-6*weight*lift;
        open=weight*rise(290,461);
        if(advanced)gx-=1.2*arc(1050,1500);
      }else{
        const beat=arc(445,818)+(advanced?.62*arc(820,1150):0);
        close=pulse(360,610,advanced?821:1040,1260);
        y=-2*weight*beat;
        squish=-.055*weight*beat;
        angle=weight*(7*rise(96,615)-3*rise(850,1370));
        tint+=.04*beat;
      }
    }
    if(still&&time){
      close={happy:1,angry:0,sad:1,surprise:0,love:1}[id];
      x=y=angle=squish=0;
      if(id==='love')gx=1.4;
      tint=mid?.16:.1;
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
    brows.forEach((path,i)=>{
      const delta=(i?-1:1)*brow*1.65;
      set(path,{d:`M${i?56:38} ${42.25-delta}l6 ${2*delta}`,opacity:Math.abs(brow)});
    });
    if(mouth&&mid){
      const change=rise(212,569);
      const from=advanced?57:58;
      const bend=advanced?6:3;
      const aim={happy:6.5,angry:-2.4,sad:-4.2,surprise:0,love:6.4}[id];
      const cy=from+(bend+(aim-bend)*change)/2;
      const width=(advanced?5:3)+(id==='surprise'?(advanced?-2.5:-1.2):0)*change;
      const depth=open*(id==='surprise'?5.3:advanced?3.3:2.5);
      set(mouth,{d:`M${50-width} ${from}Q50 ${2*cy-from-depth} ${50+width} ${from}Q50 ${2*cy-from+depth} ${50-width} ${from}Z`,
        fill:'#352743','stroke-width':2.6-open,'stroke-linejoin':'round'});
    }else if(mouth){
      const curve={happy:1.4,angry:-3,sad:-5,surprise:-3,love:.8}[id];
      const amount=rise(241,615);
      set(mouth,{d:`M47 58Q50 ${61+curve*amount} 53 58`});
    }
  }
  return {svg,draw,surface,light,mouth};
};
