// WEB에 공개 79의 web 디렉터리를 지정한다. 모든 상태는 메모리에서만 사용한다.
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const load = name => import(pathToFileURL(resolve(process.env.WEB, name+'.mjs')))
const {createState,mergeDust}=await load('dust-engine')
const {DUSTS}=await load('dust-data')
const {syncCollection}=await load('collection-book')
const {journal}=await load('star-trips')
const {giveStarGift,giftStatus,preferredMaterial}=await load('star-gifts')
const {keepPostcard}=await load('dust-life')
const {postcardPassages}=await load('postcard-voices')
const now=Date.parse('2026-12-24T12:00:00+09:00')
const routes=['bookshelf','window','moonpath']
const bodies=routes.map(()=>new Map())
assert.equal(new Set(DUSTS.map(x=>x.id)).size,50)
for(const star of DUSTS){
  const s=createState(now)
  s.roomLevel=25
  s.dusts=[2,3].map(uid=>({...s.dusts[0],uid,id:star.id,xp:4,readStories:[0]}))
  s.selectedUid=2
  s.nextUid=4
  syncCollection(s)
  journal(s).stock=[4,4,4]
  assert.equal(giftStatus(s,3,now).known,false)
  assert.ok(giveStarGift(s,2,preferredMaterial(star.id),now).ok)
  assert.equal(giftStatus(s,2,now).done,true)
  assert.deepEqual(giftStatus(s,3,now),{eligible:true,known:true,done:false})
  routes.forEach((route,i)=>{
    const {postcard,isNew}=keepPostcard(s,s.dusts[0],route,now)
    assert.ok(isNew)
    assert.equal(postcard.id,star.id+':'+route)
    assert.equal(keepPostcard(s,s.dusts[1],route,now).isNew,false)
    const body=postcardPassages(star,postcard.text).body
    bodies[i].set(body,[...(bodies[i].get(body)||[]),star.name])
  })
  assert.ok(mergeDust(s,3,2,now).ok)
  assert.ok(giftStatus(s,3,now).done)
  assert.equal(s.starGifts.individuals[3].favoriteAt,now)
}
console.log('50종 통과 · 2에게만 선물 → 3도 취향 확인, 수령 이력은 2만 → 합치기 후 3에 당일 기록과 선호 선물 시각 승계')
routes.forEach((r,i)=>console.log(r,'· 같은 종 두 번째 엽서 중복 50/50 · 프로필 분리 후 서로 다른 본문',bodies[i].size))
for(const [i,groups] of bodies.entries()){
 const repeats=[...groups.values()].reduce((n,g)=>n+g.length*(g.length-1)/2,0)
 console.log(routes[i], '· 본문 동일',repeats,'/ 1225쌍')
 if(!i) for(const [body,g] of groups) console.log(g.join('·'),body.slice(0,22).trimEnd())
}
