import assert from 'node:assert/strict';
import {convertSky} from './public/one-sky.mjs';
import {createState,restore,mix,finishMix,mergeDust,pet,readStory,getDust,level,inRoom} from './public/dust-engine.mjs';
import {upgradeRoom,upgradeFurniture,collectGold} from './public/economy.mjs';
import {claimFurnitureQuest} from './public/furniture-quests.mjs';
import {memoryProgress,readRoomMemory} from './public/room-memory.mjs';
import {depart,collectTrip} from './public/star-trips.mjs';
const base=Date.now();let s=convertSky(createState(base)),t=base,taps=0;
assert(readRoomMemory(s,0).ok);
assert(mix(s,{},t,()=>0).ok);t+=1400;const a=finishMix(s,t).dust;assert(mergeDust(s,1,a.uid,t).ok);assert(readStory(s,1,0).ok);assert(claimFurnitureQuest(s,'rug',t).ok);assert(readRoomMemory(s,1).ok);
assert(!upgradeFurniture(s,'rug',t).ok);
assert(depart(s,s.dusts[0],level(s.dusts[0].xp),getDust('crumb').essence,()=>.1,t));t=s.starTrips.trip.end;assert(collectTrip(s,t,()=>.1));assert.equal(memoryProgress(s).pieces,2);assert(!readRoomMemory(s,3).ok);
const noActions=restore(JSON.stringify(s),t);collectGold(noActions,1,base+600000);console.log('WITHOUT REPEATED PET',noActions.gold,noActions.sparkles,memoryProgress(noActions));
// Fully engine event-time model; equivalent of rapid repeated pet calls and no injected resources.
for(const [target,cost] of [[2,80],[3,220]]){
 while(s.sparkles<cost){t+=1100;assert(pet(s,t,1).ok);taps++; }
 assert(upgradeRoom(s,'sparkles',target,t).ok);console.log('UPGRADE',target,'model seconds',(t-base)/1000,'cumulative pet calls',taps);
}
collectGold(s,1,t);console.log('GOLD BEFORE FURNITURE',s.gold);
while(s.gold<100){t+=20000;collectGold(s,1,t);}
assert(upgradeFurniture(s,'rug',t).ok);assert.equal(memoryProgress(s).pieces,3);assert(readRoomMemory(s,2).ok);assert(readRoomMemory(s,3).ok);const r=readRoomMemory(s,4);assert(r.ok&&r.reward);assert(!readRoomMemory(s,4).reward);s=restore(JSON.stringify(s),t);assert(s.roomMemory.claimed&&s.roomMemory.placed);assert(!readRoomMemory(s,4).reward);console.log('SHELTER RESTORED',JSON.stringify({modelSeconds:(t-base)/1000,petCalls:taps,gold:s.gold,sparkles:s.sparkles,complete:memoryProgress(s).complete,claimed:s.roomMemory.claimed,placed:s.roomMemory.placed,read:s.roomMemory.read}));
