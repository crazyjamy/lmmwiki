// node scripts/price-105.mjs ../dustgame > scripts/price-105.csv
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {readFileSync} from 'node:fs'
const root=resolve(process.argv[2],'web')
assert.equal(JSON.parse(readFileSync(resolve(root,'VERSION.json'))).build,'1.13.81-523ee6b3-public.47')
const load=n=>import(pathToFileURL(resolve(root,n+'.mjs')))
const {createState,restore}=await load("dust-engine")
const {ROOMS,upgradeFurniture,upgradeRoom,FURNITURE}=await load("economy")
const {journal,workshop}=await load("star-trips")
const {FURNITURE_UPGRADE_COSTS,upgradeGalaxy}=await load('furniture')
const {tripUpgradePrice,tripGold,designLevel}=await load('star-trips')
const {applyVariant,variants}=await load('ornament-variants')
const {designs,designCost,ornamentGoldCost}=await load('furniture-designs')
const now=Date.UTC(2026,11,18,3)
for(const [wallet,price,total] of [['gold','goldCost',6165470],['sparkles','cost',1148805]]){
 let a=createState(now);a[wallet]=total
 for(const r of ROOMS.slice(1)){
  const before=a[wallet];assert(upgradeRoom(a,wallet,r.level,now).ok)
  assert.equal(before-a[wallet],r[price])
 }
 assert.equal(restore(JSON.stringify(a),now)[wallet],0)
}
let s=createState(now)
s.roomLevel=100;s.gold=797980;s.ownedFurniture=FURNITURE.map(f=>f.id)
s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(id=>[id,1]))
const j=journal(s);j.stock=[43,39,27];j.blueprints.fill(true)
for(let i=0;i<3;i++){
 assert(!workshop(s,'craft',i+3))
 assert(workshop(s,'craft',i));assert(!workshop(s,'craft',i));assert(j.placed[i])
}
assert.deepEqual(j.stock,[40,36,24])
assert.equal(s.gold,797980)
const all=Object.keys(designs);assert.equal(all.length,23)
for(const id of all)assert(!applyVariant(s,id,'old')&&!applyVariant(s,id,'new'))
console.log('target,minGalaxy,expandToNext,regularEach,normal20,tripEach,trip3,all23,extraReturnsForStep')
for(let target=2;target<=10;target++){
 const min=upgradeGalaxy[target],fee=FURNITURE_UPGRADE_COSTS[target-1],price=tripUpgradePrice(target-1)
 const bump=(obj,id)=>typeof id==='number'?workshop(obj,'upgrade',id):upgradeFurniture(obj,id,now).ok
 for(const id of [...s.ownedFurniture,0,1,2]){
  const isTrip=typeof id==='number',cost=isTrip?price:fee
  s.roomLevel=min-1
  const before=s.gold;assert(!bump(s,id));assert.equal(s.gold,before)
  s.roomLevel=min;s.gold=cost-1;assert(!bump(s,id));assert.equal(s.gold,cost-1)
  s.gold=before
  const prev=isTrip?tripGold(s,id):0
  assert(bump(s,id));assert.equal(before-s.gold,cost)
  if(isTrip)assert.equal(tripGold(s,id)-prev,1)
 }
 console.log([target,min,ROOMS[min].goldCost,fee,fee*20,price,price*3,fee*20+price*3,price].join(','))
}
s.roomLevel=100;assert.equal(s.gold,8280)
for(const id of all){
 assert.equal(designLevel(s,id),10)
 for(const kind of ['old','new']){
  const before=s.gold,stock=[...j.stock],v=kind==='new'?variants[id]:designs[id]
  assert(applyVariant(s,id,kind))
  stock[v.material]-=kind==='new'?3:designCost(v)
  assert.equal(before-s.gold,ornamentGoldCost(kind));assert.deepEqual(j.stock,stock)
 }
}
assert.equal(s.gold,0);assert.deepEqual(j.stock,[0,0,0])
s=restore(JSON.stringify(s),now)
for(const id of all)for(const k of ['base','old','new'])assert(applyVariant(s,id,k))
assert.equal(s.gold,0);assert.deepEqual(journal(s).stock,[0,0,0])
