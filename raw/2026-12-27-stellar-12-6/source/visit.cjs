// 12-3의 저장과 이야기 진행을 그대로 쓰고, 보관한 친구의 카드로 이동한다.
module.exports=(js,welcome,html)=>{
js=js.replace('if(dust.stored)go(\'storage\');','if(dust.stored)revisit();')
.replace('finishVisit=startWelcome({',`function revisit(){
 openStorage();
 const detail=document.querySelector('#storagePanel [data-detail-uid="'+dust.uid+'"]');
 const row=detail?.closest('.storage-card');
 if(!row)return;
 row.classList.add('just-met');
 detail.focus({preventScroll:true});
 row.scrollIntoView({block:'center',behavior:'instant'});
}
finishVisit=startWelcome({revisit,`)
welcome=welcome.replace('function startWelcome({state','function startWelcome({revisit,state')
.replace("const action=story?",`const find=names(dust)+t(' · 보관함에서 보기',' · Find in storage')
 const action=dust.stored&&!story?find:story?`)
.replace("if(dust.stored)layer.querySelector('.visit-next small').textContent=names(dust)+t(' · 보관함에서 쉬는 중',' · Resting in storage')",`if(dust.stored){
    const note=layer.querySelector('.visit-next small')
    if(story){
     const link=document.createElement('button')
     link.type='button'
     link.className='visit-find'
     link.textContent=find+' ›'
     link.onclick=()=>{stop();revisit()}
     note.replaceWith(link)
    }else note.remove()
   }`)
html=html.replace('</head>',`<style>
.visit-find{pointer-events:auto;color:var(--color-currency-gold);background:var(--color-surface);border:1px solid var(--color-outline);border-radius:var(--radius-pill);font-size:var(--text-body);padding:6px 14px;min-height:44px;overflow-wrap:anywhere}
.storage-card.just-met{outline:2px solid var(--color-currency-gold);outline-offset:-2px}
.sky-visit.settled:has(.visit-find) .visit-next{top:15%}
</style></head>`)
return {js,welcome,html}
}
