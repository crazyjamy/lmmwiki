import {createState,pet,mergeDust,mix,finishMix,unlockedStories,storeDust} from './dust-engine.mjs'
import {goldInterval,collectGold,collectAllGold,goldProduction,ROOMS,upgradeRoom,materialPrice} from './economy.mjs'
import {DUSTS,RARITIES} from './dust-data.mjs'
import {syncCollection} from './collection-book.mjs'
import {dropDailySparkles,collectDailySparkle,startDailySparkle} from './daily-sparkles.mjs'
import {resumeLife,smallWish,claimWish} from './dust-life.mjs'
import {syncReceiver} from './receiver.mjs'
import {depart,collectTrip,journal} from './star-trips.mjs'
export {DUSTS,ROOMS,upgradeRoom,mergeDust,mix,finishMix,unlockedStories,storeDust,dropDailySparkles,collectDailySparkle,collectGold,collectAllGold,pet,goldProduction,depart,collectTrip}
export const start=Date.parse('2026-12-24T12:00:00+09:00'),day=86400000
export const recipe=RARITIES.map(r=>materialPrice('group','daily')+materialPrice('rarity',r.id)+r.cost*materialPrice('essence','leaf'))
export function setup(n,moa=false,gear=false,lv=25,xp=0,same=false){
 const s=createState(start);s.gold=s.sparkles=0;s.roomLevel=lv;s.fairyOwned=moa
 if(gear){
 s.decorations=['plant','musicbox','basket'];s.ownedFurniture=[...s.decorations]
 for(const id of s.decorations)s.furnitureLevels[id]=1
 }
 s.dusts=Array.from({length:n},(_,i)=>{
 const d={...s.dusts[0],uid:i+1,id:DUSTS[same?0:i].id,xp,readStories:[]}
 startDailySparkle(d,start);d.goldRemaining=goldInterval(s,d);d.goldAt=start+d.goldRemaining;return d})
 s.life.notedDecorations=[...s.decorations]
 for(const bank of Object.values(s.materials))for(const key of Object.keys(bank))bank[key]=0
 s.roomPositions.dust[1]={x:34,y:40}
 if(n>1)s.roomPositions.dust[2]={x:42,y:40}
 s.nextUid=n+1;s.selectedUid=1;syncCollection(s);syncReceiver(s,start);journal(s);return s
}
export function payout(s,now,only=false){
 if(s.fairyOwned&&!only)return collectAllGold(s,now).amount
 let v=0;for(const d of only?s.dusts.slice(0,1):s.dusts)v+=collectGold(s,d.uid,now).amount||0
 return v
}
export function visit(s,time,mode){
 const n=s.dusts.length,entry=resumeLife(s,time),gold=s.gold,sp=s.sparkles
 dropDailySparkles(s,time)
 const available=s.dusts.reduce((v,d)=>v+goldProduction(s,d,time).amount,0)
 const waiting=s.dailySparkles.drops.length
 let income=0,gifts=0,care=0,wishes=0,rock=0,leaf=0,trip=0,second=0
 if(mode!=='watch'){
 const only=mode==='solo'
 income=payout(s,time,only)
 for(const item of [...s.dailySparkles.drops])if(!only||item.uid===1)gifts+=collectDailySparkle(s,item.uid,time).amount
 if(mode!=='wallet'){
 const many=mode==='many'||mode==='spread',count=mode==='solo'||mode==='short'?1:6
 for(let i=0;i<count;i++){
 const uid=many?1+i%n:1
 care+=pet(s,time+1200*i,uid).amount||0
 if(!i||mode==='many'&&i<n){
 const d=s.dusts[uid-1],w=smallWish(s,d,time+1200*i)
 if(w.kind!==0){
 s.roomPositions.dust[uid]=w.kind===1?{x:68,y:22}:{...s.roomPositions.dust[uid===1?2:1]||{x:34,y:40}}
 if(w.kind===2){s.roomPositions.dust[uid].x+=8}
 wishes+=claimWish(s,uid,time+1200*i).amount||0
 }
 }
 }
 if(['one','spread','many','trip'].includes(mode)){
 if(mode==='trip'){
 const before=s.gold,initial=s.materials.essence.leaf
 depart(s,s.dusts[0],1,DUSTS[0].essence,()=>.8,time+10000,0)
 if(!collectTrip(s,s.starTrips.trip.end))throw Error('trip')
 trip=s.gold-before;rock=1;leaf=s.materials.essence.leaf-initial
 }
 second=payout(s,time+300000)
 }
 }
 }
 return {gold:s.gold-gold,spark:s.sparkles-sp,available,waiting,income,gifts,care,wishes,receiver:s.sparkles-sp-gifts-care-wishes,trip,rock,leaf,second,story:entry?.text.split('\n')[0]||''}
}
export function run(n,gap,mode,moa=false,gear=false,count=1){
 const s=setup(n,moa,gear);let last
 for(let i=1;i<=count;i++)last=visit(s,start+gap*i,mode)
 return {...last,totalGold:s.gold,totalSpark:s.sparkles,stock:s.starTrips.stock[0],essence:s.materials.essence.leaf}
}
