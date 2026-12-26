const {GAME,PUB}=process.env,fs=require('fs'),path=require('path'),assert=require('assert/strict')
const {chromium}=require(GAME+'/node_modules/playwright-core')
const src="export {depart} from './star-trips.mjs';export {restore,mergeDust} from './dust-engine.mjs';export {selectDust} from './adventures.mjs';"+fs.readFileSync('../2026-12-24-stellar-4-10/model.js','utf8')
const code=require(GAME+'/node_modules/esbuild').buildSync({stdin:{contents:src,resolveDir:PUB},bundle:true,write:false,format:'cjs'}).outputFiles[0].text
const M={};new Function('module',code)(M)
const api=M.exports,now=Date.UTC(2026,11,25,3)
for(const N of [20,50])for(const kind of ['home','storage','away','pending','merged']){
 const s=api.fresh(N,false,false,now).s
 const d=s.dusts[2];d.zone=1
 assert(api.selectDust(s,3))
 if(kind==='storage')assert(api.storeDust(s,3,now).ok)
 if(kind==='merged')assert(api.mergeDust(s,2,3,now).ok)
 if(['away','pending'].includes(kind)){
 const r=[0,0,.1,.7]
 api.depart(s,d,5,'moon',()=>r.shift(),now)
 assert.equal(s.starTrips.trip.uid,3)
 }
 const at=kind==='pending'?s.starTrips.trip.end+10:now
 const selected=s.selectedUid
 s.selectedUid=3
 const next=api.restore(JSON.stringify(s),at)
 const resolved=next.selectedUid
 assert.equal(api.selectDust(next,3),kind==='home')
 console.log(N,kind,'after action',selected,'restore requested 3 ->',resolved,'can directly pick',kind==='home')
}
