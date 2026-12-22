// 이름과 강조색은 공개 68의 ROOM_TIERS 순서다. 각 빛은 중심 x, 지평선에서의 높이, 가로·세로 반경, 불투명도 순이다.
const themes=[
 ['첫빛 성단','#cfd3bd','은빛 대기 한가운데에 작은 미색 빛을 둡니다.',[[390,0,260,105,.12]]],
 ['햇무리 성운','#ecd9a0','왼쪽에서 아침 햇살처럼 금빛이 번집니다.',[[205,8,435,310,.17],[195,0,240,56,.11]]],
 ['초록빛 소용돌이','#b9d09a','오른쪽 위로 연둣빛이 감겨 올라갑니다.',[[540,8,365,180,.24],[645,148,180,260,.10]]],
 ['새벽의 별자리','#c4b9e0','가느다란 라일락빛이 중앙에서 솟습니다.',[[388,0,205,450,.22],[388,0,350,85,.10]]],
 ['바람결 성운','#a8d2bd','민트빛이 양 끝에서 낮게 스칩니다.',[[84,0,385,190,.23],[720,0,305,140,.19]]],
 ['달구름 은하','#bdb6e0','달빛처럼 넓은 보랏빛이 오른쪽에 걸립니다.',[[582,82,435,330,.16],[590,5,215,110,.12]]],
 ['꿈결 성운','#e3b8cf','왼쪽의 장밋빛이 중앙까지 부드럽게 이어집니다.',[[206,30,380,380,.15],[475,0,310,140,.15]]],
 ['푸른 지평선','#9fcbe0','차가운 파란빛이 행성의 곡선을 따라 길게 이어집니다.',[[390,4,810,115,.29],[390,0,510,44,.12]]],
 ['보랏빛 별무리','#aaa6d6','보랏빛 두 무리 사이에 어두운 틈을 남깁니다.',[[174,0,230,345,.23],[589,0,248,240,.26]]],
 ['귀환의 은하계','#e6cd85','첫빛이 있던 중앙에 따뜻한 금빛이 모입니다. Lv.100도 같은 하늘입니다.',[[390,0,565,260,.145],[390,0,225,94,.125]]]
];
const q=id=>document.getElementById(id),cards=[...document.querySelectorAll('article')];
let selected=1,count=9;
const range=i=>'Lv.'+(i?i*10:1)+'–'+(i===9?100:i*10+9);
function paint(canvas,i){
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),mini=canvas.height<1000;
 const color=themes[i][1],y=mini?183:1688*.57,rad=780*1.28;
 const rgb=color.slice(1).match(/../g).map(s=>parseInt(s,16));
 const mean=(rgb[0]+rgb[1]+rgb[2])/3;
 const tint=rgb.map(v=>Math.max(0,Math.min(255,Math.round(mean+2.1*(v-mean)))));
 ctx.fillStyle='#03050b';ctx.fillRect(0,0,780,canvas.height);
 function glow(x,h,w,r,a,c){
  ctx.save();ctx.translate(x,y+rad-Math.sqrt(rad**2-(x-390)**2)-h);ctx.scale(w,r);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 glow(390,0,800,620,.066,[199,211,230]);
 glow(390,0,580,225,.059,[199,211,230]);
 for(const light of themes[i][3])glow(...light,tint);
 if(!mini)skyTexture(ctx,y,rad);
 ctx.beginPath();ctx.arc(390,y+rad,rad,0,7);ctx.fillStyle='#05070c';ctx.fill();
 ctx.strokeStyle=color+'55';ctx.lineWidth=1.6;ctx.stroke();
}
function show(j){
 cards.forEach((c,i)=>{c.classList.toggle('active',i===j);q('switch').children[i].setAttribute('aria-pressed',String(i===j))});
}
function update(){
 q('pick').value=String(selected);
 q('note').textContent=themes[selected][2];
 q('switch').firstElementChild.textContent=selected?'이전 구간':'3단계 기준';
 for(const b of q('themes').children)b.setAttribute('aria-pressed',String(+b.value===selected));
 for(const b of q('count').children)b.setAttribute('aria-pressed',String(+b.value===count));
 cards.forEach((card,j)=>{
  const i=selected+j-1,canvas=card.querySelector('canvas'),img=card.querySelector('img'),t=card.querySelector('.tint');
  const title=card.querySelector('h2 b');
  if(i<0){
   paintHorizon(card,1,57,skyTexture);
   title.textContent='3단계 · 고요한 우주';
  }else{
   title.textContent=range(i)+' · '+themes[i][0];paint(canvas,i);
   t.style.setProperty('--accent',themes[i][1]);
  }
  t.hidden=i<0||!q('tint').checked;
  img.hidden=q('mode').value==='none';
  if(!img.hidden)img.src='sky-room/'+q('mode').value+'-'+count+'.png';
 });
}
function choose(i){selected=i;show(1);update()}
themes.forEach(([name],i)=>{
 const b=document.createElement('button');b.value=i;
 b.innerHTML='<canvas width="780" height="245"></canvas><small>'+range(i)+'</small><span>'+name+'</span>';
 paint(b.firstChild,i);b.onclick=()=>{choose(i);if(matchMedia('(max-width:720px)').matches)q('pick').scrollIntoView()};
 q('themes').append(b);q('pick').add(new Option(range(i)+' · '+name,i));
});
for(const n of [1,9,24,50]){
 const b=document.createElement('button');b.value=n;b.textContent=n+'마리';b.onclick=()=>{count=n;update()};q('count').append(b);
}
[...q('switch').children].forEach((b,i)=>b.onclick=()=>show(i));
q('mode').onchange=q('tint').onchange=update;
q('pick').onchange=()=>choose(+q('pick').value);
update();
