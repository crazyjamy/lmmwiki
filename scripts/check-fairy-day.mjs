// Simulate the director only. This does not measure hardware or advance a save.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const load=file=>import(pathToFileURL(resolve(process.argv[2],'web',file)));
const {fairyDirector}=await load('fairy-moods.mjs');
const {gestureActions}=await load('fairy-motion.mjs');
const ids=['fairy','keeper','nari'],visible=new Set(ids);
for(const scenario of ['noBadge','allBadges','inputEvery5s']){
 let t=0,nextInput=5000,turns=0,greetings=0,routines=0,overlap=0,active=0,previous=false;
 const ready=new Set(scenario==='noBadge'?[]:ids);
 const director=fairyDirector(0,()=>Math.floor(t/3600000));
 const counts=Object.fromEntries(ids.map(id=>[id,Object.fromEntries(gestureActions.map(k=>[k,0]))]));
 for(;t<86400000;t+=300){
  if(scenario==='inputEvery5s'&&nextInput<=t){director.touch(nextInput);nextInput+=5000}
  director.frame(t,visible,ready);
  const moving=ids.filter(id=>director.started(id)!==undefined);
  if(moving.length){
   active+=300;
   if(!previous)turns++;
   if(moving.length>1&&!moving.some(id=>director.event(id)==='reply'))overlap++;
   for(const id of moving){
    if(director.started(id)!==t)continue;
    const action=director.gesture(id),event=director.event(id);
    if(action)counts[id][action]++;
    if(event==='wave')greetings++;
    if(event==='stretch'||event==='yawn')routines++;
   }
  }
  previous=moving.length>0;
 }
 assert.equal(overlap,0);
 if(scenario==='inputEvery5s')assert.equal(turns,0);
 else for(const id of ids)assert(Object.values(counts[id]).every(v=>v>0));
 if(ready.size)assert.equal(greetings,0);
 console.log(JSON.stringify({scenario,turns,greetings,routines,overlap,activePct:+(active/864000).toFixed(1),counts}));
}
