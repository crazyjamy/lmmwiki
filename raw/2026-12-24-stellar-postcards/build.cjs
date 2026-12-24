const fs=require('fs'),path=require('path'),web=path.resolve(process.env.WEB||'../web')
const src=fs.readFileSync(process.env.HOME410||'../home-4-10.html','utf8')
const mod=require(process.env.GAME+'/node_modules/esbuild').buildSync({stdin:{contents:"export {postcardCard} from './journal-components.mjs';export {postcardPassages} from './postcard-voices.mjs';export {bindPostcardFoil} from './postcard-foil.mjs';export {personality} from './dust-life.mjs'",resolveDir:web},bundle:true,write:false,format:'iife',globalName:'Cards',minify:true}).outputFiles[0].text
const css=k=>fs.readFileSync(path.join(web,k+'.css'),'utf8')
const style=['color-tokens','motion-tokens','star-eyes','journal-components'].map(css).join('\n').replaceAll(':root',':host')+css('galaxy-theme-3').split('\n').slice(523,605).join('\n').replaceAll('html:not',':host:not')
const patch=fs.readFileSync('letters.js','utf8')
fs.writeFileSync('home-postcards.html',src.slice(0,src.indexOf('function letters(){')).replace("stellar-410-home-v1","stellar-410-original-card-v1").replace('별이 머무는 곳 · 돌아온 밤','별이 머무는 곳 · 공개판 엽서')+'\n'+mod+'\nconst cardStyle='+JSON.stringify(style)+'\n'+patch+src.slice(src.indexOf('function playWith(')))
