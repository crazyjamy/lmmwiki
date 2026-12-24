import {editions,status,completedPostcards,creditReturn,creditSeoulReturn,markChapterRead} from './monthly-sky.mjs'
import {art,constellationFigure,isSeoulFigure,seoulSkyOptions} from './constellation.mjs'
export const day='2026-12-24',by=id=>editions.find(s=>s.id===id),ids=['Ori','Cas','Cru']
export const sky=(id,n=99)=>art(constellationFigure(by(id).name),n)
export const who={2:'밤이',10:'달이',11:'솔라'},sprites={2:1,10:1,11:0}
export const progress=(s,id)=>status(s.game,by(id),day)
export function gain(s,id){
 if(!ids.includes(id)||progress(s,id).opened>=5)return false
 if(id==='Cru')return !!creditReturn(s.game,'솔라',day,'crumb',id)
 const name=by(id).name,hour=seoulSkyOptions(day).find(x=>x.name===name).hour
 const seoulObservation={name,day,hour,id:id+'-demo-'+progress(s,id).opened}
 return !!creditSeoulReturn(s.game,{skyTarget:id,seoulObservation},'솔라',day,'crumb')?.credited
}
export function open(s,id,n){
 if(!ids.includes(id)||!Number.isInteger(n)||n<0||n>=progress(s,id).opened)return false
 markChapterRead(s.game,by(id),n,day)
 if(n===4)delete s.game.monthlySky.entries[id].finalPending
 return true
}
export function fresh(){
 const s={game:{},mem:[],gone:0}
 for(const id of ids)for(let n=0;n<(id==='Ori'?1:4);n++)gain(s,id)
 open(s,'Ori',0)
 return s
}
export function remember(s,id,n,uid){
 if(!Object.hasOwn(who,uid)||!Number.isInteger(uid)||uid===s.gone||!ids.includes(id)||!Number.isInteger(n)||n<0||n>=progress(s,id).opened||!s.game.monthlySky.entries[id].read?.includes(n))return false
 if(s.mem.some(x=>x.uid===uid&&x.id===id&&x.n===n))return false
 s.mem.push({uid,id,n});return true
}
export function card(s,id){
 if(!ids.includes(id)||!progress(s,id).cardReady)return false
 s.game.monthlySky.entries[id].cardSeen=true;return true
}
export function after(s,keep){
 if(s.gone||![2,10].includes(keep))return false
 s.gone=12-keep;return true
}
export {editions,status,completedPostcards,creditReturn,creditSeoulReturn,markChapterRead,isSeoulFigure}
