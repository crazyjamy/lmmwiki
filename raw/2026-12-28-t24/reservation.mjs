// Execute in a separate process beside web/ from dustgame 111686e.
import assert from 'node:assert/strict';
import {createState,mix,finishMix} from './web/dust-engine.mjs';
import {ROOMS,homeCount,storedCount} from './web/rooms.mjs?v=public-growth35-20261215';
import {inviteStar} from './web/star-lifecycle.mjs';
const now=Date.UTC(2026,11,28);
Object.assign(ROOMS[99],{capacity:50,storage:100});
for(const [home,stored,canInvite] of [[49,100,false],[49,99,true],[50,99,false],[48,100,true]]){
 const s=createState(now);s.roomLevel=100;
 for(let i=1;i<home+stored;i++)s.dusts.push({...s.dusts[0],uid:i+1,stored:i>=home});
 s.nextUid=home+stored+1;
 s.departedStars[999]={star:{...s.dusts[0],uid:999,xp:10,readStories:[0,1,2,3,4]}};
 s.finalObservations.crumb={};
 assert.ok(mix(s,{},now,()=>0).ok);
 const r=inviteStar(s,999,now+100);
 assert.equal(r.ok,canInvite);
 if(!r.ok)assert.equal(r.reason,'space');
 assert.equal(!!s.departedStars[999],!canInvite);
 const born=finishMix(s,now+1500);
 assert.ok(born);
 assert.equal(finishMix(s,now+2000),null);
 assert.equal(homeCount(s),50);assert.equal(storedCount(s),100);
 assert.equal(new Set(s.dusts.map(d=>d.uid)).size,150);
 console.log(home,stored,canInvite,homeCount(s),storedCount(s));
}
