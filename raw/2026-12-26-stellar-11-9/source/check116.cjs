// Uses public game rules and mock element bounds. No live saves or game working tree edits.
const fs=require('fs'),path=require('path'),cp=require('child_process')
const game=path.resolve(process.env.GAME||path.join(__dirname,'../../../../dustgame'))
const es=require(game+'/node_modules/esbuild')
const temp=fs.mkdtempSync(path.join(require('os').tmpdir(),'places116-'))
cp.execFileSync('tar',['-xf','-','-C',temp],{input:cp.execFileSync('git',['-C',game,'archive','897a7c49310eed6d0098ec14d476310579c6646e','web/*.mjs'],{maxBuffer:64e6})})
const source=f=>fs.readFileSync(path.join(__dirname,f),'utf8')
const rules=source('friends115.js').split('function together115')[0]+source('place116.js')+source('return118.js')
const tests=`
import {createState,mix,finishMix,mergeDust,readStory} from './dust-engine.mjs'
import {DUSTS} from './dust-data.mjs'
import {claimFurnitureQuest} from './furniture-quests.mjs'
import {roomResidents,isAway} from './adventures.mjs'
import {starZone,currentZone,propZone} from './galaxy-zones.mjs'
import {personality,lifeScene} from './dust-life.mjs'
import assert from 'node:assert/strict'
let state,spot
const innerWidth=390,innerHeight=844,document={hidden:false,addEventListener(){}}
const page='room',placementMode=false,roomDrag=null,dustPopupUid=null,committing=false,saveConflict=false,userPrefs={visualEffects:true}
const field={getBoundingClientRect:()=>({left:0,top:60,bottom:750,right:390}),querySelector:()=>({matches:()=>false,getBoundingClientRect:()=>({left:140,top:480,width:100,height:100})})}
const $=sel=>sel==='#furnitureActions'?null:field
function together115(f,actors,p,nap,key,venue){spot=venue}
function run(){state=starter116();assert.deepEqual(state.decorations,['rug'])
assert.equal(state.dusts.length,1)
assert.equal(try115('rug'),true)
assert.equal(spot.kind,'orbit')
assert.equal(try115(),false)
const t=Date.now()
mix(state,{group:'pop',rarity:'common',essence:'spark'},t)
const newcomer=finishMix(state,t+1500).dust
state.meet115=[{a:1,aId:'crumb',b:newcomer.uid,bId:newcomer.id,move:'s',reply:'s'}]
const original=structuredClone(state)
assert.ok(try115());assert.equal(spot.id,'rug')
assert.deepEqual(original,state)
state.roomPositions.furniture.rug={x:50,y:66}
state.roomPositions.dust[1]={x:68,y:66}
assert.ok(try115());assert.equal(spot.id,'rug')
state.roomPositions.dust[1].x=68.1
assert.ok(try115());assert.equal(spot,null)
assert.equal(try115('rug'),false)
state=structuredClone(original);state.decorations=[]
assert.ok(try115());assert.equal(spot,null)
state=structuredClone(original);state.zones={current:0,furniture:{rug:1}}
assert.ok(try115());assert.equal(spot,null)
state=structuredClone(original);state.dusts[1].stored=true
assert.equal(try115(),false);assert.ok(try115('rug'))
state=structuredClone(original)
const seen=new Set()
for(const star of DUSTS){
 const id=personality(star.id).favorite.id
 state.dusts[0].id=star.id;state.decorations=[id]
 state.roomPositions.furniture[id]={x:50,y:66};state.roomPositions.dust[1]={x:50,y:74}
 const a={d:state.dusts[0],x:110,y:230}
 const v=place116(field,[a],id)
 assert.equal(v.id,id)
 seen.add(id)
 for(const t of [0,2.4,3.4,5.6,7.4])assert.ok(move116(v,a,0,[a],t,1,false).every(Number.isFinite))
}
assert.equal(seen.size,10)
console.log('PASS: 50 stars, 10 favorites, solo, pair, distance 18/18.1, unequipped, other zone, storage, unchanged state')
`
es.build({stdin:{contents:tests+'}\n'+rules+'\nrun()',resolveDir:temp+'/web'},platform:'node',bundle:true,write:false}).then(o=>new Function('require',o.outputFiles[0].text)(require)).finally(()=>fs.rmSync(temp,{recursive:true,force:true}))
