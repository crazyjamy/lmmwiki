const {GAME,PUB}=process.env,fs=require('fs')
const bundle=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {icon} from './icons.mjs'
export {growthGoals} from './nari-growth.mjs'
export {firstJourney} from './nari-journey.mjs'
export {nextGoal} from './progression.mjs'
export {firstSkyCandidate,skyPlan,completedSkyCount,clearFinishedGoal} from './sky-planning.mjs'
export {FURNITURE} from './economy.mjs'
export {claimFurnitureQuest,furnitureQuest} from './furniture-quests.mjs'
export {smallWish,claimWish,localDay,lifeScene} from './dust-life.mjs'
export {departSeoul,collectTrip} from './star-trips.mjs'
export {editions,status,seoulNeeds,creditReturn,creditSeoulReturn,completedPostcards,markChapterRead} from './monthly-sky.mjs'
export {art,constellationFigure,seoulSkyOptions,distantSkyOptions,isSeoulFigure} from './constellation.mjs'
export {collectGold,startClock} from './economy.mjs'
export {initStarGifts} from './star-gifts.mjs'
export {default as letters} from './final-postcard-text.mjs'
export {readableRecords} from './star-records.mjs'
export {pet,storeDust,readStory,level,restore,firstSolaPair,mergeCandidates,mergeDust,swapStoredDust,takeOutDust,createState,checkMix,mix,finishMix,recipe} from './dust-engine.mjs'
export {DUSTS,GROUPS,RARITIES,ESSENCES} from './dust-data.mjs'
export {recipeHint} from './dust-life.mjs'
export {collectionGrowthGoal} from './progression.mjs'
export {QUESTS,startAdventure,claimAdventure} from './adventures.mjs'
export {essenceRoute,materialNeeds,syncCollection,knownDust,setCollectionTarget,targetDust} from './collection-book.mjs'
export {bundleQuote,buyBundle} from './economy-support.mjs'
export {homeCount,storedCount,roomCapacity,storageCapacity} from './rooms.mjs'
export {completeObservation,completeCompanionFarewell,inviteStar,finalStar,remainingCompanion,farewellMemory,farewellStatus,remainingSpecies} from './star-lifecycle.mjs'
`,resolveDir:PUB},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
fs.writeFileSync('public.cjs',bundle+';module.exports=pub')
const prev=fs.readFileSync('../2026-12-25-stellar-7-3/sky.html','utf8').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
const html=part(1,99).replace(/<title>.*<\/title>/,'<title>별이 머무는 곳 · 오늘은 무엇을 할까</title>')+fs.readFileSync('stage.tpl','utf8')+part(152,266)+bundle+part(290,290)+fs.readFileSync('model.js','utf8')+fs.readFileSync('life.js','utf8')+'</script></html>'
fs.writeFileSync('sky.html',html)
