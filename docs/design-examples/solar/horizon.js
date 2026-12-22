// 기존 여섯 별의 원화와 표정을 고정하고 하늘만 비교한다.
window.mountStarRoom=(root,scenes,reduced,create,smooth)=>{
 const skies=skyPalette;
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
 const paint=paintHorizon;
 let selected=0;
 function update(){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(selected===i)));
  root.querySelector('output').textContent=slider.value+'%';
  paint(cards[1],selected,Number(slider.value));
 }
 buttons.forEach((b,i)=>b.onclick=()=>{selected=i;update()});
 slider.oninput=update;paint(cards[0],1,57);update();
};
