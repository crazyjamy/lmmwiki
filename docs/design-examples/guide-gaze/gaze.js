function startFairyGaze(root){
 const guides=[];
 for(const id of ['fairyCollect','adventureDoor','roomQuestGuide']){
  const svg=root.getElementById(id)?.querySelector('svg[data-resting]');
  if(!svg)continue;
  const {left,top,width,height}=svg.getBoundingClientRect();
  if(!width||!height)continue;
  const kind=svg.dataset.fairy;
  guides.push({svg,kind,x:left+width/2,y:top+height/2,
   range:width*(kind==='nari'?2.15:3),margin:width*.32});
 }
 let current;
 function clear(){
  if(!current)return;
  const {svg}=current;
  delete svg.dataset.watching;
  for(const key of ['--look-x','--look-y','--look-tilt'])svg.style.removeProperty(key);
  current=null;
 }
 function follow(x,y){
  let target=null,best=Infinity;
  for(const g of guides){
   const distance=Math.hypot(x-g.x,y-g.y);
   const bias=g===current?g.margin:0;
   if(distance>g.range+bias||distance-bias>=best)continue;
   best=distance-bias;
   target=g;
  }
  if(target!==current){
   clear();
   if(!target)return;
   current=target;
   current.svg.dataset.watching='';
  }
  if(!current)return;
  const {svg,kind}=current,dx=x-current.x,dy=y-current.y;
  const length=Math.max(24,Math.hypot(dx,dy));
  const reach=kind==='fairy'?2:1.5;
  svg.style.setProperty('--look-x',(reach*dx/length).toFixed(2)+'px');
  svg.style.setProperty('--look-y',(1.15*dy/length).toFixed(2)+'px');
  svg.style.setProperty('--look-tilt',((kind==='keeper'?6:3.5)*dx/length).toFixed(2)+'deg');
 }
 return {follow,clear};
}
