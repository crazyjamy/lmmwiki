import {createState,level} from './dust-engine.mjs'
import {goldInterval} from './economy.mjs'
import {syncCollection} from './collection-book.mjs'
import {DUSTS} from './dust-data.mjs'
import {QUESTS} from './adventures.mjs'
import {keepPostcard} from './dust-life.mjs'
import {journal,depart,collectTrip,destinations} from './star-trips.mjs'
import {afterwordScene} from './story-aftermath.mjs'
import {editions} from './monthly-sky.mjs'
export const ori=editions.find(x=>x.id==='Ori')
export {QUESTS,DUSTS,destinations}
export function fresh(now=Date.now(),seed=true){
 const s=createState(now)
 s.roomLevel=70
 s.dusts=['soot','soot','crumb','pink'].map((id,i)=>{
 const d={...s.dusts[0],uid:[2,10,11,12][i],nickname:['밤이','달이','솔라','로제타'][i],id,xp:8,readStories:[0]}
 d.goldRemaining=goldInterval(s,d);d.goldAt=now+d.goldRemaining;return d})
 s.nextUid=13;s.selectedUid=2;syncCollection(s);journal(s)
 const a={s,owners:{},pin:null,selected:2,route:'window',offset:0,last:null}
 if(seed){
 keepPostcard(s,s.dusts[2],'window',now-100000)
 go(a,2,now-90000,'yes');claim(a,now);a.last=null
 }
 return a
}
export const missing=(s,d)=>QUESTS.filter(q=>!s.life.postcards.some(p=>p.id===d.id+':'+q.id))
export function go(a,uid,time,mode='random',rng=Math.random,target=null){
 const s=a.s,d=s.dusts.find(x=>x.uid===uid)
 if(!d)return false
 const list=missing(s,d),seq=[0,0,mode==='yes'?0:.9,(Math.max(0,list.findIndex(q=>q.id===a.route))+.5)/(list.length||1)]
 if(!depart(s,d,level(d.xp),DUSTS.find(x=>x.id===d.id).essence,mode==='random'?rng:()=>seq.shift(),time,target))return false
 a.mode=mode;a.last=null;a.selected=uid;return true
}
export function claim(a,time,rng=Math.random){
 const s=a.s,t=s.starTrips.trip
 if(!t)return false
 const d=s.dusts.find(x=>x.uid===t.uid),n=s.life.postcards.length,k=s.life.afterwords?.length||0
 if(!collectTrip(s,time,a.mode==='no'?()=>({soot:.9,crumb:.5,pink:.1}[d.id]):rng))return false
 const card=n<s.life.postcards.length?s.life.postcards[0]:null
 if(card){a.owners[card.id]=d.uid;a.route=card.route}
 const e=s.life.afterwords?.length>k&&s.life.afterwords.find(e=>e.uid===d.uid&&e.kind==='route')
 a.last={uid:d.uid,card,scene:e?afterwordScene(d,e):null,i:Math.floor(t.q/2)}
 return true
}
