function teacher117(d){
 if(d.stored||isAway(state,d.uid)||starZone(d)!==currentZone(state))return
 return roomResidents(state).find(x=>x.id===d.id&&x.uid!==d.uid&&level(x.xp)>level(d.xp)&&starZone(x)===currentZone(state)&&!isAway(state,x.uid))
}
function move117(a){return a.arrival114?.steps?.slice(-1)||(state.decorations.includes('rug')?'o':'j')}
function offer117(d){
 const a=teacher117(d)
 return a?'<button class="button secondary full" id="learn117">'+esc(label114(a))+'에게 '+words114(move117(a))+' 배우기</button>':''
}
function learn117(d){
 const a=teacher117(d)
 if(!a||saveBlocked||saveConflict)return
 const move=move117(a)
 d.lesson117={uid:a.uid,id:a.id,move}
 remember115(a,d,move,move)
 close()
 go('room')
 schedule114(42000)
 const cancel=()=>clearTimeout(start)
 const start=setTimeout(()=>{document.removeEventListener('pointerdown',cancel,true);try115('',d.uid)},380)
 document.addEventListener('pointerdown',cancel,{once:true,capture:true})
}
function note117(d){
 const l=d.lesson117
 return l?'<p class="note115">#'+l.uid+'에게 처음 배운 몸짓 · '+words114(l.move)+'</p>':''
}
function preview117(d,other){
 const lines=[]
 if(kin115(other).length)lines.push('#'+other.uid+'와 함께하던 놀이는 끝나요.')
 if(d.lesson117)lines.push('#'+d.uid+'의 '+words114(d.lesson117.move)+' 몸짓은 남아요.')
 if(other.lesson117)lines.push('#'+other.uid+'가 배운 '+words114(other.lesson117.move)+' 몸짓은 남지 않아요.')
 if(d.first119)lines.push('#'+d.uid+'의 첫 귀환 인사 기록은 남아요.')
 if(other.first119&&other.first119.at!==d.first119?.at)lines.push('#'+other.uid+'의 상세 기록은 사라져요.')
 return lines.length?'<p class="note115">'+lines.join(' ')+'</p>':''
}
document.addEventListener('click',e=>{
 if(e.target.closest('#keep117')){close();go('room')}
})
