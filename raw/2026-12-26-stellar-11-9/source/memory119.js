// Keep the original scene, independent of later names, levels and relationships.
function keep119(s,traveler,letter,now=Date.now()){
 const pair=reunion118(s,traveler)
 if(!pair)return
 const actor=(d,move)=>({uid:d.uid,id:d.id,xp:d.xp,name:label114(d),move})
 const scene={at:letter?.at??now,from:actor(traveler,pair.move),home:actor(pair.other,pair.reply)}
 for(const star of [traveler,pair.other])star.first119??=scene
 if(letter)letter.scene119=scene
}
function memory119(scene,postcard=false){
 if(!scene||!Number.isFinite(scene.at)||Math.abs(scene.at)>8.64e15)return ''
 const cast=[scene.from,scene.home]
 if(!cast.every(x=>x&&Number.isSafeInteger(x.uid)&&typeof x.name==='string'&&
   Number.isFinite(x.xp)&&typeof x.id==='string'&&getDust(x.id)&&/^[sjo]$/.test(x.move)))return ''
 const figure=x=>'<span class="pose119" data-gesture="'+x.move+'">'+dustArt(x.id,stage(x.xp),'',level(x.xp))+'</span>'
 const story=cast.map((x,i)=>'<span>'+esc(x.name)+(i?'의 답인사 · ':'의 인사 · ')+words114(x.move)+'</span>').join('')
 const tag=quiet114()?'div':'button'
 return '<'+tag+(tag==='button'?' type="button"':'')+' class="memory119"><span class="when119">'+
  (postcard?'엽서를 가져온 날':'처음 나눈 귀환 인사')+' · '+esc(lifeDate(scene.at))+'</span>'+
  '<span class="portraits119">'+cast.map(figure).join('')+'</span><span class="story119">'+story+'</span>'+
  (tag==='button'?'<span class="again119">↻ 그날의 인사 다시 보기</span>':'')+'</'+tag+'>'
}
document.addEventListener('click',event=>{
 const card=event.target.closest('button.memory119')
 if(!card||quiet114())return
 card.querySelectorAll('.pose119').forEach((node,i)=>{
  for(const animation of node.getAnimations())animation.cancel()
  gesture114(node,node.dataset.gesture,100+680*i)
 })
})
