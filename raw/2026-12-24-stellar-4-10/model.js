import {createState,level,pet,mergeDust,mergeCandidates,mix,finishMix,swapStoredDust,takeOutDust,storeDust,inRoom,readStory,unlockedStories} from './dust-engine.mjs'
import {DUSTS,STORIES} from './dust-data.mjs'
import {goldInterval,goldProduction,collectGold,collectAllGold,buyFairy,upgradeRoom,ROOMS} from './economy.mjs'
import {dropDailySparkles,collectDailySparkle,startDailySparkle} from './daily-sparkles.mjs'
import {syncCollection} from './collection-book.mjs'
import {resumeLife,keepPostcard,lifeScene,smallWish,claimWish} from './dust-life.mjs'
import {journal,depart,collectTrip,destinations} from './star-trips.mjs'
import {QUESTS} from './adventures.mjs'
import {claimFurnitureQuest,furnitureQuest} from './furniture-quests.mjs'
import {icon} from './icons.mjs'
import {uiIcon} from './ui-icons.mjs'
import {editions} from './monthly-sky.mjs'
export {level,pet,mergeCandidates,mix,finishMix,swapStoredDust,takeOutDust,storeDust,inRoom,readStory,unlockedStories,DUSTS,STORIES,goldProduction,collectGold,collectAllGold,buyFairy,upgradeRoom,ROOMS,lifeScene,smallWish,claimWish,destinations,QUESTS,claimFurnitureQuest,furnitureQuest,icon,uiIcon}
export const ori=editions.find(x=>x.id==='Ori')
export function fresh(n=20,moa=true,pending=true,now=Date.now()){
 const before=now-86400000,s=createState(before)
 s.roomLevel=25;s.gold=60;s.sparkles=86;s.fairyOwned=moa;s.adventureCount=5
 const ids=[0,1,1,...DUSTS.map((_,i)=>i).slice(2)].slice(0,n+1)
 s.dusts=ids.map((i,j)=>{
 const d={...s.dusts[0],id:DUSTS[i].id,uid:j+1,nickname:['솔라','밤이','달이'][j]||'',stored:j===n,xp:8,readStories:[0]}
 startDailySparkle(d,before);d.goldRemaining=goldInterval(s,d);d.goldAt=before+d.goldRemaining;return d})
 s.nextUid=n+2;s.selectedUid=2;syncCollection(s);journal(s)
 s.roomPositions.dust={2:{x:30,y:42},3:{x:42,y:42},1:{x:68,y:22}}
 const a={s,n,moa,pending,offset:0,memory:{2:{play:0},3:{play:1}},archive:[],owners:{},entry:null,seen:false,zone:0}
 keepPostcard(s,s.dusts[1],'window',before);a.owners['soot:window']=2
 if(pending){
 const r=[0,0,.1,.7]
 depart(s,s.dusts[0],5,'moon',()=>r.shift(),now-120000)
 }else keepPostcard(s,s.dusts[0],'window',before)
 a.entry=resumeLife(s,now);dropDailySparkles(s,now)
 return a
}
export function gifts(a,now){
 let total=0
 for(const d of [...a.s.dailySparkles.drops])total+=collectDailySparkle(a.s,d.uid,now).amount||0
 return total
}
export function send(a,uid,now){
 const d=inRoom(a.s).find(x=>x.uid===uid)
 return d&&depart(a.s,d,level(d.xp),DUSTS.find(x=>x.id===d.id).essence,Math.random,now)
}
export function receive(a,now){
 const s=a.s,t=s.starTrips.trip,n=s.life.postcards.length
 if(!t||!collectTrip(s,now))return false
 const p=s.life.postcards.length>n?s.life.postcards[0]:null
 if(p)a.owners[p.id]=t.uid
 dropDailySparkles(s,now)
 return {uid:t.uid,card:p,material:destinations[Math.floor(t.q/2)].material}
}
export function merge(a,id,other,time){
 const d=a.s.dusts.find(x=>x.uid===other)
 if(!d)return false
 const r=mergeDust(a.s,id,other,time)
 if(!r.ok)return false
 a.archive.push({d,mem:a.memory[other]||{}});delete a.memory[other];return true
}
