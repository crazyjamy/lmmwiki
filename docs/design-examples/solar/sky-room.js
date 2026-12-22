const q=id=>document.getElementById(id);
let count=9,height=57,original=false;
const heights=[50,57,65],main=document.querySelector('main');
function choices(id,values,unit,change){
 for(const v of values){
  const btn=document.createElement('button');
  btn.value=v;btn.textContent=v+unit;
  btn.onclick=()=>{change(v);original=false;update()};
  q(id).append(btn);
 }
}
choices('count',[1,9,24,50],'마리',v=>count=v);
choices('height',heights,'%',v=>height=v);
skyPalette.forEach(([name],i)=>q('sky').add(new Option(name,i)));
q('sky').value='1';
for(const id of ['sky','layer','tier'])q(id).onchange=()=>{original=false;update()};
q('original').onclick=()=>{original=!original;update()};
const cards=heights.map(h=>{
 const card=document.createElement('article');
 card.innerHTML='<b></b><div class="frame"><canvas width="780" height="1688"></canvas><img src="sky-room/tier.png" alt="" hidden><img alt=""></div>';
 main.append(card);return card;
});
function update(){
 for(const [id,v] of [['count',count],['height',height]])
  for(const b of q(id).children)b.setAttribute('aria-pressed',String(+b.value===v));
 q('original').setAttribute('aria-pressed',String(original));
 q('original').textContent=original?'시안으로 돌아가기':'공개 68 원본';
 const mobile=matchMedia('(max-width:800px)').matches;
 cards.forEach((card,i)=>{
  const h=heights[i],base=original&&(mobile?h===height:i===0);
  card.classList.toggle('active',h===height);
  paintHorizon(card,+q('sky').value,h);
  if(base)card.querySelector('b').textContent='공개 68 · 전체 화면';
  const [light,scene]=card.querySelectorAll('img');
  light.hidden=base||!q('tier').checked;
  scene.src='sky-room/'+(base?'original':q('layer').value)+'-'+count+'.png';
  scene.alt='은하계 홈 · 별 '+count+'마리';
 });
}
matchMedia('(max-width:800px)').addEventListener('change',update);
update();
