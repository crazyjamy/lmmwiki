// 효과마다 난수열을 고정해 다른 효과를 꺼도 배치가 바뀌지 않는다.
function sequence(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function skyTexture(ctx,y,rad,{air=true,dust=true,far=true}={}){
 if(air){
  const frame=ctx.getImageData(0,0,780,Math.ceil(y+110)),pixels=frame.data,rand=sequence(17);
  for(let x=0;x<780;x++){
   const edge=y+rad-Math.sqrt(rad*rad-(x-390)**2);
   for(let row=Math.max(0,Math.floor(edge)-515);row<edge;row++){
    const j=4*(row*780+x),strength=Math.min(1,pixels[j+1]/30);
    const grain=(rand()+rand()-1)*18*strength*(1-(edge-row)/520);
    for(let c=0;c<3;c++)pixels[j+c]+=grain;
   }
  }
  ctx.putImageData(frame,0,0);
 }
 function dot(x,y,r,a){
  ctx.fillStyle='rgba(197,219,249,'+a+')';
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
 }
 if(dust){
  const rand=sequence(301);
  for(let i=0;i<2800;i++){
   const x=rand()*780, offset=rand()+rand()+rand()-1.5;
   const row=735-x*.62+58*Math.sin(x/123)+offset*235;
   if(row>115)dot(x,row,.3+rand()*.63,.025+rand()*.105);
  }
 }
 if(far){
  const rand=sequence(2212);
  for(let i=0;i<370;i++){
   const x=rand()*780,row=110+rand()*(y-95),size=rand()**5;
   if(size>.83){dot(x,row,6,.024);dot(x,row,3.3,.07)}
   dot(x,row,.46+size*1.28,.14+size*.48);
  }
 }
}
