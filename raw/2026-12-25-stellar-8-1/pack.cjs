const {GAME,PUB}=process.env,fs=require('fs')
const bundle=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {createState,checkMix,mix,finishMix,recipe} from './dust-engine.mjs'
export {DUSTS,GROUPS,RARITIES,ESSENCES} from './dust-data.mjs'
export {recipeHint} from './dust-life.mjs'
export {collectionGrowthGoal} from './progression.mjs'
export {QUESTS,startAdventure,claimAdventure} from './adventures.mjs'
export {essenceRoute,materialNeeds,syncCollection,knownDust,setCollectionTarget,targetDust} from './collection-book.mjs'
export {bundleQuote,buyBundle} from './economy-support.mjs'
export {homeCount,storedCount,roomCapacity,storageCapacity} from './rooms.mjs'
export {remainingSpecies} from './star-lifecycle.mjs'
`,resolveDir:PUB},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
const prev=fs.readFileSync('../2026-12-25-stellar-7-3/sky.html','utf8').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
const html=part(1,99).replace(/<title>.*<\/title>/,'<title>별이 머무는 곳 · 별을 기다리는 밤</title>')+fs.readFileSync('stage.tpl','utf8')+part(152,266)+bundle+part(290,290)+fs.readFileSync('life.js','utf8')+'</script></html>'
fs.writeFileSync('sky.html',html)
