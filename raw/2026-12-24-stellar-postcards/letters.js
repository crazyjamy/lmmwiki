function letters(){
 show('모험 엽서','<div id="album"></div>'+btn('travel2','루미의 탐험 수첩')+btn('back','보고 있던 별로'))
 const root=q('#album').attachShadow({mode:'open'})
 root.innerHTML='<style>*{box-sizing:border-box}.ui-icon{display:block}'+cardStyle+'</style><div id="modal">'+M.QUESTS.map(r=>{
 const list=s.life.postcards.filter(p=>p.route===r.id)
 return list.map(p=>{
 const star=M.DUSTS.find(x=>x.id===p.dustId)
 const date=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(p.at)
 const d=s.dusts.filter(x=>x.id===p.dustId).sort((x,y)=>y.xp-x.xp)[0]||{id:p.dustId,xp:8}
 const portrait=face(d).replace('class="star"','class="dust-art pastel-star"')
 return Cards.postcardCard({...Cards.postcardPassages(star,p.text),title:p.title,sender:star.name,portrait,color:star.color,context:r.name+'에서 · '+Cards.personality(star.id).mood.name,date})
 }).join('')
 }).join('')+'</div>'
 root.querySelectorAll('.has-foil').forEach(card=>Cards.bindPostcardFoil(card,()=>!reduce.matches))
}
