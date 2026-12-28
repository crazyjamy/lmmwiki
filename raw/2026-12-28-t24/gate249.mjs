// Run in an isolated archive alongside web/. Changes only the in-memory room table.
import assert from 'node:assert/strict';
import {ROOMS,startClock} from './web/economy.mjs';
import {DUSTS} from './web/dust-data.mjs';
import {createState,mix,finishMix,mergeCandidates,restore} from './web/dust-engine.mjs';
import * as engine from './web/dust-engine.mjs';
const now=Date.UTC(2026,11,28,12),partial=!!engine.mixPool;
const room=ROOMS[99],old={...room};
let cases=0;
try{
 Object.assign(room,{capacity:50,storage:100});
 function fixture(n,m){
  const s=createState(now);
  s.roomLevel=100;s.selectedUid=1;s.nextUid=n+m+1;
  s.dusts=Array.from({length:n+m},(_,i)=>{
   const d={id:DUSTS[i%50].id,uid:i+1,stored:i>=n,xp:0,nickname:'',readStories:[]};
   startClock(s,d,now);return d
  });
  for(const group of Object.values(s.materials))for(const k of Object.keys(group))group[k]=10;
  return s
 }
 const full=fixture(50,100);
 assert.equal(mergeCandidates(full,1).length,0);
 for(const input of [{},{essence:'spark'},{rarity:'legend'},{rarity:'legend',essence:'spark'},DUSTS[49]]){
  const before=JSON.stringify(full);
  assert.equal(mix(full,input,now).ok,false);assert.equal(JSON.stringify(full),before);cases++
 }
 for(const [n,m] of [[49,100],[50,99]])for(const [input,amount] of [[{},0],[{essence:'spark'},3],[{rarity:'legend'},0],[{rarity:'legend',essence:'spark'},8],[DUSTS[49],5]]){
  const s=fixture(n,m),before=JSON.stringify(s),r=mix(s,input,now,()=>0);cases++;
  if(input.rarity==='legend'&&!input.essence||!partial&&amount!==0&&amount!==5){
   assert(!r.ok);assert.equal(JSON.stringify(s),before);if(partial)assert.equal(r.reason,'essence');continue
  }
  assert(r.ok);assert.equal(s.materials.essence.spark,10-amount);
  const t=restore(JSON.stringify(s),now+500);
  assert.deepEqual(t.pending,s.pending);
  assert.equal(finishMix(t,now+1399),null);
  const x=finishMix(t,now+1400);assert.equal(x.dust.stored,n===50);
  assert.equal(finishMix(t,now+1500),null);
  const copy=restore(JSON.stringify(t),now+1600);
  assert.equal(copy.dusts.length,150);assert.equal(copy.dusts.filter(d=>d.stored).length,100);
  assert.equal(copy.materials.essence.spark,10-amount)
 }
 console.log({partial,cases,storedPairs:2,eligible:0})
}finally{Object.assign(room,old)}
