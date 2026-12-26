const fs=require('fs'),cp=require('child_process'),path=require('path'),game=path.resolve(process.env.GAME||'../../../dustgame')
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'approval-'))
try{
cp.execFileSync('tar',['-xf','-','-C',tmp],{input:cp.execFileSync('git',['-C',game,'archive','964c2337a6b29923e8e14574e21d2d8770ecc667','web/*.mjs'],{maxBuffer:32e6})})
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {remainingSpecies,completedSpecies} from './star-lifecycle.mjs'
export { takeOutDust,restore,level,createState,mix,finishMix,swapStoredDust,pet} from './dust-engine.mjs'
export {nextGoal} from './progression.mjs'
export {DUSTS,GROUPS,RARITIES,ESSENCES} from './dust-data.mjs'
export {knownDust,setCollectionTarget,materialNeeds} from './collection-book.mjs'
export {recipeHint} from './dust-life.mjs'
export {firstGreeting} from './dust-character.mjs'
export {collectGold,goldProduction} from './economy.mjs'
export {roomCapacity,storageCapacity} from './rooms.mjs'
`,resolveDir:tmp+'/web'},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
const read=f=>fs.readFileSync(f,'utf8'),prev=read('../2026-12-25-stellar-7-3/sky.html').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
fs.writeFileSync('sky.html',part(1,41).replace('같은 하늘에서','다시 만나는 별')+read('stage.tpl').replace('SKY',prev[41].match(/url\([^)]+\)/)[0])+part(152,266)+part(290,290)+bundle+read('life.js')+'</script></html>')
}finally{fs.rmSync(tmp,{recursive:true})}
