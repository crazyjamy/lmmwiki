const fs=require('fs'),cp=require('child_process'),path=require('path'),game=path.resolve(process.env.GAME||'../../../dustgame')
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'sky96-'))
try{
cp.execFileSync('tar',['-xf','-','-C',tmp],{input:cp.execFileSync('git',['-C',game,'archive','820ffaacd3f482afbd683ce6122fe230d67a1225','web/*.mjs'],{maxBuffer:32e6})})
const bundle=require(game+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {finalStar,remainingCompanion,completeObservation,completeCompanionFarewell,inviteStar,remainingSpecies,farewellStatus} from './star-lifecycle.mjs'
export {readableRecords} from './star-records.mjs'
export {editions,creditReturn,status,markChapterRead} from './monthly-sky.mjs'
export {art,constellationFigure} from './constellation.mjs'
export {restore,level,createState,mix,checkMix,finishMix,swapStoredDust,storeDust,takeOutDust,pet,readStory} from './dust-engine.mjs'
export {DUSTS,STORIES} from './dust-data.mjs'
export {roomCapacity,storageCapacity} from './rooms.mjs'
`,resolveDir:tmp+'/web'},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
const read=f=>fs.readFileSync(f,'utf8'),prev=read('../2026-12-25-stellar-7-3/sky.html').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
fs.writeFileSync('sky.html',part(1,41).replace('같은 하늘에서','모든 별이 자란 밤')+read('stage.tpl').replace('SKY',prev[41].match(/url\([^)]+\)/)[0])+part(152,266)+part(290,290)+bundle+read('life.js')+'</script></html>')
}finally{fs.rmSync(tmp,{recursive:true})}
