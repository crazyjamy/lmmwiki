// node scripts/content-54.mjs ../dustgame > /tmp/content.csv
import {run} from './economy-53.mjs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const load=name=>import(pathToFileURL(resolve(process.argv[2],'web',name+'.mjs')));
const {unlockedStories}=await load('dust-engine');
const {ROOM_CHAPTERS}=await load('rooms');
const {validSky}=await load('personal-sky');
const {roadmap}=await load('galaxy-looks');
const {unlockGalaxy}=await load('furniture-quests');
const {upgradeGalaxy}=await load('furniture');
const {furnitureLimit}=await load('furniture-space');
const {FURNITURE,FAIRY_PRICE}=await load('economy');
const steps=roadmap({chapters:ROOM_CHAPTERS,furniture:FURNITURE,gates:unlockGalaxy,upgrades:upgradeGalaxy,limit:furnitureLimit,t:k=>k,translate:k=>k});
console.error(JSON.stringify(steps));
const groups={extra12:{limit:12,extra:true},extra24:{limit:24,extra:true},full:{},half:{fraction:.5},fixed50:{limit:50},fixed24:{limit:24},fixed12:{limit:12},care:{care:5,merge:false},noMerge:{merge:false}};
console.log('price,group,seed,moaTurn,manual,inputs30,level30,kinds30,episodes30,episodes90,firstEpisode,skyTurn,maxGap,fromLevel,lv10,lv20,lv30,lv40,lv50,lv60,lv70,lv80,lv90,lv100,endLevel');
for(const [name,options] of Object.entries(groups))for(let seed=1;seed<=10;seed++){
 const episodes=new Set();
 let first,sky,lv30,kinds30,e30,e90,end;
 const r=run(name,seed,{fairy:true,merge:true,...options},(s,t)=>{
  end=s.roomLevel;
  for(const d of s.dusts)for(let i=0;i<unlockedStories(d);i++)episodes.add(d.id+'-'+i);
  if(episodes.size&&!first)first=t;
  if(t===90){lv30=end;kinds30=s.collectionBook.discovered.length;e30=episodes.size;}
  if(t===270)e90=episodes.size;
  if(!sky&&validSky(s,{shape:0,name:'',ids:s.collectionBook.discovered.slice(0,5)}))sky=t;
 });
 const chapters=ROOM_CHAPTERS.filter(c=>r.levels[c.level]);
 const gaps=chapters.slice(1).map((c,i)=>[r.levels[c.level]-r.levels[chapters[i].level],chapters[i].level]);
 const [gap,from]=gaps.sort((a,b)=>b[0]-a[0])[0];
 assert.equal(sky,r.levels[90]);
 console.log([FAIRY_PRICE,name,seed,r.fairy,r.beforeFairy,r.snap[90].clicks,lv30,kinds30,e30,e90??episodes.size,first,sky,gap,from,...ROOM_CHAPTERS.map(c=>r.levels[c.level]),end].join(','));
}
