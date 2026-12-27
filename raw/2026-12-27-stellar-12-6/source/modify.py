from pathlib import Path
p=Path('pack.cjs')
s=p.read_text().replace("key='stellar.12.6.'","key=location.hash==='#20'?'stellar.12.6.demo.':'stellar.12.6.'")
s=s.replace("const entry=",'''const sample=require('./sample.cjs')
js=js.replace("let state,activeScene",()=>`if(location.hash==='#20'&&!gameStorage().getItem(KEY)){
 const ids=${JSON.stringify(sample.ids)}
 const demo=(${sample.toString()})(createState())
 syncCollection(demo)
 gameStorage().setItem(KEY,JSON.stringify(demo))
}
let state,activeScene`)
const entry=''')
p.write_text(s)
p=Path('hello.cjs')
s=p.read_text()
s=s[:s.index('const key=')]+'''function read(d){
 const h=d.firstHello
 if(!h||!kinds.includes(h.move))return {}
 const g=h.guest
 return {move:h.move,guest:g&&Number.isSafeInteger(g.uid)&&g.uid>0&&typeof g.id==='string'&&typeof g.nickname==='string'?g:null}
}
'''+s[s.index('export function welcomeMove(d)'):]
s=s.replace("try{window.demo114.setItem(key(d),JSON.stringify({move,guest:guest?{id:guest.id,uid:guest.uid,nickname:guest.nickname||''}:null}))}catch{}","d.firstHello={move,guest:guest?{id:guest.id,uid:guest.uid,nickname:guest.nickname||''}:null}")
s=s.replace("js=inject(js,'import {startWelcome}'", """js=inject(js,'const writing=save();\\n welcomeNewStar(result.dust,firstDiscovery);','let writing;try{welcomeNewStar(result.dust,firstDiscovery)}finally{writing=save()}')
js=inject(js,'import {startWelcome}'""")
s=s[:s.index(' return \'<button type="button" class="hello-again"')]+''' return '<button class="hello-again" type="button" data-hello="'+d.uid+'" aria-label="'+esc('#'+d.uid+' '+dustName(d)+' · '+label+' '+tripCopy('인사 다시 보기','replay greeting'))+'">'+dustPortrait(d,journeyComplete(d))+'<small>'+label+' ↻</small></button>'
}
document.addEventListener('input',e=>{
 if(e.target.id!=='findStar')return
 const q=e.target.value.toLocaleLowerCase().trim()
 let count=0
 for(const row of document.querySelectorAll('#storagePanel .storage-card')){
  const b=row.querySelector('[data-hello]')
  if(!b)continue
  const ok=/^#?\\\\d+$/.test(q)?b.dataset.hello===q.replace('#',''):row.dataset.lookup.includes(q)
  row.hidden=!ok
  if(ok)count++
 }
 document.querySelector('#starHits').textContent=count?tripCopy(count+'마리',count+' found'):tripCopy('찾는 별이 없어요','No matches')
})
'''+s[s.index("document.addEventListener('click'"):]
s=s.replace("button.closest('.storage-card').firstElementChild","button.firstElementChild").replace("button.textContent=moveLabel","button.lastElementChild.textContent=moveLabel").replace("+' '+tripCopy('인사','greeting')+' ↻'","+' ↻'")
s=s[:s.index("js=inject(js,' / 5")]+'''js=inject(js,'${pairShelf()}${all.length?', '${pairShelf()}${all.length>=5?\`<div class="star-search"><input type="search" id="findStar" aria-label="보관한 별 찾기" placeholder="${tripCopy("이름 · 별명 · 번호 · 인사","Name · number · greeting")}"><output id="starHits" for="findStar">${tripCopy(all.length+"마리",all.length+" found")}</output></div>\`:""}${all.length?')
js=inject(js,'<article class="storage-card" data-card-surface="row">${dustPortrait(d,journeyComplete(d))}', '<article class="storage-card" data-card-surface="row" data-lookup="${esc([getDust(d.id).name,displayCopy(getDust(d.id).name),dustName(d),moveLabel(d,tripCopy)].join(" ").toLocaleLowerCase())}">${firstHello(d)}')
'''+s[s.index("js=inject(js,'<div class="):]
s=s[:s.index('.storage-card .hello-again')]+'''#main #storagePanel .storage-row-group>.storage-card[hidden]{display:none}
#main #storagePanel .storage-row-group>.storage-card>.hello-again{height:auto;min-height:64px;padding:0;border:0;background:none;display:grid;justify-items:center;align-content:center;color:var(--color-currency-gold)}
.hello-again .dust-art{width:46px;height:46px}
.hello-again small{font-size:12px;white-space:nowrap}
.star-search{display:flex;align-items:center;gap:8px}
.star-search input{flex:1;min-width:0;width:100%;padding:10px 14px;font:inherit;border:1px solid var(--color-outline);background:var(--color-surface);color:inherit;border-radius:22px;min-height:44px}
.star-search input::placeholder{color:var(--color-text-secondary)}
.star-search output{font-size:13px;max-width:70px}
.storage-card.just-met{border-radius:14px}
#main #storagePanel .storage-card.just-met{outline-offset:4px}
#storagePanel .storage-card h2{overflow-wrap:anywhere}
'''+s[s.index('</style></head>'):]
p.write_text(s)
