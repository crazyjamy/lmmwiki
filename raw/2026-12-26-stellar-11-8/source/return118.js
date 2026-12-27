// Resolve the original pair from the current save each time the journal opens.
function reunion118(s,traveler){
 if(!traveler||traveler.stored)return
 for(const p of pairs115(s)){
  if(p.a!==traveler.uid&&p.b!==traveler.uid)continue
  const other=s.dusts.find(d=>d.uid===(p.a===traveler.uid?p.b:p.a))
  if(!other||other.stored||isAway(s,other.uid)||starZone(other)!==starZone(traveler))continue
  const learner=p.b===traveler.uid?traveler:other
  const l=learner.lesson117
  const shared=l?.uid===p.a&&l.id===p.aId?l.move:null
  return {other,move:shared||(p.a===traveler.uid?p.move:p.reply),reply:shared||(p.a===traveler.uid?p.reply:p.move)}
 }
}
function heading118(traveler,seconds){
 const pair=reunion118(state,traveler)
 const name=traveler?esc(label114(traveler)):'별'
 if(!pair||seconds)return (traveler?'<span class="trip-avatar '+(seconds?'':'trip-homecoming')+'">'+dustPortrait(traveler)+'</span>':'')+'<div><small data-card-part="meta">'+name+(seconds?' · 탐험 중':' · 귀환 완료')+'</small>'
 const actor=(star,pose)=>'<span class="trip-avatar"><span data-pose="'+pose+'">'+dustPortrait(star)+'</span></span>'
 return '<div class="hello118'+(quiet114()?' still118':'')+'">'+actor(traveler,pair.move)+actor(pair.other,pair.reply)+'</div><div><small data-card-part="meta">'+name+' 돌아와서 '+words114(pair.move)+'<br>'+esc(label114(pair.other))+'도 반갑게 '+words114(pair.reply)+'</small>'
}
function alone118(field,nodes,scene){
 const trip=state.starTrips?.trip
 if(!trip||trip.end<=Date.now())return false
 const traveler=state.dusts.find(d=>d.uid===trip.uid)
 const pair=reunion118(state,traveler)
 const actor=pair&&nodes.get(pair.other.uid)
 if(!actor)return false
 const place=place116(field,[actor],'',scene)
 if(!place)return false
 together115(field,[actor],{move:pair.reply},false,'solo-'+actor.d.uid,place)
 return true
}
