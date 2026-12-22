const q=id=>document.getElementById(id),cards=[...document.querySelectorAll('article')];
let count=9;
for(const card of cards)card.querySelector("canvas").getContext("2d",{willReadFrequently:true});
function toggle(index){
 cards.forEach((card,i)=>{
  card.classList.toggle('show',i===index);
  q('switch').children[i].setAttribute('aria-pressed',String(i===index));
 });
}
[...q('switch').children].forEach((b,i)=>b.onclick=()=>toggle(i));
for(const n of [1,9,24,50]){
 const b=document.createElement('button');
 b.textContent=n+'마리';b.value=n;b.onclick=()=>{count=n;update()};
 q('count').append(b);
}
skyPalette.forEach(([name],i)=>q('sky').add(new Option(name,i)));
q('sky').value='1';
for(const el of document.querySelectorAll('input,select'))el.onchange=()=>{toggle(1);update()};
function depth(ctx,y,rad){
 skyTexture(ctx,y,rad,{air:q('air').checked,dust:q('dust').checked,far:q('far').checked});
}
function update(){
 for(const b of q('count').children)b.setAttribute('aria-pressed',String(+b.value===count));
 const zoom=q('detail').getContext('2d');
 cards.forEach((card,i)=>{
  const mode=q('layer').value,scene=card.querySelector('img');
  paintHorizon(card,+q('sky').value,57,i?depth:null);
  card.querySelector('b').textContent=(i?'3단계 · ':'2단계 · ')+card.querySelector('b').textContent;
  scene.hidden=mode==='none';
  if(!scene.hidden)scene.src='sky-room/'+mode+'-'+count+'.png';
  zoom.drawImage(card.querySelector('canvas'),250,898,280,90,0,i*180,560,180);
 });
 zoom.fillStyle='#4a586c';zoom.fillRect(0,179,560,2);
}
update();
