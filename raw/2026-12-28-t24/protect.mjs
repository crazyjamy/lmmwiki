// Isolated design check. Run next to web/ from dustgame ee1ad49. Never reads player files.
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from './web/dev-scenes.mjs';
import {createState,restore,mix,finishMix,storeDust} from './web/dust-engine.mjs';
import {ROOMS,storageCapacity,roomCapacity,homeCount,storedCount} from './web/rooms.mjs';
import {starZone,currentZone,placedProps,propZone,zoneCount} from './web/galaxy-zones.mjs';
import {wardrobe} from './web/galaxy-looks.mjs';
import {startAdventure,isAway} from './web/adventures.mjs';
import {goldProduction} from './web/economy.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from './web/star-lifecycle.mjs';
import {readableRecords} from './web/star-records.mjs';
import {encodeSave,decodeSave,commitImport} from './web/save-files.mjs';
import {defaultPreferences} from './web/player-settings.mjs';
const now=Date.UTC(2026,11,28),prefs=defaultPreferences(),frozen=s=>JSON.stringify(s);
const exportState=s=>encodeSave(s,prefs,now);
const load=raw=>decodeSave(raw,now).state;
function fixture(n,m,level=100){
 const s=sceneState(normalizeScene({mode:'zones',star:'lemon'}),now);
 s.roomLevel=level;
 for(let i=s.dusts.length;i<n+m;i++)s.dusts.push({...structuredClone(s.dusts[0]),uid:i+1,stored:i>=n});
 s.nextUid=s.dusts.length+1;
 for(const d of s.dusts){d.zone=(d.uid-1)%zoneCount(level);d.nickname='별'+d.uid}
 s.zones={current:1,names:{0:'시작',1:'저녁'},furniture:{rug:1,plant:2}};
 s.galaxyLooks={owned:['tide','lilac'],wear:{sky:'lilac'},byZone:{1:{sky:'tide'}}};
 s.roomPositions.dust[1]={x:48,y:52};s.roomPositions.dust[2]={x:48,y:52};
 s.roomPositions.furniture.rug={x:22,y:48};s.selectedUid=2;
 s.dusts[1].goldBanked=3;
 assert.ok(startAdventure(s,3,'bookshelf',now).ok);
 return load(exportState(s));
}
// Preserve all gameplay data, including source positions. Projection is disposable.
function project(s){
 const src=currentZone(s),d=s.dusts.filter(x=>!x.stored);
 const order=d.slice().sort((a,b)=>(b.uid===s.selectedUid)-(a.uid===s.selectedUid)||
  Number(isAway(s,a.uid))-Number(isAway(s,b.uid))||(starZone(b)===src)-(starZone(a)===src)||a.uid-b.uid);
 const visible=order.filter(x=>!isAway(s,x.uid)).slice(0,50);
 const slot=new Map(visible.map((x,i)=>[x.uid,i]));
 return {capacity:roomCapacity(s),storage:storageCapacity(s),theme:wardrobe(s).wear,
  stars:d.map(x=>({uid:x.uid,from:starZone(x),slot:slot.get(x.uid)??null,away:!!isAway(s,x.uid)})),
  stored:s.dusts.filter(x=>x.stored).map(x=>x.uid),
  decor:placedProps(s).map(id=>({id,from:propZone(s,id)}))};
}
const bank=s=>s.dusts.map(d=>goldProduction(s,d,now+60000).amount);
for(const [n,m,l] of [[20,40,20],[50,100,25],[62,115,31],[200,1190,100]]){
 const s=fixture(n,m,l),raw=exportState(s),before=frozen(s);
 const a=project(s);assert.equal(frozen(s),before);
 const t=load(raw);assert.deepEqual(project(t),a);assert.deepEqual(project(load(exportState(t))),a);
 assert.deepEqual(t.dusts,s.dusts);assert.deepEqual(bank(t),bank(s));
 for(const k of ['roomPositions','zones','galaxyLooks','gold','sparkles','adventures','selectedUid','decorations','life'])assert.deepEqual(t[k],s[k],k);
 assert.equal(a.stars.length,n);assert.equal(a.stored.length,m);assert.equal(a.stars.filter(x=>x.away).length,1);
 assert.equal(a.stars.find(x=>x.uid===2).slot,0);assert.equal(a.theme.sky,'tide');
 assert.equal(new Set(a.stars.filter(x=>x.slot!==null).map(x=>x.slot)).size,Math.min(n-1,50));
 assert.equal(a.decor.length,3);assert.equal(a.decor.find(x=>x.id==='rug').from,1);
 console.log('preserved',n,m,l,raw.length);
}
for(const stored of [false,true]){
 const s=createState(now),d=s.dusts[0];Object.assign(d,{xp:10,readStories:[0,1,2,3,4],nickname:'노을'});
 if(stored)assert.ok(storeDust(s,1,now).ok);
 assert.ok(completeObservation(s,1,readableRecords(s,d),now));
 const entries=readableRecords(s,d);
 assert.ok(completeCompanionFarewell(s,1,entries,now));
 assert.equal(completeCompanionFarewell(s,1,entries,now),null);
 const copy=load(exportState(s)),gold=copy.gold;
 assert.equal(homeCount(copy)+storedCount(copy),0);
 assert.equal(copy.departedStars[1].star.nickname,'노을');
 assert.ok(inviteStar(copy,1,now+60000).ok);assert.equal(inviteStar(copy,1,now+60000).ok,false);
 const returned=load(exportState(copy));
 assert.equal(returned.dusts.length,1);assert.equal(returned.dusts[0].uid,1);
 assert.equal(returned.dusts[0].nickname,'노을');assert.equal(returned.gold,gold);
 assert.deepEqual(returned.dusts[0].readStories,[0,1,2,3,4]);
 assert.equal(returned.dusts[0].stored,false);
 console.log('farewell / invite',stored?'storage':'sky');
}
const s=fixture(50,100,25);assert.ok(mix(s,{},now,()=>0).ok);
const t=load(exportState(s));assert.deepEqual(t.pending,s.pending);
assert.ok(finishMix(t,now+2000).dust.stored);assert.equal(finishMix(t,now+2000),null);
assert.equal(storedCount(t),101);
const prior=exportState(s);
assert.throws(()=>load(prior.slice(0,-7)));
for(const fail of [1,2,3]){
 let i=0;const data=new Map([['game',prior]]),store={getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),setItem(k,v){if(++i===fail)throw Error('quota');data.set(k,v)}};
 assert.throws(()=>commitImport(store,'game',t,prefs,prior),/quota/);assert.deepEqual([...data],[['game',prior]]);
}
console.log('pending, damaged input, rollback x3 OK');
// Proposed limit only in this isolated process. A stored departure frees no active seat.
{
 const s=fixture(50,100,25);
 const d=s.dusts.find(d=>d.stored);
 Object.assign(d,{xp:10,readStories:[0,1,2,3,4],nickname:'노을'});
 const room=(await import('./web/rooms.mjs?v=public-growth35-20261215')).ROOMS[24];
 const prior=room.storage;
 try{
  room.storage=100;
  assert.ok(completeObservation(s,d.uid,readableRecords(s,d),now));
  assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),now));
  const t=load(exportState(s));
  assert.deepEqual([homeCount(t),storedCount(t)],[50,99]);
  assert.equal(inviteStar(t,d.uid,now).reason,'space');
  assert.ok(t.departedStars[d.uid]);
  assert.ok(storeDust(t,2,now).ok);
  assert.ok(inviteStar(t,d.uid,now).ok);
  assert.deepEqual([homeCount(t),storedCount(t)],[50,100]);
  assert.equal(t.dusts.find(x=>x.uid===d.uid).nickname,'노을');
  console.log('full storage departure, explicit room change and invite OK');
 }finally{room.storage=prior}
}
