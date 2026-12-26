const {GAME,PUB}=process.env,fs=require('fs')
const bundle=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:`
export {createState} from './dust-engine.mjs'
export {viewZone,currentZone,transferZone,starZone,setStarZone,propZone,setPropZone} from './galaxy-zones.mjs'
export {goldProduction,goldInterval,collectGold,toggleFurniture} from './economy.mjs'
export {lifeScene,observeLife,personalCareMoment} from './dust-life.mjs'
export {cushionBonus} from './furniture.mjs'
export {furnitureArt} from './icons.mjs'
`,resolveDir:PUB},bundle:true,write:false,globalName:'pub',format:'iife',minify:true}).outputFiles[0].text
const prev=fs.readFileSync('../2026-12-25-stellar-7-3/sky.html','utf8').split('\n')
const part=(a,b)=>prev.slice(a-1,b).join('\n')+'\n'
const html=part(1,99).replace(/<title>.*<\/title>/,'<title>별이 머무는 곳 · 포드에 남은 온기</title>')+fs.readFileSync('stage.tpl','utf8')+part(152,266)+bundle+part(287,290)+fs.readFileSync('life.js','utf8')+'</script></html>'
fs.writeFileSync('sky.html',html)
