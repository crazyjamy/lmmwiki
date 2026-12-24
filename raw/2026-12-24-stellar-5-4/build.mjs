import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const load=f=>import(pathToFileURL(process.env.WEB+'/'+f+'.mjs'))
const {createState,recipe}=await load('dust-engine'),{DUSTS}=await load('dust-data')
const {recipeHint,keepPostcard}=await load('dust-life'),{QUESTS}=await load('adventures')
const {postcardPassages}=await load('postcard-voices')
const old=fs.readFileSync('../2026-12-24-stellar-postcards/home-postcards.html','utf8')
const art=JSON.parse(old.split('\n').find(x=>x.startsWith('const stars=')).slice(12).split(',moves=')[0])
const sky=fs.readFileSync('../2026-12-24-stellar-5-3/night.html','utf8').match(/url\(data:image\/png;base64,[^)]+\)/)[0]
const stars=DUSTS.map((d,i)=>{
 assert.equal(recipe(d).id,d.id)
 const a=art.find(x=>x.id===d.id)
 return {id:d.id,name:d.name,art:a.art,color:d.color,short:recipeHint(d.id,{preview:true}),hint:recipeHint(d.id),quote:i<2?d.quote:'',story:i<2?d.story:''}
})
assert.equal(stars.length,50)
const at=Date.parse('2026-12-24T20:35:00+09:00'),s=createState(at)
const cards=[[0,0],[1,1],[1,0],[0,1]].map(([i,k],n)=>{
 const r=QUESTS[k],d=stars[i],{postcard:p}=keepPostcard(s,{id:d.id,uid:2+i},r.id,at-n*3600000)
 return {...p,i,place:r.name,base:postcardPassages(d,p.text).body}
})
const code=old.slice(old.indexOf('var Cards='),old.indexOf('function letters(){'))
assert.ok(code.includes('const cardStyle='))
const template=fs.readFileSync(process.argv[2]||'album.html','utf8')
fs.writeFileSync('album.html',template.replace(/\/\*sky\*\/.*?\/\*end\*\//,()=> '/*sky*/'+sky+'/*end*/').replace(/\/\*data\*\/[\s\S]*?\/\*end-data\*\//,()=>'/*data*/\n'+code+'\nconst stars='+JSON.stringify(stars)+'\nconst cards='+JSON.stringify(cards)+'\n/*end-data*/'))
