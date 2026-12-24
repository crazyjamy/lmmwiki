function finder(){
 const ids=home().map(d=>d.uid)
 show('다시 찾고 싶은 별','<input id="findtext" type="search" aria-label="별명, 종류, 놀이로 검색" placeholder="별명, 종류, 함께한 놀이">'+
 '<div class="segment">'+btn('any','전체')+btn('known','놀이 기억')+btn('away','외출·보관')+'</div>'+
 '<small id="count" role="status"></small><div id="results"></div>'+btn('book','모은 별과 새 별 만나기')+btn('back','보고 있던 별로','flat'))
 let filter='any'
 function update(){
 const query=q('#findtext').value.replace(/\s/g,'')
 const list=s.dusts.filter(d=>{
 const learned=play[mem(d).play]
 const text=[name(d),info(d).name,learned,mem(d).sky?'오리온자리':''].join(' ').replace(/\s/g,'')
 return text.includes(query)&&(filter==='any'||(filter==='known'?!!learned:!ids.includes(d.uid)))
 })
 for(const b of all('.segment button'))b.setAttribute('aria-pressed',String(b.id===filter))
 q('#count').textContent=list.length+'마리 · 선택한 별만 바뀌어요.'
 q('#results').innerHTML=(filter==='known'&&find(2)&&find(3)?btn('blind','이름을 가리고 다시 찾기','flat'):'')+(list.map(d=>item('pick'+d.uid,d,d.stored?'보관함 열기':!ids.includes(d.uid)?'탐험 수첩 열기':'Lv.'+M.level(d.xp))).join('')||box('일치하는 별이 없어요. 다른 이름이나 놀이로 찾아보세요.'))
 }
 q('#findtext').oninput=update
 for(const b of all('.segment button'))b.onclick=()=>{filter=b.id;update()}
 update()
}
let round=null
function trial(replay=false){
 if(![2,3].every(uid=>home().some(d=>d.uid===uid)))return message('움직임으로 다시 찾기','밤이와 달이가 모두 은하계에 있을 때 두 별을 비교할 수 있어요.',btn('findMore','별 찾기'))
 if(!replay){
 const ids=Math.random()<.5?[2,3]:[3,2]
 round={ids,target:Math.random()<.5?2:3,again:0}
 }else round.again++
 const {ids,target}=round
 show('움직임으로 다시 찾기','<p class="center"><b>'+name(find(target))+'</b>의 놀이를 기억하나요?</p>'+
 '<div class="twin">'+ids.map((id,i)=>'<article>'+big(find(id))+btn(i?'right':'left',i?'오른쪽':'왼쪽')+'</article>').join('')+'</div>'+
 '<p class="caption">구별하기 어렵다면 그대로 알려 주세요.<br>어느 쪽을 눌러도 보상과 기억은 그대로예요.</p>'+btn('unsure','잘 모르겠어요')+btn('again','동작 다시 보기','flat'))
 all('.twin .orbit').forEach((el,i)=>animate(find(ids[i]),mem(find(ids[i])).play,true,el))
}
function reveal(id){
 const {ids,target,again}=round,choice=id==='unsure'?0:ids[+(id==='right')]
 const same=mem(find(2)).play===mem(find(3)).play
 const text=same?'둘이 같은 놀이를 기억해요. 몸짓만으로는 구별하기 어려워요.':!choice?'두 별의 놀이를 다시 보세요.':choice===target?'기억해 냈어요.':name(find(choice))+'의 놀이였어요.'
 show('두 별의 기억',box('<p>'+text+'</p><small>다시 보기 '+again+'회 · 재화와 선택 변화 없음</small>')+ids.map((uid,i)=>item('pick'+uid,find(uid),(i?'오른쪽':'왼쪽')+' · 만나기')).join('')+btn('blind','다시 섞어 보기')+btn('back','보고 있던 별로','flat'))
}
