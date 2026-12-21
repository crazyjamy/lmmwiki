// 같은 타임라인에서 각 외형에 맞춰 자세와 기본 얼굴 복귀를 조절한다.
window.makeShapeActor=(model,key,make,proportions,deform,improved,smooth)=>{
  const {id,shape}=model;
  const actor=make(key,'shape-'+id+'-',{...proportions,model});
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
  function render(t,reduced){
    if(!t||reduced){
      if(t)actor.still();else actor.draw(actor.idle);
      warp(0,0,0,0);
      return;
    }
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
      actor.draw(s,extra);
    }};
    improved(t,motion,warp);
  }
  return {svg,render};
};
