// node audit.mjs /path/to/dustgame  (6c4f104). In-memory observations only.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const load=name=>import(pathToFileURL(resolve(process.argv[2],'web',name+'.mjs')));
const {createState,restore,mix,finishMix,mergeDust,readStory}=await load('dust-engine');
const {firstSteps,nextGoal}=await load('progression');
const {ROOMS,ROOM_CHAPTERS,routeUnlockLevel,readRoomChapter,claimRoomChapter}=await load('rooms');
const {furnitureQuest,claimFurnitureQuest,unlockGalaxy}=await load('furniture-quests');
const {makeFixture}=await load('qa-nari-fixture');
const {FURNITURE}=await load('economy'),{DUSTS,STORIES}=await load('dust-data');
const {THEMES,setCollectionTarget}=await load('collection-book');
const {roadmap}=await load('galaxy-looks'),{upgradeGalaxy}=await load('furniture'),{furnitureLimit}=await load('furniture-space'),{QUESTS}=await load('adventures');
const {editions}=await load('monthly-sky'),{destinations}=await load('star-trips');
const {memoryProgress}=await load('room-memory');
const now=Date.parse('2026-12-23T12:00:00+09:00'),fresh=()=>createState(now),events=[];
function record(name,s,expected){
 const g=nextGoal(s,now+2000);
 events.push([name,g.action,g.title,firstSteps(s).map(t=>+t.done).join(''),furnitureQuest(s,'rug').ready]);
 if(expected)assert.equal(g.action,expected,name);
}
let s=fresh();record('새 기록',s,'birth');
assert(mix(s,{},now,()=>0).ok);record('관측 대기',s,'birth');
finishMix(s,now+1500);record('솔라 두 마리',s,'merge');
assert(mergeDust(s,1,2,now+1600).ok);record('합치기 직후',s,'story');
assert(readStory(s,1,0).ok);record('첫 이야기 읽음',s,'rug');
let other=structuredClone(s);other.roomLevel=2;assert(claimFurnitureQuest(other,'lamp',now+2000).ok);
record('항법 비콘 먼저 수령',other,'adventure');assert(furnitureQuest(other,'rug').ready);
assert(claimFurnitureQuest(s,'rug',now+2000).ok);
s=restore(JSON.stringify(s),now+2000);
assert(!claimFurnitureQuest(s,'rug',now+2000).ok);record('고리 수령 후 복원',s,'adventure');
s.adventureCount=1;record('첫 귀환 수령',s,'room');
s.roomLevel=2;record('모아 미보유',s,'shop');
s.fairyOwned=true;setCollectionTarget(s,DUSTS[1].id);record('직접 목표 있음',s,'room');
const levels=[];
for(let level=1;level<=100;level++){
 const t=structuredClone(s);t.roomLevel=level;
 for(const c of ROOM_CHAPTERS.filter(c=>c.level<=level)){
  assert(readRoomChapter(t,c.level));assert(claimRoomChapter(t,c.level).ok);assert(!claimRoomChapter(t,c.level).ok);
 }
 const g=nextGoal(t,now+2000);levels.push([level,g.action]);
}
assert.equal(levels.filter(([,action])=>action==='room').length,99);
s.roomLevel=10;record('10레벨 이야기 미열람',s,'room-chapter');readRoomChapter(s,10);record('열람 후 수령 전',s,'room-chapter');
for(const [n,k] of [[1,'stored'],[1,'away'],[49,'empty'],[50,'empty']])record(n+'종 최종 관측 · '+k,makeFixture(n,k,now));
const rows=roadmap({chapters:ROOM_CHAPTERS,furniture:FURNITURE,gates:unlockGalaxy,upgrades:upgradeGalaxy,limit:furnitureLimit,t:x=>x,translate:x=>x,routes:QUESTS,routeGate:routeUnlockLevel});
const milestones=Object.fromEntries(rows);milestones[10].push('먼 하늘 원정');
const equipment=FURNITURE.map(f=>[unlockGalaxy[f.id],f.name,furnitureQuest(s,f.id).condition]).sort((a,b)=>a[0]-b[0]);
const memory=fresh();memory.roomLevel=3;memory.starTrips={levels:[2,0,0]};const tripPieces=memoryProgress(memory).pieces;memory.furnitureLevels.rug=2;const normalPieces=memoryProgress(memory).pieces;
const result={stars:DUSTS.length,episodes:DUSTS.reduce((n,d)=>n+STORIES[d.id].length,0),themes:THEMES.map(t=>[t.name,t.members.length,t.reward]),destinations:destinations.map(d=>[d.name,d.level,d.essence,d.furniture]),routes:QUESTS.map(q=>[q.name,routeUnlockLevel(q.id)]),sky:editions.length,roomCount:ROOMS.length,chapters:ROOM_CHAPTERS.map(c=>[c.level,c.title,c.reward]),equipment,events,levels,milestones,tripPieces,normalPieces};
console.log(JSON.stringify(result,null,2));
