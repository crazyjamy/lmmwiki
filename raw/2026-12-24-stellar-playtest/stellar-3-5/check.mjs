// Run from workspace root. Use only temporary in-memory public 78 states.
import assert from 'node:assert/strict'
import {createState,readStory,restore} from '../dustgame/web/dust-engine.mjs'
import {DUSTS,STORIES} from '../dustgame/web/dust-data.mjs'
import {CHARACTERS} from '../dustgame/web/dust-character.mjs'
import {QUESTS,startAdventure,claimAdventure} from '../dustgame/web/adventures.mjs'
import {AFTERMATH,afterwordScene,readAfterword} from '../dustgame/web/story-aftermath.mjs'
import {giftMotion} from '../dustgame/web/gift-motion.mjs'
import {preferredMaterial,giveStarGift,giftStatus,reserveWarning} from '../dustgame/web/star-gifts.mjs'
import {giftVoices} from '../dustgame/web/star-gift-voices.mjs'
import {journal,destinations} from '../dustgame/web/star-trips.mjs'
import {dustArt} from '../dustgame/web/gift-motion-art.mjs'
const now=1798102800000
function make(id){
 const s=createState(now);s.roomLevel=70
 Object.assign(s.dusts[0],{id,xp:4});journal(s).stock=[4,4,4]
 return s
}
function trip(id,q,read){
 const s=make(id)
 if(read)assert(readStory(s,1,0).ok)
 const send=t=>{const x=startAdventure(s,1,q.id,t);assert(x.ok);return x.quest.end}
 const end=send(now)
 assert(!giveStarGift(s,1,0,now).ok)
 assert(!claimAdventure(s,1,end-1).ok)
 const result=claimAdventure(s,1,end)
 assert(result.ok&&result.isNew)
 assert(!claimAdventure(s,1,end).ok)
 const match=read&&q.id===AFTERMATH[id].route
 assert.equal(!!result.afterword,match)
 assert.equal(readAfterword(s,1,'route').ok,match)
 const again=claimAdventure(s,1,send(end+1))
 assert(again.ok&&!again.isNew&&!again.afterword)
 assert.equal(s.life.postcards.length,1)
 return {title:result.postcard.title,text:result.postcard.text}
}
let all=[],counts=[0,0,0],routes=[0,0,0]
for(const {id,name} of DUSTS){
 const pref=preferredMaterial(id),route=QUESTS.findIndex(q=>q.id===AFTERMATH[id].route)
 counts[pref]++;routes[route]++
 const cards=QUESTS.map(q=>{trip(id,q,false);return trip(id,q,true)})
 for(const i of [0,1,2]){
  const s=make(id),d=s.dusts[0];d.xp=3
  assert(!giftStatus(s,1,now).eligible);d.xp=4;d.stored=true
  assert(!giveStarGift(s,1,i,now).ok);d.stored=false
  assert(!reserveWarning(s,i,1))
  const given=giveStarGift(s,1,i,now)
  assert(given.ok&&given.first);assert.equal(given.preferred,i===pref)
  assert(reserveWarning(s,i,1));assert(!giveStarGift(s,1,i,now).ok)
  assert.equal(s.starTrips.stock[i],3)
  assert.equal(!!s.starGifts.individuals[1].favoriteAt,i===pref)
  assert(giveStarGift(s,1,i,now+86400000).ok)
  assert(giftVoices[id][+given.preferred])
 }
 if(all.length<3)all.push({name,id,pref,route,cards,story:STORIES[id][0],after:afterwordScene({id},{kind:'route'}).body,voice:giftVoices[id],cue:CHARACTERS[id].cue,art:dustArt(id,1).replaceAll('dust-','profile35-'),motion:[giftMotion(id,false),giftMotion(id,true)]})
}
const s=make('crumb')
s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3
assert(giveStarGift(s,1,0,now).ok)
assert(giftStatus(s,2,now).known&&!giftStatus(s,2,now).done)
assert(giveStarGift(s,2,1,now).ok)
const saved=restore(JSON.stringify(s),now)
assert(saved.starGifts.individuals[1].favoriteAt&&!saved.starGifts.individuals[2].favoriteAt)
assert.equal(saved.starTrips.stock[0],3)
assert.equal(new Set(all.flatMap(x=>x.cards.map(c=>c.text))).size,9)
if(process.argv.includes('--data'))console.log(JSON.stringify({all,places:QUESTS.map(q=>q.name),materials:destinations.map(q=>q.material)}))
else console.log({species:DUSTS.length,counts,routes,voices:all.map(x=>x.voice),motions:all.map(x=>x.motion[1].motion)})
