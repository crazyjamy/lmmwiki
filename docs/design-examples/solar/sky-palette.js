 const skyPalette=[
 ['① 푸른 대기','#63caff',.42,1.25],
 ['② 고요한 우주','#c7d3e6',.22,1.28],
 ['③ 태양풍','#ff743b',.42,10],
 ['④ 보랏빛 성운','#b6acff',.44,5],
 ['⑤ 일식','#30d9ed',.48,8]
 ];
 function paintHorizon(card,n,h,paintSky){
  const [name,color,opacity,r]=skyPalette[n],ctx=card.querySelector('canvas').getContext('2d');
  card.querySelector('b').textContent=name+' · '+h+'%';
  const height=ctx.canvas.height,y=height*h/100,rad=r*780;
  ctx.fillStyle='#03050b';ctx.fillRect(0,0,780,height);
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
  if(paintSky)paintSky(ctx,y,rad);
  else for(let i=1;i<235;i++){
   ctx.fillStyle='rgba(205,225,255,'+(.12+.35*(i%7)/7)+')';
   ctx.beginPath();ctx.arc(i*317%780,(i*i*73%1297)*height/1300,.55+i%5*.23,0,7);ctx.fill();
  }
  ctx.beginPath();ctx.arc(390,y+rad,rad,0,7);
  ctx.fillStyle='#05070c';ctx.fill();ctx.strokeStyle=color+'44';ctx.lineWidth=1.6;ctx.stroke();
 }
