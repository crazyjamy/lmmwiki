// Node 24, Public 47 da06a96. node scripts/economy-103.mjs ../dustgame > scripts/economy-103.csv
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
const root=resolve(process.argv[2],'web')
assert.equal(JSON.parse(readFileSync(resolve(root,'VERSION.json'))).build,'1.13.81-523ee6b3-public.47')
const load=n=>import(pathToFileURL(resolve(root,n+'.mjs')))
const {createState,restore,level,getDust,mix,finishMix,mergeCandidates,mergeDust,pet}=await load('dust-engine')
const {ROOMS,collectGold,collectAllGold,buyFairy,buyMaterial,materialPrice,upgradeFurniture,upgradeRoom}=await load('economy')
const {claimFurnitureQuest}=await load('furniture-quests')
const {canUpgrade,upgradeCost}=await load('furniture')
const {dropDailySparkles,collectDailySparkle}=await load('daily-sparkles')
const {readRoomChapter,claimRoomChapter,claimRoomGuest,roomCapacity}=await load('rooms')
const {depart,journal,collectTrip,workshop,canVisit,destinations}=await load('star-trips')
const {preferredMaterial,giveStarGift}=await load('star-gifts')
const {DUSTS,RARITIES}=await load('dust-data')
const rand=n=>()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
const names='gold sparkle daily pop dream common rare legend leaf spark moon dew ember stardust rock olivine basalt'.split(' ')
const amounts=s=>[s.gold,s.sparkles,...names.slice(2,14).map((id,i)=>s.materials[i<3?'group':i<6?'rarity':'essence'][id]),...journal(s).stock]
const start=Date.UTC(2026,11,17,22),dayMs=86400000
let header
// Hypothetical local ledger only. No production save is read or written.
function run(rate,pace,seed,mode,policy){
 let used=false,elapsed=0
 const {bonus,discount,price}={
  control:{},first10:{discount:10},first20:{discount:20},gold25:{bonus:25},gold50:{bonus:50},
  weekly100:{price:100000},weekly250:{price:250000},bridge:{bonus:25,discount:20},early20:{discount:20},pair:{bonus:25,discount:20},combined:{bonus:25,discount:10,price:100000}
 }[policy]
 let now=start-1500,s=createState(now),draw=rand(seed),trip=rand(seed+888),nextRoute=0
 let initial=amounts(s),inc=initial.map(()=>0),out=inc.slice(),prev=initial
 const c={extraGold:0,saved:0,paid:0,firstOffer:0,births:0,merges:0,targets:0,targetMiss:0,targetShop:0,trips:0,gifts:0,noRecipient:0,giftShop:0,missRock:0,missOlivine:0,missBasalt:0,shortRock:0,shortOlivine:0,shortBasalt:0,goldWaitDays:0,altPays:0,level100Day:0,moaDay:0,upgradeSpend:0,expandGold:0,expandSparkle:0,tripGold:0,tripSparkle:0}
 function settle(){
  const a=amounts(s)
  a.forEach((v,i)=>{assert(Number.isSafeInteger(v)&&v>=0);let delta=v-prev[i];if(delta>0)inc[i]+=delta;else out[i]-=delta})
  prev=a
 }
 function birth(target){
  let v={}
  if(target){
   const d=DUSTS[Math.floor(target()*DUSTS.length)]
   const req=[['group',d.group,1],['rarity',d.rarity,1],['essence',d.essence,RARITIES.find(r=>r.id===d.rarity).cost]]
   const cart=req.map(([k,id,n])=>[k,id,Math.max(0,n-s.materials[k][id])])
   const cost=cart.reduce((sum,[k,id,n])=>sum+n*materialPrice(k,id,s),0)
   // Cover only the missing-material cart. Apply once to the first successful nonempty cart each day.
   const cut=used||(policy==='early20'&&elapsed>30)?0:Math.min(discount||0,policy==='bridge'?Math.max(0,cost-s.sparkles):cost)
   if(cost-cut<=s.sparkles){
    if(cut){used=true;s.sparkles+=cut;c.saved+=cut}
    for(const [k,id,n] of cart)for(let i=0;i<n;i++)assert(buyMaterial(s,k,id).ok)
    c.targetShop+=cost-cut;c.targets++;settle();v=d
   }else c.targetMiss++
  }
  assert(mix(s,v,now,draw).ok);now+=1500;assert(finishMix(s,now));c.births++;settle()
 }
 function back(){
  let g=s.gold,b=s.sparkles
  assert(collectTrip(s,now,trip));c.trips++;c.tripGold+=s.gold-g;c.tripSparkle+=s.sparkles-b;settle()
 }
 const choose=rand(seed+999)
 birth(null)
 for(let day=1;day<=180;day++){
  let wait=false;used=false;elapsed=day
  for(let t=0;t<rate;t++){
   now=start+(day-1)*dayMs+t*12*3600000/Math.max(1,rate-1)
   if(journal(s).trip)back()
   const wallet=s.gold
   if(s.fairyOwned)collectAllGold(s,now)
   else for(const d of s.dusts)collectGold(s,d.uid,now)
   if(!t&&bonus&&s.roomLevel<100){
    const extra=Math.floor((s.gold-wallet)*bonus/100)
    c.extraGold+=extra;s.gold+=extra
   }
   dropDailySparkles(s,now)
   for(const d of [...s.dailySparkles.drops])assert(collectDailySparkle(s,d.uid,now).ok)
   if(!t){
    if(s.roomLevel>=10&&!s.roomGrowth.claimed.includes(10)){readRoomChapter(s,10);assert(claimRoomChapter(s,10).ok)}
    if(s.roomLevel>=30)assert(claimRoomGuest(s,now).ok)
   }
   for(let k=0;k<3;k++){assert(pet(s,now,s.dusts[(day+t+k)%s.dusts.length].uid).ok);now+=1200}
   settle()
   if(!s.fairyOwned&&s.sparkles>=80){assert(buyFairy(s).ok);c.moaDay=day;settle()}
   for(const id of ['lamp','cushion','hourglass']){
    if(!s.ownedFurniture.includes(id))claimFurnitureQuest(s,id,now)
    const l=s.furnitureLevels[id]
    if(canUpgrade(s,l)&&s.gold>=upgradeCost(s,id)){c.upgradeSpend+=upgradeCost(s,id);assert(upgradeFurniture(s,id,now).ok)}
   }
   settle()
   const r=ROOMS[s.roomLevel]
   if(r){
    if(s.gold>=r.goldCost){assert(upgradeRoom(s,'gold',r.level,now).ok);c.expandGold+=r.goldCost}
    else if(mode==='hybrid'&&s.sparkles>=r.cost){assert(upgradeRoom(s,'sparkles',r.level,now).ok);c.altPays++;c.expandSparkle+=r.cost}
    else wait=true
    if(s.roomLevel===100)c.level100Day=day
   }
   settle()
   if(!t)for(let k=0;k<pace;k++){
    const seen=new Map()
    for(const a of s.dusts){
     if(a.xp>=10)continue
     if(seen.has(a.id)){
      const b=seen.get(a.id)
      assert(mergeCandidates(s,b.uid).includes(a));assert(mergeDust(s,b.uid,a.uid,now).ok);c.merges++;settle();break
     }
     seen.set(a.id,a)
    }
    if(s.dusts.length<roomCapacity(s))birth((mode==='recipe'||(k===0&&day%2===0))?choose:null)
   }
   let found=false
   for(let j=0;j<3;j++){
    const i=(nextRoute+j)%3,d=s.dusts.find(x=>canVisit(destinations[i],level(x.xp),getDust(x.id).essence))
    if(!d)continue
    assert(depart(s,d,level(d.xp),getDust(d.id).essence,trip,now,i));nextRoute=(i+1)%3;found=true
    if(mode!=='late'){now=journal(s).trip.end;back()}
    break
   }
   assert(found)
   let j=journal(s)
   for(let i=0;i<3;i++)if(j.blueprints[i]&&!j.crafted[i]&&j.stock[i]>=3)assert(workshop(s,'craft',i))
   settle()
   if(t===rate-1){
    const eligible=s.dusts.filter(d=>d.xp>=4&&j.trip?.uid!==d.uid)
    if(!eligible.length)c.noRecipient++
    else{
     const d=eligible[(day-1)%eligible.length],i=preferredMaterial(d.id)
     if(!j.stock[i]&&mode==='shop'&&workshop(s,'buy',i)){c.giftShop++;settle()}
     if(j.stock[i]){assert(giveStarGift(s,d.uid,i,now).ok);c.gifts++}
     else c[['missRock','missOlivine','missBasalt'][i]]++
    }
    settle()
   }
  }
  // Optional, non-producing cosmetic purchase, never reduce savings below 1,000,000.
  if(price&&s.roomLevel===100&&(day-c.level100Day)%7===0&&s.gold>=1000000+price){
   c.firstOffer ||= day;s.gold-=price;c.paid+=price;settle()
  }
  if(wait)c.goldWaitDays++
  const j=journal(s)
  for(let i=0;i<3;i++)if(!j.crafted[i]&&j.blueprints[i]&&j.stock[i]<3)c[['shortRock','shortOlivine','shortBasalt'][i]]++
  if(day%10===0){
   s=restore(JSON.stringify(s),now);assert.deepEqual(amounts(s),prev)
   assert.equal(c.gifts+c.noRecipient+c.missRock+c.missOlivine+c.missBasalt,day)
   assert.equal(c.trips,rate*day-Number(mode==='late'))
   assert.equal(s.dusts.length,1+c.births-c.merges)
   assert.equal(s.gold,60+inc[0]-c.paid-c.upgradeSpend-c.expandGold-6*(inc[14]-j.counts[0]-j.counts[1]))
   assert.equal(out[1],80*Number(s.fairyOwned)+c.expandSparkle+c.targetShop+2*(inc[15]-j.counts[2]-j.counts[3])+3*(inc[16]-j.counts[4]-j.counts[5]))
   assert.equal(out.slice(14).reduce((a,b)=>a+b),3*j.crafted.filter(Boolean).length+c.gifts)
  }
  if([30,90,180].includes(day)){
   const row={policy,mode,rate,pace,seed,day,lv:s.roomLevel,stars:s.dusts.length,crafted:j.crafted.filter(Boolean).length,...c}
   names.forEach((n,i)=>{assert.equal(initial[i]+inc[i]-out[i],prev[i]);row[n+'In']=inc[i];row[n+'Out']=out[i];row[n]=prev[i]})
   for(const k of Object.keys(row))if(!'policy mode rate pace seed day lv stars targets targetMiss targetShop goldWaitDays level100Day moaDay gold sparkle goldIn goldOut sparkleIn sparkleOut saved extraGold paid firstOffer gifts crafted'.split(' ').includes(k))delete row[k]
   if(!header){header=Object.keys(row);console.log(header.join(','))}
   console.log(header.map(k=>row[k]).join(','))
  }
 }
}
for(const policy of (process.argv[4]||'control,first10,first20,gold25,gold50,weekly100,weekly250,combined,early20,pair,bridge').split(','))
 for(const mode of (['gold25','gold50','weekly100','weekly250'].includes(policy)?['base']:['base','recipe']))
 for(const rate of [1,3,6])for(const pace of [1,2,4])for(let seed=1;seed<=Number(process.argv[3]||5);seed++)run(rate,pace,seed,mode,policy)
