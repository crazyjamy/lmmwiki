// Run next to web/ from public 104 (111686e), in a separate Node process.
// All saves and room overrides exist only in process memory.
import assert from 'node:assert/strict';
import {createState,checkMix,mix,finishMix,mergeCandidates,mergeDust,swapStoredDust,storeDust} from './web/dust-engine.mjs';
import {ROOMS,homeCount,storedCount,storageCapacity} from './web/rooms.mjs?v=public-growth35-20261215';
import {DUSTS} from './web/dust-data.mjs';
import {inviteStar} from './web/star-lifecycle.mjs';
const now=Date.UTC(2026,11,28);
for(const r of ROOMS){
 r.capacity=Math.min(50,r.level*2);
 r.storage=20+10*[5,10,15,25,35,50,75,100].filter(x=>x<=r.level).length;
}
function birth(s,index){
 assert.ok(mix(s,{},now,()=> (index+.5)/50).ok);
 return finishMix(s,now+1400);
}
for(const level of [1,10,25,100]){
 const s=createState(now);s.roomLevel=level;
 const {capacity,storage}=ROOMS[level-1],max=capacity+storage;
 assert.equal(storageCapacity(s),storage);
 for(let i=1;i<max;i++)birth(s,i%50);
 assert.deepEqual([homeCount(s),storedCount(s),checkMix(s).ok],[capacity,storage,false]);
 assert.ok(!s.dusts.some(d=>mergeCandidates(s,d.uid).length));
 const invited=structuredClone(s);
 invited.departedStars[999]={star:{...s.dusts[0],uid:999,xp:10,readStories:[0,1,2,3,4]}};
 invited.finalObservations.crumb={};
 assert.equal(inviteStar(invited,999,now).reason,'space');
 const swapped=structuredClone(s);
 assert.ok(swapStoredDust(swapped,capacity+1,2,now+2000).ok);
 assert.equal(checkMix(swapped).ok,false);
 const pairs=structuredClone(s);
 if(max>50){
  assert.ok(swapStoredDust(pairs,51,2,now+2000).ok);
  assert.ok(mergeDust(pairs,1,51,now+2500).ok);
  assert.ok(checkMix(pairs).ok);
  assert.equal(birth(pairs,1).dust.stored,false);
 }
 const early=createState(now);early.roomLevel=level;
 for(let i=0;i<5;i++){
  const d=birth(early,0).dust;
  assert.ok(mergeDust(early,1,d.uid,now+1600).ok);
 }
 assert.equal(early.dusts[0].xp,10);
 assert.equal(early.dusts.length,1);
 if(level===100){
  for(const d of s.dusts)d.xp=10;
  assert.ok(s.dusts.every(d=>!mergeCandidates(s,d.uid).length));
  assert.equal(checkMix(s).ok,false);
  console.log('No more expansion:',checkMix(s).message);
 }
 console.log({level,capacity,storage,max,extraBirthsFromStarter:max-1,activeMergePairs:0,swapThenMerge:max>50});
}
for(const n of [90,99,100]){
 const s=createState(now);s.roomLevel=100;
 for(let i=1;i<50+n;i++)birth(s,i%50);
 assert.equal(checkMix(s).ok,n<100);
 assert.equal(storeDust(s,1,now+2000).ok,n<100);
 if(n<100)assert.equal(homeCount(s),49);
 console.log('Storage',n,'free',100-n);
}
