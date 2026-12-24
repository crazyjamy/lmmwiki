import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const load=name=>import(pathToFileURL(resolve(process.env.WEB,name+'.mjs')))
const {createState,pet,mergeDust,storeDust}=await load('dust-engine')
const {DUSTS}=await load('dust-data')
const {syncCollection}=await load('collection-book')
const now=Date.parse('2026-12-24T12:00:00+09:00')
for(const {id} of DUSTS){
 const s=createState(now)
 s.roomLevel=25
 s.dusts=[2,3].map(uid=>({...s.dusts[0],uid,id,xp:4,nickname:'',readStories:[0]}))
 s.selectedUid=2;s.nextUid=4;syncCollection(s)
 const copy=structuredClone(s)
 assert.ok(storeDust(copy,2,now).ok)
 assert.equal(copy.selectedUid,3)
 assert.ok(pet(s,now,2).ok)
 const day=s.dusts[0].petDay
 assert.ok(day>0&&day!==s.dusts[1].petDay)
 assert.ok(mergeDust(s,3,2,now).ok)
 assert.equal(s.dusts[0].uid,3)
 assert.equal(s.dusts[0].petDay,day)
}
console.log(DUSTS.length+'종 통과 · 2번만 쓰다듬고 3번을 남겨 합치면 3번이 해당 날짜를 승계. 별도 복사본에서 2번을 보관하면 3번 자동 선택.')
