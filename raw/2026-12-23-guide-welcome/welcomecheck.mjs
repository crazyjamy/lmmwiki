import assert from 'node:assert/strict';
import {createState,restore} from './web/dust-engine.mjs';
import {encodeSave,decodeSave} from './web/save-files.mjs';
import {defaultPreferences} from './web/player-settings.mjs';
import {collectGold,collectAllGold} from './web/economy.mjs';
import {depart,collectTrip} from './web/star-trips.mjs';
import {claimFurnitureQuest} from './web/furniture-quests.mjs';
import {fairyDirector} from './web/fairy-moods.mjs';
const t=Date.UTC(2026,11,23,3),ids=new Set(['fairy','keeper','nari']);
const fresh=createState(t-120000);
const progressed=structuredClone(fresh);
Object.assign(progressed,{fairyOwned:true,roomLevel:30,nariObservation:2,adventureCount:6});
progressed.dusts[0].goldAt=t-1000;
const old=structuredClone(progressed);delete old.nariObservation;
const cases={fresh,progressed,legacy:restore(JSON.stringify(old),t),
 restored:decodeSave(encodeSave(progressed,defaultPreferences(),t),t).state};
assert.equal(cases.legacy.nariObservation,0);
for(const [kind,s] of Object.entries(cases)){
 const before=JSON.stringify(s);
 const d=fairyDirector(0);d.signal('welcome',1);
 const visible=new Set(ids);if(!s.fairyOwned)visible.delete('fairy');
 const f=d.frame(2,visible,new Set());
 assert.deepEqual(f,{...(s.fairyOwned?{fairy:'eager'}:{}),keeper:'joy',nari:'shy'});
 assert.ok(Object.values(d.frame(2702,visible,new Set())).every(m=>m==='calm'));
 assert.equal(JSON.stringify(s),before);
 console.log(kind,'welcome',f,'state unchanged');
}
const single=structuredClone(progressed),batch=structuredClone(progressed);
assert.ok(collectGold(single,1,t).ok&&collectAllGold(batch,t).ok);
assert.deepEqual(single.moaGold,batch.moaGold);
console.log('same ledger for individual and batch',JSON.stringify(single.moaGold));
for(const [id,action] of [
 ['fairy',s=>collectAllGold(s,t).ok],
 ['keeper',s=>{s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;assert.ok(depart(s,s.dusts[1],1,'moon',()=>.9,t,0));return !!collectTrip(s,t+3600000,()=>.9)}],
 ['nari',s=>claimFurnitureQuest(s,'lamp',t).ok]
]){
 const result=[];
 for(const sample of [progressed,cases.legacy,cases.restored]){
  const s=structuredClone(sample);
  const success=action(s);assert.ok(success);
  const saved=JSON.stringify(s);
  const event={fairy:'gold',keeper:'return',nari:'mission'}[id];
  const d=fairyDirector(0);d.signal(event,1);d.frame(2,ids,new Set());
  assert.equal(d.event(id),event);assert.equal(JSON.stringify(s),saved);
  result.push([s.gold,s.sparkles,s.adventureCount,s.ownedFurniture.includes('lamp')]);
 }
 assert.deepEqual(result[0],result[2]);assert.deepEqual(result[0],result[1]);
 console.log(id,'progressed / legacy / restored',JSON.stringify(result));
}
