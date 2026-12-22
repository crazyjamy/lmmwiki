const q=id=>document.getElementById(id),cards=[...document.querySelectorAll('article')];
const variants={
 lilac:[.32,'보라색 두 무리와 대각선 별가루를 남겼어요.'],
 tide:[.40,'아래쪽 청록 물결이 보이도록 위로 올렸어요.'],
 eclipse:[.38,'푸른 고리를 별빛 창가에서 왼쪽 위로 옮겼어요.'],
 dawn:[.32,'여명의 금빛 띠와 푸른 가장자리를 낮은 농도로 겹쳤어요.']
};
let count,sky;
function show(i){
 cards.forEach((c,j)=>{c.classList.toggle('show',j===i);q('switch').children[j].setAttribute('aria-pressed',String(i===j))});
}
for(let i=1;i<themes.length;i++)q('level').add(new Option(range(i)+' · '+themes[i][0],i));
for(const group of ['light','motion','edge']){
 q(group).add(new Option('없음',''));
 for(const l of looks.filter(l=>l.group===group))q(group).add(new Option(l.ko,l.id));
}
for(const item of [{id:'',ko:'기본 · 레벨 테마'},...looks.filter(l=>l.group==='sky')]){
 const b=document.createElement('button');b.value=item.id;b.innerHTML=skyArt({sky:item.id})+'<strong>'+item.ko+'</strong>';
 b.onclick=()=>{sky=item.id;update()};q('skies').append(b);
 q('mobileSky').add(new Option(item.ko,item.id));
}
for(const n of [1,9,24,50]){
 const b=document.createElement('button');b.value=n;b.textContent=n+'마리';
 b.onclick=()=>{count=n;update()};q('count').append(b);
}
function update(){
 const tier=+q('level').value,mode=q('scene').value;
 const wear={sky,light:q('light').value,motion:q('motion').value,edge:q('edge').value};
 q('mobileSky').value=sky;q('strength').disabled=!sky;
 for(const b of q('skies').children)b.setAttribute('aria-pressed',String(b.value===sky));
 for(const b of q('count').children)b.setAttribute('aria-pressed',String(+b.value===count));
 q('note').textContent=sky?variants[sky][1]:'기본 배경에서는 4단계의 레벨 빛을 그대로 유지해요.';
 cards.forEach((card,i)=>{
  const mult=i&&sky?+q('strength').value:1;
  const canvas=card.querySelector('canvas'),key=tier+'-'+mult;
  if(canvas.dataset.key!==key){paint(canvas,tier,mult);canvas.dataset.key=key}
  card.style.setProperty('--haze',sky?variants[sky][0]:0);
  card.querySelector('.art').innerHTML=skyArt(wear);
  const img=card.querySelector('img');img.hidden=mode==='none';
  if(!img.hidden)img.src='sky-room/'+mode+'-'+count+'.png';
 });
}
function reset(){
 count=9;sky='eclipse';q('level').value='9';
 for(const id of ['light','motion','edge','strength','scene'])q(id).selectedIndex=0;
 show(1);update();
}
for(const el of document.querySelectorAll('select'))el.onchange=()=>{
 if(el.id==='mobileSky')sky=el.value;
 if(el.id==='strength')show(1);
 update();
};
[...q('switch').children].forEach((b,i)=>b.onclick=()=>show(i));
q('reset').onclick=reset;reset();
