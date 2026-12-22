const q=id=>document.getElementById(id),cards=[...document.querySelectorAll('article')];
let selected=1,count=9;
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
