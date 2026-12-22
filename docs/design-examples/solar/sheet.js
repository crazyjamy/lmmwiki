(() => {
  const {body,groups}=window.solarSheet;
  const root=document.querySelector('solar-sheet')?.attachShadow({mode:'open'});
  if(root)
  root.innerHTML=`<style>
    :host{display:block;color:#eef3fa;font:inherit;container-type:inline-size}
    button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;border:1px solid #343d47;
      background:#1f242a;border-radius:16px;padding:6px 3px 12px;min-width:0;line-height:1.5}
    button:focus-visible{outline:3px solid #98caff;outline-offset:2px}
    button[aria-pressed=true]{border-color:#91bdfe;background:radial-gradient(ellipse at 50% 48%,#374563,#202b40)}
    .bar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .bar button{font-size:14px;padding:10px 14px;border-radius:12px;min-height:44px}
    .bar label{display:flex;align-items:center;gap:6px;min-height:44px;font-size:14px;cursor:pointer}
    .bar input{width:18px;height:18px;accent-color:#a9d1ff}
    .plain .tint{visibility:hidden}
    h3{font-size:16px;margin:22px 0 10px;line-height:1.5}
    small{margin-left:8px;font-size:12px;color:#9db4ce;font-weight:500}
    section{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
    @container (max-width:590px){section{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}}
    @container (max-width:395px){section{grid-template-columns:repeat(2,minmax(0,1fr))}}
    svg{width:100%;max-width:170px;display:block;margin:auto;overflow:visible}
    b{display:block;font-weight:600;font-size:15px}
    em{display:block;color:#b6c3d4;font-weight:400;line-height:1.6;font-size:12px;font-style:normal;margin-top:2px}
    [aria-pressed=true] b{color:#a9d1ff}
  </style><div class="bar"><label><input type="checkbox" checked>감정색 표시</label>
    <button type="button" aria-pressed="false">모든 표정 보기</button></div>`;
  // 몸짓, 설명, 좌우 이동, 위아래 이동, 각도, 세로 늘림
  const poses={
    happy:['lift','살짝 들썩',0,-4,3,1.03],delight:['jump','폴짝 뛰기',0,0,0,1],
    amused:['sway','찡긋 웃기',2,-2,8,.97],love:['lift','두 번 두근두근',0,-1,-4,1.04],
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
  // 시선의 첫 방향(x,y), 응시할 때 남기는 비율, 빛의 색과 최대 혼합률
  const moods={
    happy:[1.6,-1,.22,'#FFF29A',.20], delight:[0,-2,0,'#FFB547',.25],
    amused:[2,-.8,.25,'#FFAE64',.22], love:[1,-1,0,'#FF91B8',.25],
    proud:[1.7,-1.6,.55,'#FFCB53',.24], grateful:[0,1.4,.2,'#FFB69C',.2],
    relief:[0,1.6,.35,'#FFF6CC',.17], calm:[-1,1,.3,'#FFE8C4',.18],
    surprise:[-2.8,-1.8,.12,'#FFFBE5',.30], curious:[2.5,-1.1,.55,'#FFF9AA',.23],
    awe:[.5,-2.4,.62,'#FFFAE9',.28], confused:[-2.6,.5,.34,'#C9AFF5',.21],
    focused:[0,1.3,.32,'#FFBE52',.17], doubt:[-2.1,-.9,.46,'#C8B0E8',.21],
    anticipation:[1.4,-1.9,.3,'#FFF699',.25], sleepy:[0,2,.42,'#B5A0DD',.15],
    tired:[-.7,2,.57,'#B9BDD7',.23], lazy:[-2,1,.33,'#D2B5E2',.16],
    bored:[-2.4,.2,.6,'#B4BCCF',.19], yawn:[.3,-1.4,0,'#C7B5F5',.18],
    asleep:[0,1.8,.4,'#A7A1EB',.22], sad:[-1.2,2.2,.68,'#83B8ED',.25],
    disappointed:[.5,2.1,.54,'#9EB6DF',.24], lonely:[-2.4,1.6,.52,'#99A9E0',.25],
    worried:[2,1.1,.45,'#BCC4E4',.23], fear:[2.3,-1.3,.55,'#C1BBE8',.28],
    embarrassed:[-2.2,.9,.55,'#FF8E8B',.26], shy:[-2.4,1.6,.55,'#FFA6A6',.2],
    angry:[0,1.6,.24,'#FF5545',.4], annoyed:[-1.8,0,.56,'#FF8857',.27],
    disgust:[-2.2,.8,.5,'#B4CC93',.23], cry:[0,2.1,.45,'#78B3F0',.3]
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
  // 왼눈·오른눈의 감은 선 높이. 빈 쪽은 원래 점눈을 유지한다.
  const lids={
    delight:[-2.1,-2.1],amused:[-1.85,null],grateful:[-1.35,-1.35],
    relief:[1.25,1.25],calm:[1.4,1.4],sleepy:[.8,.8],lazy:[1,null],
    yawn:[1.25,1.25],asleep:[1.65,1.65],shy:[null,-1.3],
    disgust:[.75,null],cry:[-1.45,-1.45]
  };
  function eyeShape([x,y,w,h,b],bend,t){
    const close=bend==null?0:t;
    const width=2.2*close;
    w-=width*.34;
    h*=1-close;
    if(close===1){
      return {d:`M${x-w} ${y} Q${x} ${y+2*bend} ${x+w} ${y}`,fill:'none','stroke-width':width};
    }
    // 타원 위아래를 같은 곡선에 모은 뒤 한 줄로 이어 준다.
    const mid=y+(bend==null?b:bend*close);
    const edge=w*(1-close/3),inner=w*(.55*(1-close)+close/3);
    const handle=y+(mid-y)*2*close/3;
    const d=`M${x-w} ${y} C${x-edge} ${handle-.55*h} ${x-inner} ${mid-h} ${x} ${mid-h}
      S${x+edge} ${handle-.55*h} ${x+w} ${y} C${x+edge} ${handle+.55*h} ${x+inner} ${mid+h} ${x} ${mid+h}
      S${x-edge} ${handle+.55*h} ${x-w} ${y}Z`;
    return {d,fill:'#352743','stroke-width':width};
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
  function card(id,label,target,prefix='',proportions={}){
    const uid=prefix+id,model=proportions.model;
    const asleep=model?.expression==='sleepy',wink=model?.expression==='wink';
    const round=model?.expression==='surprised',square=model?.shape==='square';
    const inset=model?.inset||0;
    const restMouth=square?[50,59,4,1.3,-2.5]:round?[50,59,2.5,3.2,0]:base.mouth;
    const [kind,caption,dx,dy,angle,stretch]=poses[id];
    const [lookX,lookY,hold,color,strength]=moods[id];
    const btn=document.createElement('button');
    btn.type='button';
    btn.innerHTML=`<svg viewBox="-8 -12 116 118" aria-hidden="true">
      <ellipse cx="50" cy="92" rx="29" ry="3.6" fill="#090d16" opacity=".48"/>
      <g class="pose">${(model?.body||body).replaceAll('dust-',uid+'-')}
      <defs><radialGradient id="light-${uid}" cy="${id==='shy'?58:46}%" r="61%">
        <stop stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".56"/>
      </radialGradient></defs>
      <g class="face" fill="#352743">
        <g class="cheeks" fill="#ee8190"><ellipse cx="33" cy="55" rx="4.6" ry="2.7"/><ellipse cx="67" cy="55" rx="4.6" ry="2.7"/></g>
        <g stroke="#352743" stroke-linecap="round" stroke-linejoin="round"><path class="eye"/><path class="eye"/></g><path class="mouth" stroke="#352743" stroke-linejoin="round" stroke-linecap="round"/>
        <ellipse class="tongue" fill="#ff9b98"/>
        <g stroke="#352743" stroke-width="1.55" stroke-linecap="round"><path class="brow"/><path class="brow"/></g>
        <circle class="glint" fill="white" r="1.1"/><circle class="glint" fill="white" r="1.1"/>
        <path class="tear" fill="#70c7ef" stroke="#417da6" stroke-width=".55" d="M64 50Q70 59 64 59Q58 59 64 50Z"/>
      </g></g></svg><b>${label}</b><em>${caption}</em>`;
    const one=s=>btn.querySelector(s),many=s=>btn.querySelectorAll(s);
    const pose=one('.pose'),shadow=one('ellipse'),eyes=many('.eye'),brows=many('.brow'),glints=many('.glint');
    // 몸체와 반사광 사이에 같은 윤곽의 빛을 넣어 원화 무늬를 보존한다.
    const surface=one('path[fill="url(#'+uid+'-glow-1)"]');
    const tint=surface.cloneNode(false),face=one('.face');
    tint.setAttribute('class','tint');
    tint.setAttribute('fill','url(#light-'+uid+')');
    surface.after(tint);
    const mouth=one('.mouth'),tongue=one('.tongue'),tear=one('.tear'),cheeks=one('.cheeks');
    const attr=(node,attrs)=>{for(const [key,v] of Object.entries(attrs))node.setAttribute(key,v)};
    const portrait=proportions.portrait?.(model.id,id,one('svg'),{eyeShape,mix});
    const slow=['sleepy','asleep','lazy','yawn','calm','relief','tired'].includes(id);
    const duration=kind==='jump'?1050:kind==='start'?560:slow?990:760;
    // 몸 4개, 눈·입·장식, 시선, 얼굴 방향, 감정색, 박동
    const idle=[0,0,0,1,0,0,0,0,0,0,0];
    let state=idle,frame=0,active=false,hover=false,focus=false;
    function draw(s,extra={}){
      state=s;
      const [x,y,r,sy,eye,lip,accent,gaze,turn,light,beat]=s;
      const fx=lookX*turn*.72,fy=lookY*turn*.7;
      // 초승달의 오목한 경계 안에서 눈썹과 입을 함께 움직인다.
      const facePlacement=inset ? `translate(${50-inset+fx*.48} ${50+inset+fy*.48}) scale(.82) translate(-50 -50)` : `translate(${fx} ${fy})`;
      attr(face,{transform:facePlacement});
      attr(tint,{opacity:strength*light});
      const sx=1-(sy-1)*.64+(!reduced.matches && (id==='love'||id==='focused') ? .06*eye : 0);
      attr(pose,{transform:`translate(${50+x} ${87+y}) rotate(${r}) scale(${sx+beat*.035} ${sy+beat*.04}) translate(-50 -87)`});
      attr(shadow,{rx:29+Math.min(0,y)*.55,opacity:.48+Math.min(0,y)*.018});
      if(portrait){
        portrait({eye,lip,extra,fx,fy,lookX,lookY,gaze});
      }else{
        eyes.forEach((node,i)=>{
          const coords=mix(base.eyes[i],target.eyes[i],eye);
          // 눈이 먼저 향한 곳을 입과 볼이 뒤따른다. 바깥쪽 눈의 폭만 살짝 줄인다.
          const far=clamp((i?1:-1)*fx/2);
          coords[0]+=lookX*gaze-fx*.65;
          coords[1]+=lookY*gaze-fy*.65;
          coords[2]*=1-.12*far;
          coords[3]*=1-.06*far;
          const scale=1+((proportions.eyeScale??1)-1)*eye;
          coords[2]*=scale;
          coords[3]*=scale*(1+(extra.widen||0));
          const [cx,cy]=coords,b=target.brow*eye+(extra.brow||0),tilt=(i?-1:1)*b*2;
          const restingLid=asleep||(wink&&i===1);
          if(restingLid&&eye<1){
            const blink=extra.blink||0;
            const shut=1-eye*(1-blink);
            const resting=mix(coords,[cx,cy-.2*(1-blink),3.75-.5*blink,1,0],shut);
            attr(node,eyeShape(resting,1.5+((extra.bend??1.2)-1.5)*blink,shut));
          }else if(extra.blink){
            const closed=mix(coords,[cx,cy,3.25,1,0],extra.blink);
            attr(node,eyeShape(closed,extra.bend??1.2,extra.blink));
          }else attr(node,eyeShape(coords,lids[id]?.[i],eye));
          attr(brows[i],{d:`M${cx-3.4} ${cy-(proportions.browGap??6.4)-tilt}l6.8 ${2*tilt}`,opacity:clamp(Math.abs(b)*1.45)});
          attr(glints[i],{cx:cx-.85,cy:cy-1.1,opacity:coords[3]>2?target.shine*accent:0});
        });
        const m=extra.mouth?.slice()||mix(restMouth,target.mouth,lip);
        if(extra.mouth&&restMouth!==base.mouth){
          for(let i=0;i<m.length;i++)m[i]+=(restMouth[i]-base.mouth[i])*(1-lip);
        }
        m[1]-=(proportions.smileLift||0)*lip;
        let {d,width,depth,floor}=outline(extra.open?'delight':id,m,extra.open||lip);
        if(round&&lip<1){
          // 셀레네의 O자 입에서 목표 입까지 윤곽이 끊기지 않게 잇는다.
          const rest=outline('surprise',restMouth,1);
          const numbers=/-?\d+(?:\.\d+)?/g;
          const start=rest.d.match(numbers).map(Number);
          let k=0;
          d=d.replace(numbers,v=>start[k++]*(1-lip)+Number(v)*lip);
          width=width*lip;
        }
        attr(mouth,{d,'stroke-width':width});
        attr(tongue,{cx:m[0],cy:floor-depth*.3,rx:m[2]*.49,ry:depth*.17,
          opacity:clamp((depth-3.5)/2)*lip});
      }
      attr(cheeks,{opacity:target.blush*accent+(extra.blush||0)});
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
      const gaze=smooth(p/.18)-(1-hold)*smooth((p-.32)/.45);
      const faceTurn=smooth((p-.12)/.28)-(1-hold)*smooth((p-.48)/.42);
      const pulse=(start,width)=>Math.sin(Math.PI*clamp((p-start)/width))**2;
      const beat=id==='love'?pulse(.16,.32)+.65*pulse(.51,.28):0;
      let light=smooth((p-.2)/.55);
      if(id==='love')light=.68*smooth((p-.08)/.24)+.32*beat;
      if(id==='angry')light=smooth((t-200)/510);
      if(id==='surprise')light=smooth(p/.32)-.6*smooth((p-.35)/.65);
      return [x,y,r,sy,eye,lip,accent,gaze,faceTurn,light,beat];
    }
    if(prefix){
      draw(idle);
      return {svg:one('svg'),draw,idle,at:t=>sample(Math.min(t,duration)),
        still:()=>draw([...idle.slice(0,4),1,1,1,hold,hold,sample(duration)[9],0])};
    }
    function update(force=false){
      const next=showAll||hover||focus||tapped===btn;
      if(next===active&&!force)return;
      active=next;
      btn.setAttribute('aria-pressed',String(next));
      cancelAnimationFrame(frame);
      const from=state,start=performance.now();
      if(reduced.matches){
        draw(next?[...idle.slice(0,4),1,1,1,hold,hold,sample(duration)[9],0]:idle);
        return;
      }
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
  for(const compare of document.querySelectorAll('solar-compare,solar-growth,solar-sizes,star-shapes,star-idle,solar-glow,star-light,solar-depth,star-materials,star-eyes,star-reactions,solar-radiance,star-density,star-continuity,star-nebula,star-encounter,star-compact,star-room,star-lift,star-tempo,star-focus,star-touch,star-reply,star-age,star-rest,star-neighbor,star-life,star-habitat')){
    const faces=groups.flatMap(([,items])=>items);
    window.mountSolarComparison(compare,(id,prefix,proportions)=>{
      const [,label,data]=faces.find(([key])=>key===id);
      return card(id,label,{...data,...variants[id]},prefix,proportions);
    },{smooth,mix,reduced,eyeShape});
  }
  if(!root)return;
  for(const [title,faces] of groups){
    const heading=document.createElement('h3'),section=document.createElement('section');
    heading.innerHTML=title+'<small>'+faces.length+'종</small>';
    for(const [id,name,data] of faces)section.append(card(id,name,{...data,...variants[id]}));
    root.append(heading,section);
  }
  const colors=root.querySelector('input');
  colors.onchange=()=>root.querySelectorAll('section').forEach(section=>section.classList.toggle('plain',!colors.checked));
  const toggle=root.querySelector('.bar button');
  toggle.onclick=()=>{
    showAll=!showAll;tapped=null;
    toggle.textContent=showAll?'기본 얼굴로 돌아가기':'모든 표정 보기';
    toggle.setAttribute('aria-pressed',String(showAll));
    refresh();
  };
  reduced.addEventListener('change',()=>refresh(true));
})();
