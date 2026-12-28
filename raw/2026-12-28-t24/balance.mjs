// Isolated simulation. Run "node balance.mjs" beside web/ from dustgame ee1ad49.
// Only price tables in this process are changed. No game or player files are written.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {DUSTS} from './web/dust-data.mjs';
import {createState,pet} from './web/dust-engine.mjs';
import {ROOMS} from './web/rooms.mjs?v=public-growth35-20261215';
import {furnitureLimit} from './web/furniture-space.mjs';
import {startClock,collectGold,collectAllGold,upgradeRoom} from './web/economy.mjs';
import {dropDailySparkles,collectDailySparkle} from './web/daily-sparkles.mjs';
const start=Date.UTC(2026,11,28,12),day=86400000;
const anchors=[[10,9720],[25,20800],[50,24000],[75,26600],[100,29000]];
function proposal(l){
 if(l<=10)return ROOMS[l-1].goldCost;
 const i=anchors.findIndex(([n])=>n>=l),[a,b]=anchors[i-1],[x,y]=anchors[i];
 return 10*Math.round((b+(y-b)*(l-a)/(x-a))/10);
}
function alt(l){
 if(l<=3)return ROOMS[l-1].cost;
 return l<=6?220+40*(l-3):l<=10?340+20*(l-6):420+10*(l-10);
}
const prices=ROOMS.map(({level:l,goldCost:g,cost})=>[l,g??0,l<=26?g??0:32200+100*(l-26),proposal(l)??0,cost,alt(l)]);
const csv=(name,rows)=>writeFileSync(name,'\ufeff'+rows.map(r=>r.join(',')).join('\n')+'\n');
for(let i=1;i<100;i++)for(const k of [1,2,3,4,5])assert.ok(prices[i][k]>prices[i-1][k]);
csv('price.csv',[['목표 레벨','공개 골드','이전안 골드','검토 골드','공개 반짝이','실험 반짝이'],...prices]);
function setup(l,n,kind){
 assert.ok(n<=l*2);
 const s=createState(start-day);
 s.gold=s.sparkles=0;s.roomLevel=l;s.fairyOwned=kind!=='manual';
 if(kind==='decor'){
  s.decorations=['cushion','lamp','hourglass','musicbox','plant',...(l>=35?['candle']:[]),...(l>=40?['starlamp']:[])];
  assert.ok(s.decorations.length<=furnitureLimit(l));
  s.ownedFurniture=s.decorations.slice();s.furnitureLevels=Object.fromEntries(s.decorations.map(k=>[k,5]));
  s.receiver={at:start-day,elapsed:0,credit:0,ready:0};
 }
 s.dusts=Array.from({length:n},(_,i)=>{
  const d={id:kind==='sola'?'crumb':DUSTS[i*17%50].id,uid:i+1,xp:kind==='sola'?0:4,stored:false,readStories:[]};
  startClock(s,d,start-day);return d;
 });
 s.nextUid=n+1;
 return s;
}
function visit(s,sec,t){
 const short=sec===30,before=s.gold,prior=s.sparkles;
 const ids=s.dusts.slice(0,short?3:15).map(d=>d.uid);
 const gather=now=>{
  if(s.fairyOwned)return collectAllGold(s,now).amount;
  let g=0;for(const uid of ids)g+=collectGold(s,uid,now).amount||0;
  return g;
 };
 const bank=gather(t);
 dropDailySparkles(s,t);
 for(const uid of ids)collectDailySparkle(s,uid,t+1000);
 for(let j=0;j<(short?1:5);j++)assert.ok(pet(s,t+3000+j*4000,ids[j]).ok);
 const extra=gather(t+sec*1000);
 assert.equal(s.gold-before,bank+extra);
 return [bank,extra,s.sparkles-prior];
}
const kinds=['basic','manual','sola','decor'],labels=['모아·Lv.3 혼합','직접·Lv.3 혼합','모아·Lv.1 솔라','모아·Lv.3 혼합·설치물'];
const data=[],rows=[['목표 레벨','직전 배치','모형','접속 초','접속 시 골드','접속 중 골드','방문 골드','방문 반짝이','공개 골드 결제 방문 수','이전안 방문 수','검토안 방문 수','공개 반짝이 방문 수','실험 반짝이 방문 수']];
for(const target of [11,20,25,26,32,50,51,75,76,99,100]){
 for(const n of [20,35,50,62,100,150,198].filter(n=>n<=2*(target-1))){
  for(const [k,kind] of kinds.entries()){
   if(kind==='decor'&&target<26)continue;
   for(const sec of [30,300]){
    const s=setup(target-1,n,kind),[bank,extra,spark]=visit(s,sec,start),g=bank+extra;
    const visits=prices[target-1].slice(1).map((p,i)=>Math.ceil(p/(i<3?g:spark)));
    rows.push([target,n,labels[k],sec,bank,extra,g,spark,...visits]);
    data.push([target,n,k,sec,bank,extra,spark,...visits]);
   }
  }
 }
}
csv('visits.csv',rows);

// Day-end upgrade as often as affordable, unspent balance carries over.
const months=[['시작 레벨','배치','모형','접속 초','골드안','7일 레벨','30일 레벨','잔여 골드','누적 반짝이','100 도달일']];
for(const [first,count] of [[10,20],[25,20],[25,35],[25,50],[31,62],[50,100],[75,150],[99,198]]){
 for(const [k,kind] of kinds.entries()){
  if(first<25&&kind==='decor')continue;
  for(const sec of [30,300])for(const i of [1,2,3]){
   ROOMS.forEach((r,j)=>r.goldCost=prices[j][i]);
   const s=setup(first,count,kind);let week,finish='';
   for(let d=1;d<=30;d++){
    const t=start+(d-1)*day;
    visit(s,sec,t);
    while(s.roomLevel<100&&s.gold>=ROOMS[s.roomLevel].goldCost){
     const before=s.roomLevel;
     assert.ok(upgradeRoom(s,'gold',before+1,t+1000*sec).ok);assert.equal(s.roomLevel,before+1);
    }
    if(s.roomLevel===100&&!finish)finish=d;
    if(d===7)week=s.roomLevel;
   }
   months.push([first,count,labels[k],sec,['','공개','이전','검토'][i],week,s.roomLevel,s.gold,s.sparkles,finish]);
  }
 }
}
csv('month.csv',months);
writeFileSync('samples.json',JSON.stringify({prices,data,labels,months:months.slice(1)}));
// Test exact price and insufficient funds on both independent payment paths.
for(let l=2;l<=100;l++){
 const r=ROOMS[l-1];r.cost=prices[l-1][5];r.goldCost=prices[l-1][3];
 for(const cur of ['gold','sparkles']){
  const s=createState(start);s.roomLevel=l-1;
  const price=cur==='gold'?r.goldCost:r.cost,other=cur==='gold'?'sparkles':'gold';
  s[cur]=price-1;s[other]=777;
  assert.ok(!upgradeRoom(s,cur,l,start).ok);
  assert.equal(s[cur],price-1);assert.equal(s[other],777);
  s[cur]=price;
  assert.ok(upgradeRoom(s,cur,l,start).ok);
  assert.equal(s[cur],0);assert.equal(s[other],777);
  assert.ok(!upgradeRoom(s,cur,l,start).ok);
 }
}
console.log('rows',rows.length-1,months.length-1);
