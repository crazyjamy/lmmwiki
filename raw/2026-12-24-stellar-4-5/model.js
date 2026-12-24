import {createState,restore,mergeDust,level,mergeCandidates,mergeResultLevel,firstSolaPair} from './dust-engine.mjs'
import {goldInterval,goldProduction,collectGold} from './economy.mjs'
import {syncCollection} from './collection-book.mjs'
import {DUSTS,STORIES} from './dust-data.mjs'
import {localDay} from './dust-life.mjs'
import {giftStatus} from './star-gifts.mjs'
const start=1798070400000,at=start+300000
export function fresh(id='soot',a=3,b=4){
 const s=createState(start)
 s.roomLevel=25
 s.dusts=[a,b].map((lv,i)=>{
 const d={...s.dusts[0],id,uid:i?10:2,nickname:i?'달이':'밤이',xp:(lv-1)*2,readStories:lv<2?[]:i?[lv-2]:[0],zone:i}
 d.goldRemaining=goldInterval(s,d);d.goldAt=start+d.goldRemaining;return d
 })
 s.nextUid=11;s.selectedUid=2;s.zones={current:0,furniture:{}}
 s.roomPositions.dust={2:{x:28,y:35},10:{x:68,y:42}}
 s.life.pairs=['2:10']
 if(a>=2&&b>=2)s.life.afterwords=[{uid:2,kind:"favorite",at:start,read:false},{uid:10,kind:"favorite",at:start+1,read:true}]
 s.life.requests[10]=localDay(at)
 if(b>=3)s.starGifts={version:1,preferences:{},individuals:{10:{id,day:localDay(at),firstAt:start,favoriteAt:null}}}
 syncCollection(s)
 return restore(JSON.stringify(s),start)
}
export function merge(s,k){
 const next=structuredClone(s)
 const result=mergeDust(next,k,12-k,at)
 if(!result.ok)return null
 return {s:restore(JSON.stringify(next),at),gold:result.gold,sparks:result.totalSparkles,chapter:result.chapter+1}
}
export const story=STORIES.soot[3]
export {mergeDust,level,mergeCandidates,mergeResultLevel,firstSolaPair,goldProduction,restore,giftStatus,at,DUSTS,collectGold}
