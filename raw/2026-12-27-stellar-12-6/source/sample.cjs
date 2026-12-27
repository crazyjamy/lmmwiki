const ids='crumb soot puff violet star milk crumb toast sprout moss cloud peach mint crumb coral clover snow dew tangerine crumb'.split(' ')
module.exports=function sample(s){
 const make=(id,uid,stored)=>({id,uid,xp:0,nickname:'',readStories:[],stored})
 s.dusts.push(make('pink',2,false))
 const moves=['spin','hop','sway']
 let count=0
 ids.forEach((id,i)=>{
 const d=make(id,i+3,true)
 if(i===6){d.nickname='산들';d.xp=8}
 d.firstHello={move:id==='crumb'?moves[++count%3]:moves[i%3],guest:{id:'crumb',uid:1,nickname:''}}
 s.dusts.push(d)
 })
 s.nextUid=23
 return s
}
module.exports.ids=ids
