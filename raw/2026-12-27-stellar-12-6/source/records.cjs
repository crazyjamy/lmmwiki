const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process')
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'record126-'))
try{
cp.execFileSync('tar',['-xf','-','-C',tmp],{input:cp.execFileSync('git',['-C',path.resolve(__dirname,'../../../../dustgame'),'archive','62e290d','web'],{maxBuffer:64e6})})
const {createState,mergeDust,restore}=require(tmp+'/web/dust-engine.mjs')
const {defaultPreferences}=require(tmp+'/web/player-settings.mjs')
const {encodeSave,decodeSave,commitImport}=require(tmp+'/web/save-files.mjs')
const prefs=defaultPreferences(true)
const s=require('./sample.cjs')(createState())
const data=decodeSave(encodeSave(s,prefs))
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}
commitImport(storage,'test',data.state,data.preferences,encodeSave(createState(),prefs))
const next=restore(storage.getItem('test'))
assert.deepEqual(next.dusts.map(d=>d.firstHello),s.dusts.map(d=>d.firstHello))
const old=structuredClone(s);for(const d of old.dusts)delete d.firstHello
commitImport(storage,'test',decodeSave(encodeSave(old,prefs)).state,prefs,storage.getItem('test'))
assert.ok(!restore(storage.getItem('test')).dusts.some(d=>d.firstHello))
assert.ok(!createState().dusts[0].firstHello)
const m=createState()
m.dusts[0].firstHello={move:'hop',guest:null}
m.dusts.push({...m.dusts[0],uid:2,firstHello:{move:'spin',guest:{uid:1,id:'crumb',nickname:''}}})
m.nextUid=3
assert.ok(mergeDust(m,1,2).ok)
const merged=decodeSave(encodeSave(m,prefs)).state
assert.equal(merged.dusts.length,1);assert.equal(merged.dusts[0].firstHello.move,'hop')
console.log('PASS')
}finally{fs.rmSync(tmp,{recursive:true})}
