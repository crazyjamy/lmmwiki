// 3-22 · 3-2의 별별 시계를 사용한다. 시간은 감정 내부의 ms, 위치는 100 단위 원화 기준이다.
window.starReplies={
  crumb:['작은 도약 뒤 양쪽을 번갈아 꾹꾹 눌러요.',620],
  soot:['수줍게 몸을 오므렸다가 눈을 뜨며 천천히 펴요.',680],
  pink:['볼이 붉어지고 고개를 살짝 내밀어요.',820],
  mint:['옆으로 폴짝 뛰면서 한쪽 눈을 찡긋해요.',570],
  night:['한쪽 눈으로 살피고 두 눈을 감으며 천천히 기대요.',970],
  dew:['물방울 끝을 기울이며 두 번 통통 튀어요.',610]
};
window.starReplyPose=(id,t,s,extra,smooth,density)=>{
  const rise=(a,b)=>smooth((t-a)/(b-a));
  const pulse=(a,b,c,d)=>rise(a,b)-rise(c,d);
  const hop=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return 4*u*(1-u)};
  let x=0,y=0,r=0,stretch=0,tip=0;
  extra.blink=0;
  const beat=s[10];
  if(id==='crumb'){
    const leap=hop(330,860),press=pulse(120,250,280,385)+pulse(815,909,945,1130);
    const left=pulse(1070,1220,1260,1430),right=pulse(1400,1570,1600,1830);
    x=4*(right-left);y=-17*leap;r=6*(right-left)-5*leap;
    stretch=.085*leap-.13*press-.098*(left+right);
    extra.blink=Math.max(left,right);extra.bend=-1.6;
  }else if(id==='soot'){
    const curl=pulse(45,505,690,1190),release=hop(1050,1550);
    x=-2*curl;y=-2*release;r=-6*curl;stretch=-.19*curl+.038*release;
    extra.lids=[curl,curl];extra.bend=1.4;extra.blush=.27*curl;
  }else if(id==='pink'){
    const duck=pulse(80,310,380,610),peek=pulse(395,795,1010,1570);
    x=5*peek-2*duck;y=-4*peek;r=10*peek-5*duck;stretch=-.105*duck+.03*peek;
    extra.blush=.52*pulse(170,580,980,1650);extra.blink=duck;extra.bend=-1.4;
  }else if(id==='mint'){
    const skip=hop(250,810),land=pulse(765,848,885,1060),back=hop(850,1200);
    x=7*skip-3*back;y=-14*skip-3*back;r=-12*skip+6*back;
    stretch=.065*skip-.14*land-.1*pulse(40,175,195,290);
    extra.lids=[0,1-pulse(40,150,250,405)-pulse(980,1200,1280,1530)];
  }else if(id==='night'){
    const lean=pulse(170,960,1150,1840),look=pulse(15,240,340,610);
    x=6*lean;y=-2*lean;r=13*lean;stretch=-.055*lean;
    extra.lids=[1-.8*look,1];extra.bend=1.35;
  }else{
    const first=hop(275,780),second=hop(820,1190);
    const touch=pulse(730,800,823,920)+.6*pulse(1150,1210,1230,1370);
    y=-14*first-7*second;r=5*first-4*second;tip=6*first-4*second;
    stretch=.12*first+.06*second-.16*touch;extra.widen=.13*first;
  }
  const k=density===9?1:density===24?.8:.6;
  s[0]=x*k;s[1]=y*k;s[2]=r*k;s[3]=1+stretch*k;
  // 수축과 착지는 한 번만 반영하고 두 박동의 밝기는 기존 발광에 맡긴다.
  return [-stretch*12*k+beat,(-stretch*9+beat)*k,0,tip*k];
};
