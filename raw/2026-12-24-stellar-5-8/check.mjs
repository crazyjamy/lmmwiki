import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const load=name=>import(pathToFileURL(resolve(process.env.WEB,name+'.mjs')))
const {createState,storeDust,takeOutDust}=await load('dust-engine')
const {renameDust}=await load('dust-character')
const {DUSTS}=await load('dust-data')
const {syncCollection}=await load('collection-book')
const now=Date.parse('2026-12-24T12:00:00+09:00')
for(const {id} of DUSTS){
 const s=createState(now)
 s.roomLevel=25
 s.dusts=[2,3].map(uid=>({...s.dusts[0],uid,id,xp:8,nickname:'',readStories:[0]}))
 s.selectedUid=2;s.nextUid=4;syncCollection(s)
 assert.ok(renameDust(s,2,'달잠').ok)
 assert.ok(renameDust(s,3,'달잠').ok)
 assert.ok(!renameDust(s,2,'별'.repeat(13)).ok)
 assert.ok(renameDust(s,3,'구름이').ok)
 assert.ok(storeDust(s,2,now).ok)
 assert.equal(s.selectedUid,3)
 assert.ok(takeOutDust(s,2,now+5000).ok)
 assert.equal(s.selectedUid,2)
 assert.deepEqual(s.dusts.map(d=>d.nickname),['달잠','구름이'])
}
console.log(DUSTS.length+'종 통과 · Lv.5 별명 중복 허용, 13자 거부, 보관·복귀 후 두 별의 별명과 선택 확인')
