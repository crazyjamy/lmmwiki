const fs=require('fs'),path=require('path'),cp=require('child_process'),game=path.resolve(process.env.GAME||path.join(__dirname,'../../../../dustgame')),es=require(game+'/node_modules/esbuild')
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'check115-'))
cp.execFileSync('tar',['-xf','-','-C',tmp],{input:cp.execFileSync('git',['-C',game,'archive','897a7c4','web/*.mjs'],{maxBuffer:64e6})})
const js=fs.readFileSync(path.join(__dirname,'friends115.js'),'utf8').split('function together115')[0]+fs.readFileSync(path.join(__dirname,'return118.js'),'utf8')
const tests=`
import {createState,mix,finishMix,mergeDust,swapStoredDust} from './dust-engine.mjs'
import {completeObservation,completeCompanionFarewell,inviteStar} from './star-lifecycle.mjs'
import {roomResidents,isAway} from './adventures.mjs'
import {starZone,currentZone} from './galaxy-zones.mjs'
import {personality} from './dust-life.mjs'
import assert from 'node:assert/strict'
let state=createState(),saveBlocked=false,saveConflict=false,save=()=>{}
for(let i=0;i<2;i++){let now=Date.now()+i*3000;mix(state,{},now,()=>0);finishMix(state,now+1600)}
let [a,b,c]=state.dusts
let field={querySelector:()=>({matches:()=>false,getBoundingClientRect:()=>({width:50,height:50,left:70,top:70})})}
const innerWidth=390,innerHeight=844,$=sel=>sel==='#furnitureActions'?null:field,page='room',placementMode=false,roomDrag=null,dustPopupUid=null,document={hidden:false},committing=false,userPrefs={visualEffects:true}
function lifeScene(){return new Map()}
function place116(){return null}
function together115(f,actors,p,nap,key){assert.equal(key,'1-2');assert.ok(nap)}
assert.equal(try115(),false)
remember115(a,b,'j','s');remember115(b,a,'o','j')
assert.equal(pairs115(state).length,1);assert.equal(try115(),true)
assert.equal(reunion118(state,a).other.uid,b.uid)
assert.equal(reunion118(state,a).move,'j')
assert.equal(reunion118(state,b).reply,'j')
for(const alter of [x=>x.dusts[1].stored=true,x=>x.dusts[1].zone=1,x=>x.adventures=[{uid:2}],x=>x.dusts.splice(1,1),x=>x.meet115=[]]){
 const sample=structuredClone(state)
 alter(sample)
 assert.equal(reunion118(sample,sample.dusts[0]),undefined)
}
for(let mutation of [()=>{state.adventures=[{uid:2}]},()=>{state.starTrips.trip={uid:2}},()=>{state.deskRun={uid:2}},()=>{b.zone=1},()=>{b.id='pink'},()=>{field.querySelector=()=>null}]){
 mutation();assert.equal(try115(),false)
 state.adventures=[];state.starTrips={trip:null};state.deskRun=null;b.zone=0;b.id='crumb'
}
field.querySelector=()=>({matches:()=>false,getBoundingClientRect:()=>({width:50,height:50,left:70,top:70})})
assert.ok(swapStoredDust(state,3,2).ok);assert.equal(try115(),false);assert.equal(pairs115(state).length,1)
assert.ok(swapStoredDust(state,2,3).ok);assert.equal(try115(),true)
const old=structuredClone(state)
remember115(b,c,'s','j');assert.ok(mergeDust(state,1,2).ok);assert.equal(pairs115(state).length,0)
state=old;b=state.dusts.find(x=>x.uid===2)
b.xp=10;b.readStories=[0,1,2,3,4]
const records=[{available:true,read:true,kind:'growth',key:'1',title:'a',body:'a'}]
assert.ok(completeObservation(state,2,records));assert.ok(completeCompanionFarewell(state,2,records))
assert.equal(try115(),false);assert.equal(pairs115(state).length,1)
assert.ok(inviteStar(state,2).ok);assert.equal(try115(),true)
console.log('PASS: skip, duplicate, away, zone, species, visibility, storage, swap, merge, farewell, invitation')`
es.build({stdin:{contents:js+tests,resolveDir:tmp+'/web'},platform:'node',bundle:true,write:false}).then(o=>new Function('require',o.outputFiles[0].text)(require)).finally(()=>fs.rmSync(tmp,{recursive:true,force:true}))
