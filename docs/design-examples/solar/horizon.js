// 기존 여섯 별의 원화와 표정을 고정하고 하늘만 비교한다.
window.mountStarRoom=(root,scenes,reduced,create,smooth)=>{
 const skies=[
 ['① 푸른 대기','#63caff',.42,1.25],
 ['② 고요한 우주','#c7d3e6',.22,1.28],
 ['③ 태양풍','#ff743b',.42,10],
 ['④ 보랏빛 성운','#b6acff',.44,5],
 ['⑤ 일식','#30d9ed',.48,8]
 ];
 root.innerHTML=`<style>
 :host{display:block;color:#edf3ff;font:14px/1.5 system-ui}
 nav,label{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:12px}
 button{background:#182337;border:1px solid #53627a;border-radius:10px;padding:8px 12px;color:inherit;font:inherit;min-height:44px;cursor:pointer}
 button[aria-pressed=true]{background:#bde1ff;color:#102035}
 input{accent-color:#a9d1ff;flex:1;min-width:80px;height:34px}
 section{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}
 article{position:relative;overflow:hidden;border-radius:18px;aspect-ratio:390/650;background:#03050b}
 canvas{width:100%;height:100%}svg{position:absolute;overflow:visible;transform:translate(-50%,-50%)}.glint{visibility:hidden}
 b{position:absolute;left:6%;top:4%;font-weight:500;color:#c5cee1}
 @media(max-width:620px){section{grid-template-columns:1fr}article{width:min(100%,350px);margin:auto}}
 </style><nav>${skies.map(([s])=>'<button>'+s+'</button>').join('')}</nav>
 <label>비교할 지평선 높이<input type="range" min="45" max="65" value="57"><output></output></label>
 <section>${'<article><canvas width="780" height="1300"></canvas><b></b></article>'.repeat(2)}</section>`;
 const cards=root.querySelectorAll('article'),buttons=root.querySelectorAll('button'),slider=root.querySelector('input');
 const models=[{id:'crumb',name:'솔라',shape:'blob'},...starShapes];
 cards.forEach((card,c)=>{
  [[48,38,18],[21,61,14],[75,22,12],[77,55,14],[56,79,15],[22,25,11]].forEach(([x,y,w],i)=>{
   const model=models[i],uid='sky'+c+'-'+i+'-',a=create(model,'happy',uid);
   a.svg.setAttribute('viewBox','0 0 100 100');
   a.svg.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+w*.6+'%';
   card.append(a.svg);
   connectStarReaction(a,model.id,'happy',{glow:{checked:true},symbol:{checked:true}},smooth,uid+'finish');
   a.render(0,true);
  });
 });
 function paint(card,n,h){
  const [name,color,opacity,r]=skies[n],ctx=card.querySelector('canvas').getContext('2d');
  card.querySelector('b').textContent=name+' · '+h+'%';
  const y=13*h,rad=r*780;
  ctx.fillStyle='#03050b';ctx.fillRect(0,0,780,1300);
  function halo(x,y,w,h,color,alpha){
   ctx.save();ctx.translate(x,y);ctx.scale(w,h);
   const g=ctx.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,color);g.addColorStop(1,color+'00');ctx.globalAlpha=alpha;
   ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  halo(390,y,800,n===2?250:620,color,opacity*.38);
  halo(390,y,580,n===2?68:225,color,opacity*.6);
  if(n>=2)halo(390,y,450,42,n===4?'#ff8739':color,.30);
  if(n===4)for(const x of [60,720])halo(x,y,350,140,'#ffe5a5',.38);
  for(let i=1;i<235;i++){
   ctx.fillStyle='rgba(205,225,255,'+(.12+.35*(i%7)/7)+')';
   ctx.beginPath();ctx.arc(i*317%780,i*i*73%1297,.55+i%5*.23,0,7);ctx.fill();
  }
  ctx.beginPath();ctx.arc(390,y+rad,rad,0,7);
  ctx.fillStyle='#05070c';ctx.fill();ctx.strokeStyle=color+'44';ctx.lineWidth=1.6;ctx.stroke();
 }
 let selected=0;
 function update(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(selected===i)));
  root.querySelector('output').textContent=slider.value+'%';
  paint(cards[1],selected,Number(slider.value));
 }
 buttons.forEach((b,i)=>b.onclick=()=>{selected=i;update()});
 slider.oninput=update;paint(cards[0],1,57);update();
};
