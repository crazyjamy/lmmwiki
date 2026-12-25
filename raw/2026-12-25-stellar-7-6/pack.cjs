const {GAME,PUB}=process.env,fs=require('fs')
const bundle=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {selectDust,isAway} from './adventures.mjs'
export {personality} from './dust-life.mjs'
export {createState} from './dust-engine.mjs'
export {viewZone,currentZone,transferZone,starZone,setStarZone,propZone,setPropZone} from './galaxy-zones.mjs'
export {goldProduction,goldInterval,collectGold,toggleFurniture} from './economy.mjs'
export {lifeScene,observeLife,personalCareMoment} from './dust-life.mjs'
export {cushionBonus} from './furniture.mjs'
export {furnitureArt} from './icons.mjs'
`,resolveDir:PUB},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
const prev=fs.readFileSync('../2026-12-25-stellar-7-3/sky.html','utf8').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
const html=part(1,99).replace(/<title>.*<\/title>/,'<title>별이 머무는 곳 · 하늘을 건너 다시 만난 밤</title>')+fs.readFileSync('stage.tpl','utf8')+part(152,266)+bundle+part(287,288)+part(289,289).replace('nick[i]','(same&&i===1?"밤이":nick[i])')+part(290,290)+part(403,429).replace('Math.ceil(Math.sqrt(a.length*w/h))','Math.min(a.length,Math.ceil(Math.sqrt(a.length*w/h)))').replace('size<50','size<41')+fs.readFileSync('life.js','utf8')+'</script></html>'
fs.writeFileSync('sky.html',html)
