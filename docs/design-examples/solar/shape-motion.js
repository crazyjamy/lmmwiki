// 같은 타임라인에서 각 외형에 맞춰 자세와 기본 얼굴 복귀를 조절한다.
window.makeShapeActor=(model,key,make,proportions,deform,improved,smooth,individual,unique,prefix="shape-",eyeProfile)=>{
  const {id,shape}=model;
  const [wait,rate]={
    blob:[160,.9],fluff:[280,.7],square:[215,.85],
    diamond:[100,1.15],moon:[80,1.25],drop:[190,.8]
  }[shape];
  const shock=key==='surprise';
  const delay=shock?Math.min(wait,80):wait;
  // 놀람의 첫 도약은 느린 별도 바로 따라온다. 마지막 호흡은 공통 종료점에 맞춘다.
  function localTime(ms){
    const elapsed=Math.max(0,ms-delay);
    const first=shock?550:0,lead=first/Math.max(1,rate);
    if(elapsed<lead)return elapsed*Math.max(1,rate);
    const main=lead+(1200-first)/rate;
    if(elapsed<=main)return first+(elapsed-lead)*rate;
    // 가장 늦게 반응하는 움브라도 숨을 고를 시간을 550ms 이상 둔다.
    const end=Math.min(main+600/rate,2450-delay);
    if(elapsed<=end)return 1200+600*(elapsed-main)/(end-main);
    return 1800+1200*(elapsed-end)/(3000-delay-end);
  }
  const actor=make(key,prefix+id+'-',{...proportions,model,portrait:individual?(...args)=>individualPortrait(...args,eyeProfile,model.smallFace):null});
  const {svg}=actor;
  svg.classList.add('plain-eyes');
  if(shape==='moon'){
    svg.querySelectorAll('.cheeks ellipse').forEach((cheek,i)=>{
      cheek.setAttribute('cx',i?60:38);
      cheek.setAttribute('cy',53.5);
      cheek.setAttribute('rx',3.1);
      cheek.setAttribute('ry',1.75);
    });
  }
  const gain={blob:1,fluff:.89,square:.76,diamond:.9,moon:.62,drop:.94}[shape];
  const warp=makeWarp();
  function makeWarp(){
    if(shape==='blob')return deform(svg);
    // 네모의 H/V 구간과 초승달 안쪽은 고정하고 몸 전체에만 탄성을 준다.
    if(shape==='square'||shape==='moon')return ()=>{};
    const original=svg.querySelector('.tint').getAttribute('d');
    if(/[^MCQLZ0-9.,\s-]/.test(original))throw Error('지원하지 않는 윤곽 '+id);
    const paths=[...svg.querySelectorAll('path')].filter(p=>p.getAttribute('d')===original);
    const numbers=/-?\d+(?:\.\d+)?/g,values=original.match(numbers).map(Number);
    return (top,side,feet,tilt)=>{
      let index=0;
      const d=original.replace(numbers,()=>{
        const i=index++,x=values[i&~1],y=values[i|1];
        const u=(x-50)/40,v=(y-50)/40;
        let dx=0,dy=0;
        if(shape==='fluff'){
          dx=side*u*.62;
          dy=(v<0?top:feet)*v*v*.68+u*tilt;
        }else if(shape==='diamond'){
          // 직선 한 변을 통째로 기울인다.
          dx=side*u*.46-tilt*v*.58;dy=top*(-v)*.42+tilt*u*.38;
        }else{
          const tip=Math.max(0,-v);
          dx=tilt*tip*1.6+side*u*Math.max(0,v)*.6;
          dy=top*tip*.95+feet*Math.max(0,v)*.52;
        }
        return +(values[i]+(i%2?dy:dx)).toFixed(2);
      });
      paths.forEach(p=>p.setAttribute('d',d));
    };
  }
  function render(ms,reduced){
    const t=unique&&!reduced?localTime(ms):ms;
    if(model.rest?.pose&&!reduced){
      const {x,y,angle,scale,lids,look,tip,smile}=model.rest.pose;
      const state=[x,y,angle,scale,0,smile,0,0,0,0,0];
      actor.draw(state,{lids,look,afterglow:smile,blush:.55*smile});
      warp(0,0,0,tip);
      return {t:0,state};
    }
    if(!t||reduced){
      if(t)actor.still();else actor.draw(actor.idle);
      warp(0,0,0,0);
      return {t:t?3000:0,state:actor.idle};
    }
    let current,replyOutline;
    const rise=(a,b)=>smooth((t-a)/(b-a));
    const wave=(a,b)=>Math.sin(Math.PI*rise(a,b));
    const motion={draw(state,extra){
      const s=state.slice();
      s[0]*=gain;s[1]*=gain;s[2]*=gain;s[3]=1+(s[3]-1)*gain;
      if(shape==='fluff')s[2]+=5*wave(210,855)-3*wave(855,1330);
      if(shape==='square')s[0]+=3.6*wave(185,1020);
      if(shape==='diamond'){
        s[2]-=5*wave(220,962);
        if(key!=='angry'&&key!=='surprise')s[4]*=1-rise(1660,2240);
      }
      if(shape==='moon'){
        s[7]*=.58;s[8]*=.58;
        s[4]*=1-rise(1600,2380);
        s[2]-=3.2*wave(490,1820);
      }
      if(shape==='drop')s[2]+=4*wave(470,1100)-2*wave(1100,1600);
      if(unique){
        const strength={happy:1,angry:.72,sad:.3,surprise:.85,love:.8}[key];
        const gesture=(a,b)=>strength*wave(a,b);
        if(shape==='fluff'){
          const press=gesture(310,930),release=gesture(930,1540);
          s[0]*=.36;s[1]*=shock?.8:.18;s[2]*=.56;
          s[3]=1+(s[3]-1)*.52-.105*press+.035*release;
          if(key==='happy')extra.slowBlink=wave(15,460);
        }else if(shape==='square'){
          const duck=gesture(95,680),peek=gesture(560,1410);
          s[0]+=5*peek-4*duck;s[1]*=shock?.9:.36;
          s[2]+=6*peek-5*duck;s[3]-=.075*duck;
          s[7]+=.46*peek-.32*duck;
        }else if(shape==='diamond'){
          const skip=gesture(255,810)-.66*gesture(810,1220);
          s[0]+=6*skip;s[2]-=5*skip+4*gesture(1130,1840);
          s[1]-=4*gesture(840,1160);
        }else if(shape==='moon'){
          const kick=gesture(325,765),bounce=gesture(830,1100);
          s[2]+=12*kick-7*bounce;
          s[1]-=7*kick+3*bounce+1.5*gesture(1120,1320);
          s[0]+=4*kick-2*bounce;
        }else if(shape==='drop'){
          const sway=gesture(340,990)-.56*gesture(990,1490)+.2*gesture(1490,1950);
          s[2]+=6*sway;s[1]*=.74;
          s[3]+=.063*gesture(20,360)-.052*gesture(650,1050)+.034*gesture(1050,1510);
        }
      }
      if(model.reply&&key==='love')replyOutline=window.starReplyPose(id,t,s,extra,smooth,model.reply);
      if(model.rest&&key==='love'&&t>2340){
        extra.afterglow=.78*rise(2340,3000);
        extra.blush=.55*extra.afterglow;
      }
      current=s;
      actor.draw(s,extra);
    }};
    function outline(top,side,feet,tilt){
      if(unique&&shape==='drop')tilt+=3.2*wave(470,1120)-1.8*wave(1120,1620)+.7*wave(1620,2080);
      if(replyOutline)warp(...replyOutline);
      else warp(top,side,feet,tilt);
    }
    improved(t,motion,outline,unique&&shape==='blob');
    return {t,state:current};
  }
  function drawIdle({x,y,angle,scale,lids,look,tip,open=0}){
    actor.draw([x,y,angle,scale,0,0,0,0,0,0,0],{lids,look,open});
    if(shape==='drop')warp(0,0,0,tip);
  }
  return {svg,render,delay,rate,drawIdle,localTime};
};

// 눈은 [반쪽 간격, 세로 위치, 가로 반경, 세로 반경, 기울기]로 정한다.
// 입은 [반쪽 너비, 입꼬리 높이, 윗선 깊이, 아랫선 깊이, 비대칭] 순서다.
// 같은 제어점 수로 다문 선과 벌린 입을 이어 그린다.
const portraitStyles={
  crumb:{
    label:'긴 점눈 · U자 미소',eye:[9,48,2.45,3.5,0],
    rest:[4.1,56.6,2.7,2.7],happy:[4.9,55.7,0,5.9],angry:[4,59,-3,2.1],
    sad:[3.6,59,-2.4,-2.4],surprise:[2.4,58.8,-3.8,3.8],love:[4,56,2.9,2.9]
  },
  soot:{
    label:'작은 점눈 · 일자 입',eye:[8,49,2.15,2.18,0],
    rest:[2.45,57,0,0],happy:[3.1,56.5,1.4,1.4],angry:[3.4,57.5,-.6,-.6],
    sad:[2.3,58,-1,-1],surprise:[1.7,57.5,-1.75,1.75],love:[2.8,56.8,1,1,.45]
  },
  pink:{
    label:'처진 눈 · 작은 입',eye:[8.7,48.7,2.25,3.25,17],
    rest:[3.1,58.5,-1.75,-1.75],happy:[3.15,56.8,1.65,1.65],angry:[3.4,58.3,-2.25,-.25],
    sad:[2.95,59.7,-2.75,-2.75],surprise:[1.9,58,-2.6,2.6],love:[2.8,56.6,1.55,1.55]
  },
  mint:{
    label:'윙크 · 한쪽 미소',eye:[10,47.7,2.6,3,0],
    rest:[3.9,57,1.6,1.6,1.4],happy:[4.5,56,.85,3.45,1.4],angry:[3.7,58,-2.4,.2,-1],
    sad:[3.45,59,-1.75,-1.75,.9],surprise:[2.6,58,-2.45,2.45,.4],love:[4,56.6,2.2,2.2,1.3]
  },
  night:{
    label:'감은 눈 · 짧은 미소',eye:[8.6,48.5,2.35,2.15,0],
    rest:[2.25,56.8,.95,.95],happy:[2.8,56.5,1.6,1.6],angry:[2.7,57.3,-1.25,-1.25],
    sad:[2.25,57.7,-1.45,-1.45],surprise:[1.65,57.3,-2.05,2.05],love:[2.45,56.7,1.4,1.4]
  },
  dew:{
    label:'둥근 눈 · O자 입',eye:[9.3,48.8,3.02,3.15,0],
    rest:[2.05,58.5,-2.5,2.5],happy:[3.35,57.8,-2.2,3.85],angry:[3.5,58.7,-3.35,1.9],
    sad:[2.65,59.5,-2.65,-.75],surprise:[2.95,59.7,-4.3,4.3],love:[2.7,57.9,-.8,2.85]
  }
};
window.starPortraitStyles=portraitStyles;
function individualPortrait(id,key,svg,{eyeShape,mix},eyeProfile,smallFace){
  const style=smallFace&&id==="pink"
    ? {...portraitStyles.pink,rest:[3.25,58.5,-.55,-.55],sad:[4.45,59.6,-3.6,-3.6]}
    : portraitStyles[id];
  const [gap,y,rx,ry,angle]=eyeProfile||style.eye;
  const eyes=svg.querySelectorAll('.eye'),brows=svg.querySelectorAll('.brow');
  const mouth=svg.querySelector('.mouth'),tongue=svg.querySelector('.tongue');
  const set=(el,attrs)=>{for(const [name,v] of Object.entries(attrs))el.setAttribute(name,v)};
  return ({eye,lip,extra,fx,fy,lookX,lookY,gaze})=>{
    const blink=extra.blink||0,joy=key==='happy',shock=key==='surprise';
    const smile=joy?Math.max(extra.open||0,blink):0;
    const mood=key==='love'?lip:smile;
    const flare=extra.widen||0;
    eyes.forEach((node,i)=>{
      const sign=i?1:-1;
      const [dx,dy]=extra.look||[lookX*gaze-fx*.65,lookY*gaze-fy*.65];
      const cx=50+sign*gap+dx,cy=y+dy+(key==='sad'?1.2:shock?-.75:0)*eye;
      const widen=1+eye*(shock?.19:key==='love'?.06:0);
      const h=ry*widen*(1+flare)*(1-eye*(key==='angry'?.46:key==='sad'?.24:0));
      let close=blink,bend=extra.bend??1.25;
      if(id==='soot'&&joy)close=Math.max(.12*blink,extra.slowBlink||0);
      if(id==='pink'&&joy)bend=-1.55;
      if(id==='dew'&&joy)close=.06*blink;
      if(id==='mint'){
        if(i===1){
          close=joy||key==='love'?1:Math.max(1-eye,blink);
          bend=-1.75;
        }else if(joy)close=0;
      }
      if(id==='night'){
        close=shock?Math.max(1-eye,blink):key==='angry'?1-eye*.53:1;
        bend=1.25+.45*mood;
      }
      if(extra.lids)close=extra.lids[i];
      const w=rx*widen*(1-.08*Math.max(0,sign*fx/2));
      const coords=mix([cx,cy,w,h,0],[cx,cy,id==='night'?3.65:3.4,1,0],close);
      set(node,{...eyeShape(coords,bend,close),transform:`rotate(${-sign*angle*(1-close)} ${cx} ${cy})`});
      const b=(key==='angry'?eye:key==='sad'?-.53*eye:0);
      const tilt=-sign*b*1.85;
      set(brows[i],{d:`M${cx-3} ${cy-5.7-tilt}l6 ${2*tilt}`,opacity:Math.abs(b)});
    });
    const emphasis=joy?smile:lip;
    const goal=style[key];
    const transition=joy?mix(style.rest,style.love,lip):style.rest;
    let [w,cy,upper,lower]=mix(transition.slice(0,4),goal.slice(0,4),emphasis);
    if(extra.afterglow){
      w+=1.25*extra.afterglow;
      cy-=.85*extra.afterglow;
      upper+=1.35*extra.afterglow;
      lower+=1.35*extra.afterglow;
    }
    const tilt=(transition[4]||0)*(1-emphasis)+(goal[4]||0)*emphasis;
    const x=50+(id==='mint'?.75:0);
    const center=cy+(key==='sad'&&extra.mouth?(extra.mouth[1]-(57+2*lip))*.7:0);
    const depth=lower-upper;
    const reach=w*(.4+.48*Math.min(1,depth/4));
    const a=center+upper*4/3,b=center+lower*4/3;
    const d=`M${x-w} ${center+tilt} C${x-reach} ${a} ${x+reach} ${a} ${x+w} ${center-tilt}
      C${x+reach} ${b} ${x-reach} ${b} ${x-w} ${center+tilt}Z`;
    set(mouth,{d,'stroke-width':1.96-1.15*Math.min(1,depth/4)});
    set(tongue,{cx:x,cy:center+lower-depth*.31,rx:w*.49,ry:depth*.16,
      opacity:joy?Math.min(1,Math.max(0,depth-3.9))*smile:0});
  };
}
