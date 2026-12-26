const fs=require('fs'),cp=require('child_process'),path=require('path'),game=path.resolve(process.env.GAME||'../../../dustgame')
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'sky94-'))
try{
cp.execFileSync('tar',['-xf','-','-C',tmp],{input:cp.execFileSync('git',['-C',game,'archive','5a012642e878767268b0e8f931bd4432b78751a3','web/*.mjs'],{maxBuffer:32e6})})
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {depart,pendingReturns,collectTrip} from './star-trips.mjs'
export {expeditionHistory} from './expedition-history.mjs'
export {afterwordScene} from './story-aftermath.mjs'
export {light} from './constellation.mjs'
export {creditReturn} from './monthly-sky.mjs'
export {clearFinishedGoal} from './sky-planning.mjs'
export {restore,level,createState,mix,finishMix,swapStoredDust,pet} from './dust-engine.mjs'
export {DUSTS,GROUPS,RARITIES,ESSENCES} from './dust-data.mjs'
export {setCollectionTarget,materialNeeds,targetDust} from './collection-book.mjs'
export {resumeLife,readLife,smallWish,claimWish,localDay,recipeHint,lifeScene} from './dust-life.mjs'
export {firstGreeting} from './dust-character.mjs'
export {collectGold,goldProduction} from './economy.mjs'
export {roomCapacity,storageCapacity} from './rooms.mjs'
`,resolveDir:tmp+'/web'},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
const read=f=>fs.readFileSync(f,'utf8'),prev=read('../2026-12-25-stellar-7-3/sky.html').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
fs.writeFileSync('sky.html',part(1,41).replace('같은 하늘에서','일주일 만의 첫빛 성단')+read('stage.tpl').replace('SKY',prev[41].match(/url\([^)]+\)/)[0])+part(152,266)+part(290,290)+bundle+read('life.js')+'</script></html>')
}finally{fs.rmSync(tmp,{recursive:true})}
