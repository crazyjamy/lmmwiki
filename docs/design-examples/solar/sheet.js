(() => {
  const {body,groups}=window.solarSheet;
  const root=document.querySelector('solar-sheet').attachShadow({mode:'open'});
  root.innerHTML=`<style>
    :host{display:block;color:#eef3fa;font:inherit;container-type:inline-size}
    button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;border:1px solid #343d47;
      background:#1f242a;border-radius:16px;padding:6px 3px 12px;min-width:0;line-height:1.5}
    button:focus-visible{outline:3px solid #98caff;outline-offset:2px}
    button[aria-pressed=true]{border-color:#91bdfe;background:radial-gradient(ellipse at 50% 48%,#374563,#202b40)}
    .bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .bar button{font-size:14px;padding:10px 14px;border-radius:12px;min-height:44px}
    .bar span{font-size:13px;color:#b8c7da}
    h3{font-size:16px;margin:22px 0 10px;line-height:1.5}
    small{margin-left:8px;font-size:12px;color:#9db4ce;font-weight:500}
    section{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    @container (max-width:590px){section{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}}
    @container (max-width:395px){section{grid-template-columns:repeat(2,minmax(0,1fr))}}
    svg{width:100%;max-width:170px;display:block;margin:auto;overflow:visible}
    b{display:block;font-weight:600;font-size:15px}
    em{display:block;color:#b6c3d4;font-weight:400;line-height:1.6;font-size:12px;font-style:normal;margin-top:2px}
    [aria-pressed=true] b{color:#a9d1ff}
  </style><div class="bar"><span>기본 얼굴 → 표정과 몸짓 → 기본 얼굴</span>
    <button type="button" aria-pressed="false">모든 표정 보기</button></div>`;
  // 몸짓, 설명, 좌우 이동, 위아래 이동, 각도, 세로 늘림
  const poses={
    happy:['lift','살짝 들썩',0,-4,3,1.03],delight:['jump','폴짝 뛰기',0,0,0,1],
    amused:['sway','찡긋 웃기',2,-2,8,.97],love:['lift','가까이 다가오기',0,-1,-4,1.04],
    proud:['lift','가슴 펴기',1,-3,5,1.06],grateful:['nod','꾸벅 인사',0,2,-3,.97],
    relief:['exhale','한숨 내쉬기',0,2,0,.96],calm:['exhale','편히 기대기',-1,1,-6,.99],
    surprise:['start','깜짝 튀기',0,-2,-3,1.04],curious:['tilt','오른쪽 갸웃',4,-1,12,1],
    awe:['lift','위로 올려다보기',0,-4,-2,1.05],confused:['sway','양쪽 갸웃',-2,0,-10,.99],
    focused:['tilt','앞으로 집중',0,1,0,.94],doubt:['tilt','옆으로 흘긋',-4,0,-8,.99],
    anticipation:['lift','까치발 들기',0,-4,2,1.06],sleepy:['nod','잠깐 꾸벅',2,2,8,.96],
    tired:['exhale','힘없이 푹',0,3,-4,.91],lazy:['tilt','느리게 기울기',-3,2,-12,.95],
    bored:['tilt','시선 돌리기',-3,0,-4,.98],yawn:['lift','기지개 켜기',0,-2,-4,1.08],
    asleep:['exhale','스르르 잠들기',2,2,11,.93],sad:['exhale','고개 숙이기',0,3,-5,.94],
    disappointed:['nod','맥없이 툭',0,3,2,.92],lonely:['tilt','한쪽으로 움츠리기',-4,2,-7,.96],
    worried:['sway','머뭇거리기',1,1,5,.97],fear:['shake','뒤로 움찔',-4,1,-6,.94],
    embarrassed:['sway','시선 피하기',-3,1,-7,.95],shy:['tilt','수줍게 숨기',-3,2,-10,.95],
    angry:['shake','발끈하기',0,-1,0,1.04],annoyed:['shake','짧게 씰룩',2,0,4,.99],
    disgust:['start','뒤로 젖히기',-4,0,-9,.98],cry:['shake','울컥 떨기',0,2,-3,.94]
  };
  const base={eyes:[[41,48,2.5,3.6,0],[59,48,2.5,3.6,0]],mouth:[50,57,4.2,1.05,1.7],brow:0,blush:0,shine:0,tear:0};
  const variants={
    happy:{eyes:[[41,48,2.6,3.4,0],[59,48,2.6,3.4,0]],mouth:[50,56.5,3.5,1.1,2.85]},
    amused:{eyes:[[41,48,3.6,1,-2.5],[59,48,2.6,3.6,0]],mouth:[51,57,4.9,3,1.6]},
    surprise:{mouth:[50,59,2.8,4.6,0]},awe:{mouth:[50,59,2.1,2.2,0]},
    angry:{mouth:[50,59,4.3,3.6,-.7]},annoyed:{mouth:[49,58,3.1,.86,0]},
    cry:{eyes:[[41,49,3.4,1,-2],[59,49,3.4,1,-2]],mouth:[50,60,2.7,2,-1.5]},
    delight:{eyes:[[41,48,4,1,-3.1],[59,48,4,1,-3.1]],mouth:[50,56,5.9,4.2,1.9]}
  };
  const clamp=x=>Math.min(1,Math.max(0,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const mix=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t);
  function shape([x,y,w,h,b]){
    const k=.55;
    return `M${x-w} ${y} C${x-w} ${y-k*h} ${x-k*w} ${y+b-h} ${x} ${y+b-h}
      S${x+w} ${y-k*h} ${x+w} ${y} C${x+w} ${y+k*h} ${x+k*w} ${y+b+h} ${x} ${y+b+h}
      S${x-w} ${y+k*h} ${x-w} ${y}Z`;
  }
  // 입꼬리 기준 윗선·아랫선의 깊이와 폭. 닫힌 입에서는 두 곡선을 포갠다.
  const openings={
    delight:[-.55,6.7,.64,.83],amused:[0,4.5,.56,.85],
    relief:[-.85,2.2,.76,.8],angry:[-3.7,2.5,1.04,.98],
    fear:[-2.2,.65,.84,.72],cry:[-3.2,1.2,.78,.88],disgust:[-2.7,.3,.91,.74]
  };
  const roundMouth=new Set(['surprise','awe','curious','sleepy','yawn','asleep']);
  function outline(id,[x,y,w,h,b],t){
    const open=roundMouth.has(id)?[-h,h,1,1]:openings[id];
    const [top,bottom,a,c]=open?mix([b,b,.38,.38],open,t):[b,b,.38,.38];
    const tilt=id==='amused'?t*.95:id==='proud'?t*.6:0;
    const upper=y+top*4/3,lower=y+bottom*4/3;
    const d=`M${x-w} ${y+tilt} C${x-w*a} ${upper} ${x+w*a} ${upper} ${x+w} ${y-tilt}
      C${x+w*c} ${lower} ${x-w*c} ${lower} ${x-w} ${y+tilt}Z`;
    return {d,width:2.1+(open?-1.05:clamp(h-1)*.3-.16)*t,depth:bottom-top,floor:y+bottom};
  }
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[];
  let showAll=false,tapped=null;
  function card(id,label,target){
    const [kind,caption,dx,dy,angle,stretch]=poses[id];
    const btn=document.createElement('button');
    btn.type='button';
    btn.innerHTML=`<svg viewBox="-8 -12 116 118" aria-hidden="true">
      <ellipse cx="50" cy="92" rx="29" ry="3.6" fill="#090d16" opacity=".48"/>
      <g class="pose">${body.replaceAll('dust-',id+'-')}
      <g fill="#352743">
        <g class="cheeks" fill="#ee8190"><ellipse cx="33" cy="55" rx="4.6" ry="2.7"/><ellipse cx="67" cy="55" rx="4.6" ry="2.7"/></g>
        <path class="eye"/><path class="eye"/><path class="mouth" stroke="#352743" stroke-linejoin="round" stroke-linecap="round"/>
        <ellipse class="tongue" fill="#ff9b98"/>
        <g stroke="#352743" stroke-width="1.55" stroke-linecap="round"><path class="brow"/><path class="brow"/></g>
        <circle class="glint" fill="white" r="1.1"/><circle class="glint" fill="white" r="1.1"/>
        <path class="tear" fill="#70c7ef" stroke="#417da6" stroke-width=".55" d="M64 50Q70 59 64 59Q58 59 64 50Z"/>
      </g></g></svg><b>${label}</b><em>${caption}</em>`;
    const one=s=>btn.querySelector(s),many=s=>btn.querySelectorAll(s);
    const pose=one('.pose'),shadow=one('ellipse'),eyes=many('.eye'),brows=many('.brow'),glints=many('.glint');
    const mouth=one('.mouth'),tongue=one('.tongue'),tear=one('.tear'),cheeks=one('.cheeks');
    const attr=(node,attrs)=>{for(const [key,v] of Object.entries(attrs))node.setAttribute(key,v)};
    const slow=['sleepy','asleep','lazy','yawn','calm','relief','tired'].includes(id);
    const duration=kind==='jump'?1050:kind==='start'?560:slow?990:760;
    const idle=[0,0,0,1,0,0,0,0];
    let state=idle,frame=0,active=false,hover=false,focus=false;
    function draw(s){
      state=s;
      const [x,y,r,sy,eye,lip,accent,gaze]=s;
      const sx=1-(sy-1)*.64+(id==='love'||id==='focused'?.06*eye:0);
      attr(pose,{transform:`translate(${50+x} ${87+y}) rotate(${r}) scale(${sx} ${sy}) translate(-50 -87)`});
      attr(shadow,{rx:29+Math.min(0,y)*.55,opacity:.48+Math.min(0,y)*.018});
      eyes.forEach((node,i)=>{
        const coords=mix(base.eyes[i],target.eyes[i],eye);
        coords[0]+=gaze;
        const [cx,cy]=coords,b=target.brow*eye,tilt=(i?-1:1)*b*2;
        attr(node,{d:shape(coords)});
        attr(brows[i],{d:`M${cx-3.4} ${cy-6.4-tilt}l6.8 ${2*tilt}`,opacity:clamp(Math.abs(b)*1.45)});
        attr(glints[i],{cx:cx-.85,cy:cy-1.1,opacity:coords[3]>2?target.shine*accent:0});
      });
      const m=mix(base.mouth,target.mouth,lip);
      const {d,width,depth,floor}=outline(id,m,lip);
      attr(mouth,{d,'stroke-width':width});
      attr(tongue,{cx:m[0],cy:floor-depth*.3,rx:m[2]*.49,ry:depth*.17,
        opacity:clamp((depth-3.5)/2)*lip});
      attr(cheeks,{opacity:target.blush*accent});
      attr(tear,{opacity:target.tear*accent,transform:`translate(0 ${(accent-1)*4})`});
    }
    function sample(t){
      const p=t/duration;
      const eye=smooth((p-.035)/(kind==='start'?.21:.42));
      const lip=smooth((p-(kind==='start'?.1:.205))/.33);
      const accent=smooth((p-(id==='cry'?.54:.32))/.35);
      const turn=smooth((p-.11)/.82);
      let x=dx*turn,y=dy*turn,r=angle*turn,sy=1+(stretch-1)*turn;
      const wave=Math.sin(Math.PI*p)**2;
      if(kind==='jump'){
        const crouch=smooth((t-180)/140),launch=smooth((t-320)/90);
        const up=clamp((t-320)/230),down=clamp((t-550)/270);
        y=-15*(up*(2-up)-down*down);
        sy+=-.105*(crouch-launch)+.065*(launch-smooth((t-410)/145));
        if(t>=820)sy-=.09*Math.sin(2*Math.PI*(t-820)/230)*(1-(t-820)/230)**2;
        r=4*wave;
      }
      if(kind==='lift'){sy-=.048*Math.sin(2*Math.PI*p)*wave;y-=1.8*wave}
      if(kind==='exhale'){sy+=.04*wave;y-=wave*2}
      if(kind==='nod'){sy-=.09*wave;r+=wave*4}
      if(kind==='tilt')r+=angle*.23*wave;
      if(kind==='sway')r-=angle*1.3*Math.sin(2*Math.PI*p)*wave;
      if(kind==='start'){y-=8*Math.sin(Math.PI*clamp(p/.72))**2;sy+=.08*Math.sin(2*Math.PI*p)*wave}
      if(kind==='shake'){x+=(id==='angry'?3:1.6)*Math.sin(6*Math.PI*p)*wave;sy-=.065*wave}
      const gaze=(dx<0?-1:1)*1.55*(smooth(p/.16)-smooth((p-.16)/.31));
      return [x,y,r,sy,eye,lip,accent,gaze];
    }
    function update(force=false){
      const next=showAll||hover||focus||tapped===btn;
      if(next===active&&!force)return;
      active=next;
      btn.setAttribute('aria-pressed',String(next));
      cancelAnimationFrame(frame);
      const from=state,start=performance.now();
      if(reduced.matches){draw(next?[...idle.slice(0,4),1,1,1,0]:idle);return}
      function tick(now){
        const t=Math.max(0,now-start);
        if(next)draw(mix(from,sample(Math.min(t,duration)),smooth(t/150)));
        else draw(from.map((v,i)=>v+(idle[i]-v)*smooth(i===5?(t-100)/300:i===4?t/310:t/400)));
        if(t<(next?duration:400))frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    btn.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;update()}};
    btn.onpointerleave=e=>{if(e.pointerType==='mouse'){hover=false;update()}};
    btn.onfocus=()=>{focus=btn.matches(':focus-visible');update()};
    btn.onblur=()=>{focus=false;update()};
    btn.onclick=e=>{
      if(showAll)return;
      if(e.detail===0){focus=false;hover=false;tapped=active?null:btn}
      else if(hover)return;
      else {focus=false;tapped=tapped===btn?null:btn}
      refresh();
    };
    draw(idle);
    btn.setAttribute('aria-pressed','false');
    cards.push(update);
    return btn;
  }
  function refresh(force=false){cards.forEach(update=>update(force))}
  for(const [title,faces] of groups){
    const heading=document.createElement('h3'),section=document.createElement('section');
    heading.innerHTML=title+'<small>'+faces.length+'종</small>';
    for(const [id,name,data] of faces)section.append(card(id,name,{...data,...variants[id]}));
    root.append(heading,section);
  }
  const toggle=root.querySelector('.bar button');
  toggle.onclick=()=>{
    showAll=!showAll;tapped=null;
    toggle.textContent=showAll?'기본 얼굴로 돌아가기':'모든 표정 보기';
    toggle.setAttribute('aria-pressed',String(showAll));
    refresh();
  };
  reduced.addEventListener('change',()=>refresh(true));
})();
