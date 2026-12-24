import {createState,level} from './dust-engine.mjs'
import {goldInterval,FURNITURE} from './economy.mjs'
import {syncCollection} from './collection-book.mjs'
import {DUSTS} from './dust-data.mjs'
import {keepPostcard,smallWish,claimWish,lifeScene,localDay,FURNITURE_SPOTS} from './dust-life.mjs'
import {journal,depart,collectTrip} from './star-trips.mjs'
import {furnitureQuest,claimFurnitureQuest,unlockGalaxy} from './furniture-quests.mjs'
import {firstJourney} from './nari-journey.mjs'
import {nextGoal} from './progression.mjs'
import {icon} from './icons.mjs'
export {DUSTS,FURNITURE,unlockGalaxy,furnitureQuest,claimFurnitureQuest,smallWish,claimWish,localDay,firstJourney,nextGoal,lifeScene}
export const nari=icon('nari'),start=Date.parse('2026-12-24T21:00:00+09:00')
export function fresh(card=false){
 const s=createState(start-100000)
 s.roomLevel=25
 s.dusts=['soot','soot','crumb','pink'].map((id,i)=>{
 const d={...s.dusts[0],uid:[2,10,11,12][i],nickname:['밤이','달이','솔라','로제타'][i],id,xp:8,readStories:[0]}
 d.goldRemaining=goldInterval(s,d);d.goldAt=start+d.goldRemaining;return d})
 s.nextUid=13;s.selectedUid=2;syncCollection(s);journal(s)
 s.roomPositions.dust={2:{x:20,y:55},11:{x:31,y:55},10:{x:77,y:74},12:{x:42,y:30}}
 s.adventureCount=5
 for(const d of [s.dusts[0],s.dusts[2]])for(const route of ['bookshelf','window'])keepPostcard(s,d,route,start-200000)
 for(const f of FURNITURE)if(furnitureQuest(s,f.id).ready)s.ownedFurniture.push(f.id)
 const r=[0,0,card?.1:.7,0]
 depart(s,s.dusts[3],level(8),DUSTS[2].essence,()=>r.shift(),start-100000)
 return {s,now:start,card,focus:2}
}
export const receive=a=>collectTrip(a.s,a.now,()=>.1)
export function wishes(a){
 const scene=lifeScene(a.s)
 return Array.from(scene.values(),({d,pair,profile})=>({d,pair,fav:profile.favorite,w:smallWish(a.s,d,a.now,scene)}))
}
export function place(a,id){
 const {s}=a,x=wishes(a).find(y=>y.d.uid===id)
 if(!x||x.w.done||x.w.ready)return false
 let p={x:68,y:22}
 if(x.w.kind===2){const other=wishes(a).find(y=>y.d.uid!==id).d;const b=s.roomPositions.dust[other.uid];p={x:b.x+(b.x>75?-10:10),y:b.y+1}}
 if(x.w.kind===0){
 if(!s.ownedFurniture.includes(x.fav.id))return false
 if(!s.decorations.includes(x.fav.id))s.decorations.push(x.fav.id)
 const b=FURNITURE_SPOTS[x.fav.id];p={x:b.x+4,y:b.y+5}
 }
 s.roomPositions.dust[id]=p;return smallWish(s,x.d,a.now).ready
}
export function tick(a){a.now+=86400000}
export const ready=a=>FURNITURE.map(f=>furnitureQuest(a.s,f.id)).filter(x=>x.ready)
