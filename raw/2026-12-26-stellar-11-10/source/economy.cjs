// Run the pinned public engine in a temporary directory only.
const fs=require('fs'),path=require('path'),cp=require('child_process')
const game=path.resolve(__dirname,'../../../../dustgame')
const root=fs.mkdtempSync(path.join(require('os').tmpdir(),'economy110-'))
try{
 cp.execFileSync('tar',['-xf','-','-C',root],{input:cp.execFileSync('git',['-C',game,'archive','897a7c4','web/*.mjs'],{maxBuffer:64e6})})
 const code=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:`
 import {createState,mix,finishMix,mergeDust,readStory,checkMix,restore} from './dust-engine.mjs'
 import {DUSTS} from './dust-data.mjs'
 import {completeObservation,remainingSpecies} from './star-lifecycle.mjs'
 import {targetDust} from './collection-book.mjs'
 import assert from 'node:assert/strict'
 let time=Date.now()-10000
 let s=createState(time)
 function birth(opts={},roll=0){
   assert.ok(mix(s,opts,time,()=>roll).ok)
   time+=1600
   return finishMix(s,time)
 }
 assert.equal(DUSTS.length,50)
 if(process.env.LIST110)console.log(JSON.stringify(DUSTS.map(d=>d.id)))
 assert.equal(birth().dust.uid,2)
 assert.ok(mergeDust(s,1,2,time).ok)
 assert.ok(readStory(s,1,0).ok)
 assert.equal(s.dusts[0].xp,2)
 assert.equal(s.materials.essence.moon,8)
 assert.equal(restore(JSON.stringify(s),time).dusts[0].readStories[0],0)
 const recipe={group:'daily',rarity:'common',essence:'moon'}
 assert.equal(birth(recipe).dust.stored,false)
 assert.equal(birth(recipe).dust.stored,true)
 assert.equal(s.materials.essence.moon,2)
 assert.equal(checkMix(s,recipe).reason,'short')
 console.log('PASS pair, story, 8→5→2 moon, storage, shortage')
 s=createState(time)
 for(let n=0;n<21;n++)birth()
 assert.equal(s.dusts.filter(d=>d.stored).length,20)
 assert.equal(checkMix(s).ok,false)
 console.log('PASS 2+20 capacity')
 s=createState(time)
 s.collectionBook.discovered=DUSTS.slice(0,49).map(d=>d.id)
 assert.equal(targetDust(s).id,DUSTS[49].id)
 const before=structuredClone(s)
 let hits=0
 for(let i=0;i<50;i++){
  s=structuredClone(before);birth({},(i+.5)/50)
  if(s.collectionBook.discovered.length===50)hits++
 }
 assert.equal(hits,1);assert.equal(targetDust(s),null)
 assert.equal(remainingSpecies(s).length,50)
 s=createState(time);s.roomLevel=30
 for(let n=1;n<50;n++)birth({},(n+.5)/50)
 for(const d of s.dusts){
  d.xp=10;d.readStories=[0,1,2,3,4]
  assert.ok(completeObservation(s,d.uid,[{available:true,read:true,kind:'growth',key:'1',title:'a',body:'a'}]))
 }
 assert.equal(remainingSpecies(s).length,0)
 assert.equal(checkMix(s).reason,'allComplete')
 console.log('PASS 49→50 one hit in 50 bins, all discovered vs all observed')
 `,resolveDir:root+'/web'},bundle:true,platform:'node',write:false})
 new Function('require',code.outputFiles[0].text)(require)
}finally{fs.rmSync(root,{recursive:true,force:true})}
