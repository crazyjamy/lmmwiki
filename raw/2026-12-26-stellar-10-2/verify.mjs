import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL,fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const sha='820ffaacd3f482afbd683ce6122fe230d67a1225'
const game=process.env.GAME||fileURLToPath(new URL('../../../dustgame/',import.meta.url))
const tmp=mkdtempSync(join(tmpdir(),'stellar102-'))
try{
 const src=execFileSync('git',['-C',game,'archive',sha,'web/*.mjs'],{maxBuffer:32e6})
 execFileSync('tar',['-xf','-','-C',tmp],{input:src})
 const load=name=>import(pathToFileURL(join(tmp,'web',name+'.mjs')))
 const [eng,book,trip,life,rec,files,prefs,data]=await Promise.all(['dust-engine','collection-book','star-trips','star-lifecycle','star-records','save-files','player-settings','dust-data'].map(load))
 const t=Date.parse('2026-12-26T00:00:00Z'),now=t+10000
 const json=JSON.stringify,restore=(s,at=now)=>eng.restore(json(s),at)
 const same=assert.deepEqual,ok=assert.ok
 let cases=0
 const pass=title=>console.log(++cases,'통과',title)
 console.log('대조 커밋',sha)
 function sample(){
  const s=eng.createState(t)
  for(const dt of [1000,4000]){
   ok(eng.mix(s,{},t+dt,()=>1.5/50).ok)
   ok(eng.finishMix(s,t+dt+1500))
  }
  same(s.dusts.map(d=>[d.uid,d.id,!!d.stored]),[[1,'crumb',false],[2,'soot',false],[3,'soot',true]])
  return s
 }
 const initial=sample(),settings=prefs.defaultPreferences()
 const v3=files.encodeSave(initial,settings,now)
 for(const raw of [json(initial),json({...JSON.parse(v3),schemaVersion:2}),v3]){
  const {state:s}=files.decodeSave(raw,now)
  same(s.dusts.map(d=>d.uid),[1,2,3]);same(s.nextUid,4);ok(s.dusts[2].stored)
 }
 pass('일반 JSON과 내보내기 2·3 형식에서 세 번호와 보관 위치 유지')
 const old=sample();delete old.farewellVersion;delete old.departedStars;delete old.dusts[1].readStories
 const mem=new Map(),storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)}
 ok(files.preserveFarewellMigration(storage,json(old)))
 ok(!files.preserveFarewellMigration(storage,json({...old,gold:700})))
 same(mem.get(files.MIGRATION_BACKUP_KEY),json(old))
 const migrated=restore(old);same(migrated.farewellVersion,2);ok(migrated.dusts[1].unknownStoryHistory)
 pass('배웅 버전 없는 예시의 최초 원문 백업 유지와 읽은 이력 미상 처리')
 const bad=sample();bad.dusts[2].uid=2
 assert.throws(()=>restore(bad),/invalid dusts/)
 assert.throws(()=>files.decodeSave(json({...JSON.parse(v3),schemaVersion:4}),now))
 pass('중복 번호와 지원하지 않는 파일 형식 거부')
 const a=sample();a.selectedUid=3
 same(restore(a).selectedUid,1)
 ok(eng.swapStoredDust(a,3,2,now).ok);same(restore(a).selectedUid,3)
 same(restore(a).dusts.filter(d=>d.stored).map(d=>d.uid),[2])
 pass('보관 중인 선택은 첫 재실 친구로 복귀, 교대 뒤 선택은 새 방 친구')
 const b=sample();ok(book.targetDust(b));same(b.collectionBook.target,null)
 ok(book.setCollectionTarget(b,'pink'));same(restore(b).collectionBook.target,'pink')
 ok(eng.mix(b,{},now,()=>2.5/50).ok);same(eng.finishMix(b,now+2000).dust.id,'pink')
 same(restore(b,now+2000).collectionBook.target,'pink')
 pass('자동 추천과 직접 목표 구분, 탄생 엔진으로 목표 종 발견 후 목표 유지')
 const c=sample(),pet=c.dusts[1];c.selectedUid=2
 ok(trip.depart(c,pet,eng.level(pet.xp),data.DUSTS.find(x=>x.id===pet.id).essence,()=>0,now))
 const out=restore(c,now+1),end=out.starTrips.trip.end+1
 same(out.selectedUid,1);same(out.starTrips.trip.uid,2);ok(!trip.collectTrip(out,now+1))
 pass('탐험 중인 친구를 방의 선택에서 제외하고 출발 번호 유지, 조기 수령 거부')
 const ready=restore(out,end);ok(trip.collectTrip(ready,end,()=>.9))
 same(ready.selectedUid,1);same(ready.starTrips.trip,null)
 same(ready.expeditionHistory.length,1);same(ready.expeditionHistory[0].dustId,'soot')
 ok(!Object.hasOwn(ready.expeditionHistory[0],'uid'))
 const paid=restore(ready,end+1),before=json(paid)
 ok(!trip.collectTrip(paid,end+2));same(json(paid),before)
 pass('귀환 한 건 수령 후 선택 유지, 내역에 개별 번호 없음, 복원 뒤 재수령 차단')
 const m=sample();ok(eng.swapStoredDust(m,3,1,now).ok)
 m.dusts[2].xp=2;m.dusts[2].readStories=[0];m.life.requests[3]=1
 const merged=eng.mergeDust(m,2,3,now);ok(merged.ok)
 const next=restore(m)
 same(next.selectedUid,2);ok(!next.dusts.some(d=>d.uid===3));same(next.life.requests[2],1)
 same(next.dusts.find(d=>d.uid===2).readStories,[0]);same(next.nextUid,4)
 pass('합치기 후 #2에 읽은 편과 부탁 이력 승계, #3 제거, 다음 번호 4')
 const d=sample(),star=d.dusts[1];star.xp=10;star.readStories=[0,1,2,3,4]
 book.setCollectionTarget(d,star.id);d.selectedUid=2
 ok(life.completeObservation(d,2,rec.readableRecords(d,star),now))
 const seen=restore(d);same(seen.collectionBook.target,null);same(seen.selectedUid,2)
 same(seen.finalObservations.soot.oldUid,2);same(seen.finalObservations.soot.newUid,2)
 ok(life.remainingCompanion(seen,seen.dusts[2]))
 pass('관측은 #2를 유지하고 해당 목표 해제, 같은 종 #3의 성장 가능')
 ok(life.completeCompanionFarewell(seen,2,rec.readableRecords(seen,seen.dusts[1]),now))
 const away=restore(seen);same(away.selectedUid,1);same(away.departedStars[2].star.uid,2)
 ok(eng.takeOutDust(away,3,now).ok);const full=json(away)
 ok(!life.inviteStar(away,2,now).ok);same(json(away),full)
 ok(eng.storeDust(away,3,now).ok);ok(life.inviteStar(away,2,now).ok)
 const invited=restore(away);same(invited.selectedUid,2);ok(!invited.departedStars[2])
 pass('배웅 후 선택 복귀, 만석 초대 무변경, 한 자리 확보 후 같은 번호 재초대')
 for(const failAt of [1,2,3]){
  const map=new Map([['game','old'],[prefs.PREFS_KEY,'settings'],[prefs.BACKUP_KEY,'backup']]),prior=new Map(map)
  let i=0
  const store={getItem:k=>map.get(k)??null,setItem(k,v){if(++i===failAt)throw Error('중단');map.set(k,v)},removeItem:k=>map.delete(k)}
  assert.throws(()=>files.commitImport(store,'game',initial,settings,'new backup'),/중단/);same(map,prior)
 }
 pass('불러오기 중 1·2·3번째 쓰기 한 번 실패 시 게임·설정·백업 원복')
 const concurrent=structuredClone(initial);concurrent.life.lastSeen+=100
 ok(!files.hasConcurrentProgress(concurrent,initial,initial))
 concurrent.collectionBook.target='pink';ok(files.hasConcurrentProgress(concurrent,initial,initial))
 pass('최근 접속 시각만 바뀐 경우와 다른 탭의 목표 변경 구분')
 const legacy=structuredClone(d)
 delete legacy.farewellVersion;delete legacy.departedStars
 const archive=legacy.finalObservations.soot
 delete archive.kind;archive.newUid=3;archive.nickname='먼저 온 별'
 legacy.dusts=legacy.dusts.filter(x=>x.uid!==2)
 Object.assign(legacy.dusts[1],{xp:10,readStories:[0,1,2,3,4],nickname:'나중에 온 별'})
 const upgraded=restore(legacy)
 same(upgraded.departedStars[2].star.nickname,'먼저 온 별')
 same(upgraded.dusts.find(x=>x.uid===3).nickname,'나중에 온 별')
 const again=restore(upgraded)
 same(again.departedStars[2].star.uid,2);same(again.finalObservations.soot.newUid,3)
 pass('구형 배웅 기록의 이전 #2와 후속 #3을 두 번 복원해도 별개로 유지')
 const other=sample();other.dusts[1].nickname='다른 은하계'
 const incoming=files.decodeSave(files.encodeSave(other,settings,now),now).state
 same(incoming.dusts[1].uid,initial.dusts[1].uid);same(incoming.dusts[1].id,initial.dusts[1].id)
 assert.notEqual(incoming.dusts[1].nickname,initial.dusts[1].nickname)
 pass('독립 저장 두 개에서 같은 종·같은 번호가 서로 다른 친구를 나타낼 수 있음')
 console.log('총',cases,'개 검사 통과')
}finally{rmSync(tmp,{recursive:true,force:true})}
