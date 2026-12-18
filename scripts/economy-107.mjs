// Node 24, Public 47 da06a96. node scripts/economy-107.mjs ../dustgame > scripts/economy-107.csv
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

const {FURNITURE}=await load('economy')
const {tripUpgradePrice,designLevel}=await load('star-trips')
const {applyVariant,variants}=await load('ornament-variants')
const {designs,designCost,ornamentGoldCost}=await load('furniture-designs')
const production=['lamp','cushion','hourglass']
const ids=[...production,...FURNITURE.map(f=>f.id).filter(id=>!production.includes(id))]
// Local hypotheses only. Simulate a player accepting each indicated optional action.
function run(rate,pace,seed,policy,mode){
 const assist=policy.startsWith('help'),limit=policy==='help80'?80:['pair','help100','helpIntro','helpGold'].includes(policy)?100:0
 let used=false,uses=0
 let now=start-1500,s=createState(now),draw=rand(seed),trip=rand(seed+888),nextRoute=0
 let initial=amounts(s),inc=initial.map(()=>0),out=inc.slice(),prev=initial
 const cause={}
 for(const type of ['returns','spent'])for(let i=0;i<3;i++)cause[type+i]=0

 const c={extra:0,saved:0,redirect:0,protected:0,births:0,merges:0,targets:0,targetMiss:0,targetShop:0,trips:0,gifts:0,noRecipient:0,missRock:0,missOlivine:0,missBasalt:0,goldWaitDays:0,level100Day:0,moaDay:0,upgradeSpend:0,tripSpend:0,expandGold:0,tripGold:0,tripSparkle:0,decorGold:0,old:0,new:0,decor0:0,decor1:0,decor2:0,sameDay:0,blockedExpansion:0,blockedUpgrade:0}
 function decorate(want){
  const j=journal(s)
  for(const kind of ['old','new'])for(const id of Object.keys(designs)){
   const field=kind==='old'?'ornaments':'newOrnaments'
   if(j[field]?.[id]||designLevel(s,id)<2)continue
   const v=kind==='old'?designs[id]:variants[id],i=v.material,n=kind==='old'?designCost(v):3
   if(j.stock[i]<n||s.gold<ornamentGoldCost(kind))continue
   if(i===want&&j.stock[i]===n){c.protected++;continue}
   assert(applyVariant(s,id,kind));c[kind]++;c.decorGold+=ornamentGoldCost(kind);c['decor'+i]+=n
  }
  settle()
 }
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

   const discount=limit&&!used&&policy!=='helpGold'&&(policy!=='helpIntro'||uses<20)?Math.min(20,cost):0
   if(cost-discount<=s.sparkles){
    if(discount){used=true;uses++;s.sparkles+=discount;c.saved+=discount}
    for(const [k,id,n] of cart)for(let i=0;i<n;i++)assert(buyMaterial(s,k,id).ok)
    c.targetShop+=cost-discount;c.targets++;settle();v=d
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

  let wait=false;used=false
  for(let t=0;t<rate;t++){
   now=start+(day-1)*dayMs+t*12*3600000/Math.max(1,rate-1)
   assert(!journal(s).trip)
   const before=s.gold
   if(s.fairyOwned)collectAllGold(s,now)
   else for(const d of s.dusts)collectGold(s,d.uid,now)
   if(t===0&&s.roomLevel<limit){
    const extra=Math.floor((s.gold-before)/4)
    s.gold+=extra;c.extra+=extra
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

   for(const id of ids)if(!s.ownedFurniture.includes(id))claimFurnitureQuest(s,id,now)
   function strengthen(){

    const j=journal(s)
    for(const id of ids){

     const l=s.furnitureLevels[id]
     if(!canUpgrade(s,l))continue
     if(s.gold<upgradeCost(s,id)){c.blockedUpgrade++;continue}
     c.upgradeSpend+=upgradeCost(s,id);assert(upgradeFurniture(s,id,now).ok)
    }

    for(let i=0;i<3;i++)if(j.crafted[i]&&canUpgrade(s,j.levels[i])){
     const fee=tripUpgradePrice(j.levels[i])
     if(s.gold<fee){c.blockedUpgrade++;continue}
     assert(workshop(s,'upgrade',i));c.tripSpend+=fee
    }
    settle()
   }

   const r=ROOMS[s.roomLevel]
   if(r){
    if(s.gold>=r.goldCost){assert(upgradeRoom(s,'gold',r.level,now).ok);c.expandGold+=r.goldCost}
    else {wait=true;c.blockedExpansion++}
    if(s.roomLevel===100)c.level100Day=day
   }
   settle()
   strengthen()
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
    if(s.dusts.length<roomCapacity(s))birth((mode==="recipe"||(k===0&&day%2===0))?choose:null)
   }
   const recipients=s.dusts.filter(x=>x.xp>=4)
   const recipient=t===rate-1?recipients[(day-1)%recipients.length]:null
   const want=assist&&recipient&&s.starGifts?.preferences?.[recipient.id]?preferredMaterial(recipient.id):-1
   if(want>=0&&!journal(s).stock[want]&&s.dusts.some(x=>canVisit(destinations[want],level(x.xp),getDust(x.id).essence))){
    nextRoute=want;c.redirect++
   }
   let found=false
   for(let j=0;j<3;j++){
    const i=(nextRoute+j)%3,d=s.dusts.find(x=>canVisit(destinations[i],level(x.xp),getDust(x.id).essence))
    if(!d)continue
    cause["returns"+i]++;assert(depart(s,d,level(d.xp),getDust(d.id).essence,trip,now,i));nextRoute=(i+1)%3;found=true
    now=journal(s).trip.end;back()
    break
   }
   assert(found)
   let j=journal(s)
   for(let i=0;i<3;i++)if(j.blueprints[i]&&!j.crafted[i]&&j.stock[i]>=3){

    assert(workshop(s,'craft',i))
   }
   settle()
   if(t===rate-1){
    const eligible=s.dusts.filter(d=>d.xp>=4)
    const prior=[...j.stock]
    decorate(want)
    if(!eligible.length)c.noRecipient++
    else{
     const d=eligible[(day-1)%eligible.length],i=preferredMaterial(d.id)
     if(j.stock[i]){assert(giveStarGift(s,d.uid,i,now).ok);c.gifts++;cause['spent'+i]++}
     else {c[['missRock','missOlivine','missBasalt'][i]]++;if(prior[i])c.sameDay++}
    }
    settle()

   }
  }
  if(wait)c.goldWaitDays++
  if(day%10===0){
   const j=journal(s)
   s=restore(JSON.stringify(s),now);assert.deepEqual(amounts(s),prev)
   assert.equal(c.gifts+c.noRecipient+c.missRock+c.missOlivine+c.missBasalt,day)
   assert.equal(c.trips,rate*day)
   assert.equal(s.gold,60+inc[0]-c.upgradeSpend-c.tripSpend-c.expandGold-c.decorGold)
   assert.equal(out[1],80*Number(s.fairyOwned)+c.targetShop)
   for(let i=0;i<3;i++)assert.equal(cause['returns'+i],cause['spent'+i]+3*Number(j.crafted[i])+j.stock[i]+c['decor'+i])
   assert.equal(Object.keys(journal(s).ornaments||{}).length,c.old)
   assert.equal(Object.keys(journal(s).newOrnaments||{}).length,c.new)
  }
  if([30,90,180].includes(day)){
   const j=journal(s)
   const row={policy,mode,rate,pace,seed,day,lv:s.roomLevel,stars:s.dusts.length,regular:s.ownedFurniture.length,crafted:j.crafted.filter(Boolean).length,maxReg:s.ownedFurniture.filter(id=>s.furnitureLevels[id]===10).length,maxTrip:j.levels.filter(l=>l===10).length,eligible:Object.keys(designs).filter(id=>designLevel(s,id)>=2).length*2,...c,goldIn:inc[0],gold:s.gold,sparkle:s.sparkles}
   for(let i=0;i<3;i++)Object.assign(row,{['returns'+i]:cause['returns'+i],['spent'+i]:cause['spent'+i],['stock'+i]:j.stock[i]})
   if(!header){header=Object.keys(row);console.log(header.join(','))}
   console.log(header.map(k=>row[k]).join(','))
  }
 }
}
for(const policy of (process.argv[4]||'control,pair,help100,help80,helpIntro,helpGold,helpOnly').split(','))
 for(const mode of ['base','recipe'])for(const rate of [1,3,6])for(const pace of [1,2,4])for(let seed=1;seed<=Number(process.argv[3]||5);seed++)run(rate,pace,seed,policy,mode)
