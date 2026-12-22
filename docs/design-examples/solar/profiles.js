// 재질의 대표 별, 빛이 번지는 방식, 색 이름, 보조색, 반사색, 기쁨의 강조색.
// 앞선 여섯 종의 색은 3-10 통합안에서 읽는다.
(()=>{
  const proposals={
    crumb:['crumb','확산'],soot:['soot','윤곽'],pink:['pink','맥동'],
    mint:['mint','반짝임'],dew:['dew','집중'],night:['night','물결'],
    puff:['pink','확산','구름 하늘','#b2a0ff','#fff1db','#ff9866'],
    violet:['soot','맥동','졸린 제비꽃','#8675bf','#eddfff','#ffce7f'],
    star:['mint','반짝임','살구별','#ff9378','#fff7c4','#83ccff'],
    milk:['pink','집중','우유 크림','#edbd9c','#fffaea','#a588ff'],
    toast:['crumb','맥동','구운 캐러멜','#f68a56','#ffeda8','#6fded6'],
    sprout:['dew','집중','새싹 이슬','#78ce9f','#fffdb7','#ff8fb6'],
    moss:['soot','윤곽','이끼 그늘','#589c86','#dafab4','#ffbb8a'],
    cloud:['pink','확산','새벽 구름','#97cfe6','#fffbeb','#ff9ec1'],
    peach:['pink','맥동','복숭아 꽃잎','#ff859d','#fff4c9','#73deda'],
    coral:['crumb','맥동','붉은 잔열','#f86a60','#ffe9a2','#64dfea'],
    clover:['dew','반짝임','네 잎 연두','#7edb80','#f5ffca','#ff82b4'],
    snow:['mint','윤곽','눈밭 그림자','#9eabff','#edffff','#ffb578'],
    tangerine:['crumb','확산','귤빛 중심','#ff8b4b','#fff1a2','#9a89ff'],
    opal:['night','반짝임','백색 간섭광','#8ddbdc','#fff4fc','#ff9c6b'],
    linen:['soot','윤곽','모래 안개','#bb926b','#fff2cd','#83b6ff'],
    cookie:['mint','물결','호박색 고리','#e28c57','#fff2be','#7cdbea'],
    puddle:['dew','물결','은하의 물빛','#7198f5','#d4ffff','#ff9d8a'],
    breeze:['mint','물결','옅은 새잎','#7bcdc3','#fcffbc','#ff89ac'],
    honey:['crumb','집중','금빛 꿀','#edaa35','#fff6b8','#9680f2'],
    ash:['soot','맥동','잿빛 핵','#6e7aaf','#d1eeff','#ffb066'],
    bubble:['dew','확산','비눗방울','#77c8eb','#e8ffdb','#ff91b6'],
    petal:['pink','확산','장미 안개','#ea83ab','#fff0e5','#7bdfc2'],
    sesame:['soot','반짝임','검은 깨','#807692','#f3ddc4','#86ecdb'],
    cocoa:['soot','집중','코코아 얼음','#a77776','#fff3df','#76dacf'],
    lemon:['crumb','확산','레몬 햇살','#ffc85d','#ffffc3','#aa85ff'],
    lavender:['night','물결','라벤더 고리','#9b8cea','#f9dbff','#ffdb71'],
    seafoam:['dew','물결','바다 거품','#5bcbb8','#e5fff5','#ff967c'],
    chestnut:['soot','윤곽','밤색 자갈','#bd774b','#ffe6b0','#74c7ff'],
    lily:['mint','집중','백합 속빛','#c9d794','#fffdee','#c78cff'],
    butterfly:['night','맥동','보랏빛 날개','#9e8ce9','#ffd5ed','#ffdc78'],
    sugar:['mint','윤곽','얼음 설탕','#abccea','#ffffff','#ffa68f'],
    mushroom:['pink','맥동','갈색 포자','#d18a75','#ffe8ba','#7cd8dd'],
    aurora:['night','물결','오로라 장막','#79d8cc','#eedaff','#ff85be'],
    comet:['dew','집중','혜성 꼬리','#639bf9','#dffffc','#ffc07d'],
    lullaby:['night','맥동','청보라 박동','#7261bc','#bdefff','#ffae7d'],
    ripple:['dew','물결','잔잔한 파문','#6ab7d9','#eefff3','#ff9868'],
    flame:['crumb','확산','살구 불꽃','#ff715d','#fff2a2','#65cffa'],
    pearl:['mint','반짝임','새벽 진주','#ecaabd','#fff4e8','#75e6d4'],
    dandelion:['pink','반짝임','민들레 씨앗','#eeca73','#fffddd','#9395ff'],
    mist:['soot','윤곽','청록 밤안개','#353c68','#9ce7df','#ffa165'],
    ribbon:['pink','물결','장밋빛 리본','#f37e9a','#ffeac9','#70d6d5'],
    acorn:['crumb','집중','도토리 껍질','#bf704b','#ffe1a5','#79c8fc'],
    echo:['night','맥동','연보라 메아리','#8978d8','#dbfdff','#ffb760'],
    rainbow:['night','반짝임','살구 프리즘','#94ccff','#fff7c9','#ee84ff']
  };
  const materials={
    crumb:[29,80,72,68,24,48,'넓고 부드러운 반사'],
    soot:[42,72,85,8,52,42,'가장자리의 낮은 광택'],
    pink:[70,75,78,25,17,60,'넓게 번지는 밝은 면'],
    mint:[32,84,70,72,14,34,'작고 또렷한 반사'],
    dew:[64,76,69,50,7,32,'끝에 맺힌 빛'],
    night:[28,66,65,91,48,55,'두 색이 교차하는 반사']
  };
  const glows={확산:[50,52,60],윤곽:[4,68,38],맥동:[30,71,37],반짝임:[79,23,23],집중:[50,8,30],물결:[70,92,48]};
  const faces={wink:'윙크',sleep:'졸린 표정',content:'편안한 표정',joy:'기쁨',blush:'수줍은 표정'};
  const rows=starProfileData.map(s=>{
    const [material,type,label,tone,shine,accent]=proposals[s.id];
    const [x,y,r,a,b,c,finish]=materials[material];
    const known=starPalette.blends[s.id];
    const [eye,form,duration]=window.youngFeatures(s.id,s.face);
    const young=youngStars.stars.find(v=>v.id===s.id);
    if(young.name!==s.name||young.face!==s.face)throw Error('어린 별 정보 확인 필요 '+s.id);
    const [cx,cy,cr]=glows[type];
    const stops=known?[...known[2],known[3]]:[
      [tone,x,y,r,.73],[s.color,76,64,67,.53],[shine,a,b,c,material==='soot'?.49:.86],[accent,cx,cy,cr,.87]
    ];
    return {...s,young,eye,form,duration,stops,finish,type,material:starMaterials[material].label,
      label:known?known[0]:label,reference:!!known};
  });
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  for(const host of document.querySelectorAll('star-profiles')){
    const root=host.attachShadow({mode:'open'}),one=q=>root.querySelector(q);
    const filters={mood:'성격',material:'재질',type:'발광',eye:'눈'};
    root.innerHTML=`<style>
      :host{display:block;container-type:inline-size;color:#edf4ff;font:14px/1.5 system-ui,sans-serif}
      *{box-sizing:border-box}
      .filters,.row,.nav,.swatches{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      button,input,select{font:inherit;color:inherit;background:#222d40;border:1px solid #465877;border-radius:10px;min-height:44px;padding:6px 10px;min-width:0}
      input{flex:2 1 148px}select{flex:1 1 103px;padding:4px}
      input::placeholder{color:#bac7de}
      button,select{cursor:pointer}button:disabled{opacity:.4;cursor:default}
      button[aria-pressed=true]{background:#b8dfff;color:#112440}
      :focus-visible{outline:2px solid #b8dfff;outline-offset:1px}
      .row{justify-content:space-between;margin:10px 0}
      .card{border-radius:18px;background:radial-gradient(ellipse at 18% 100%,#393159,transparent 68%),#101a2e;border:1px solid #364665;padding:16px}
      .main,.art{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:12px}
      .art{gap:0;text-align:center;color:#b9cbe6;font-size:12px}
      .art button{padding:0;background:none;border:0}
      svg{width:100%;display:block;overflow:visible;max-width:182px;margin:auto}
      strong{font-size:21px}small,output,.note{color:#b9cce7;font-size:13px}
      h4{font-size:13px;color:#a8d5ff;margin:0 0 6px}p{margin:4px 0;word-break:keep-all}
      .proposal{border-top:1px solid #394964;margin-top:12px;padding-top:12px}
      .swatches{font-size:12px;margin:10px 0}
      i{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;border:1px solid #ffffff42;margin-right:4px}
      .nav button{flex:1}
      .list{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:6px;margin-top:12px}
      .list button{padding:7px 2px;font-size:13px}
      .list span{display:block;font-size:11px;opacity:.85;margin-top:3px}
      .empty{padding:20px;text-align:center}
      @container(max-width:635px){.main{grid-template-columns:1fr}.card{padding:12px}.nav button{font-size:13px}.filters input{flex-basis:100%}.filters select{flex-basis:42%}}
    </style>
    <div class="filters"><input type="search" placeholder="별 이름 또는 색 검색" aria-label="별 이름 또는 색 검색">
    ${Object.entries(filters).map(([key,label])=>`<select aria-label="${label}" data-key="${key}"><option value="">모든 ${label}</option>${[...new Set(rows.map(v=>v[key]))].map(v=>'<option>'+v+'</option>').join('')}</select>`).join('')}</div>
    <div class="row"><output aria-live="polite"></output><button class="clear">전체 보기</button></div>
    <div class="card"></div><div class="list"></div>`;
    const card=one('.card'),list=one('.list'),search=one('input'),selects=[...root.querySelectorAll('select')];
    let selected=rows[0],filtered=rows,frame=0,draw;
    function stop(){cancelAnimationFrame(frame);frame=0;draw?.(0,0)}
    const swatch=c=>`<span><i style="background:${c}"></i>${c.toUpperCase()}</span>`;
    function show(s){
      stop();selected=s;
      const index=filtered.indexOf(s);
      for(const b of list.children)b.setAttribute('aria-pressed',String(b.value===s.id));
      card.innerHTML=`<div class="row"><strong>${s.name}</strong><small>${s.reference?'3-11 비교 6종':'3-12 신규 제안'} · ${index+1}/${filtered.length}</small></div>
      <div class="main"><div class="art"><button class="portrait" aria-label="${s.name} 기쁨 보기">Lv.2 제안</button><div>Lv.5 원화${s.art}</div></div>
      <div><h4>게임 설정</h4><p>${s.mood} · ${faces[s.face]}</p><p>${s.action}</p><div class="swatches">기본색 ${swatch(s.color)}</div>
      <div class="proposal"><h4>디자인 제안</h4><p>${s.form} · ${s.eye} · ${s.material} · ${s.type}형</p>
      <p>${s.label} · 기쁨 ${s.duration/1000}초</p>
      <div class="swatches">${s.stops.map(([c],i)=>(i===3?'기쁨 ':'')+swatch(c)).join(' ')}</div>
      <p class="note">${s.finish} · ${s.type}형은 성장 후 발광 후보예요.</p></div></div></div>
      <div class="nav"><button class="prev">이전</button><button class="play">기쁨 보기</button><button class="next">다음</button></div>`;
      const actor=youngPortrait(s.young,2,false,'profile-');
      actor.svg.setAttribute('viewBox','16 16 68 68');
      const wash=starPalette.addWash(actor.svg,'profile-',s.stops);
      wash.setAttribute('opacity',.75);
      const accent=wash.querySelector('.accent'),portrait=one('.portrait');
      portrait.append(actor.svg);
      draw=(t,pulse)=>{actor.draw(t);accent.setAttribute('opacity',pulse)};
      draw(0,0);
      const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
      function react(){
        if(reduced.matches){
          const value=Number(accent.getAttribute('opacity'))?0:1;
          draw(value,value);one('.play').textContent=value?'기본 보기':'기쁨 보기';return;
        }
        stop();let first;
        function tick(now){
          first??=now;
          const t=(now-first)/s.duration;
          draw(ease(t/.33)-ease((t-.65)/.35),ease((t-.2)/.19)-ease((t-.5)/.26));
          if(t<1)frame=requestAnimationFrame(tick);
        }
        frame=requestAnimationFrame(tick);
      }
      portrait.onpointerenter=e=>{if(e.pointerType==='mouse'&&!reduced.matches)react()};
      portrait.onclick=one('.play').onclick=react;
      for(const [q,step] of [['.prev',-1],['.next',1]]){
        one(q).disabled=filtered.length===1;
        one(q).onclick=()=>{show(filtered[(index+step+filtered.length)%filtered.length]);one(q).focus({preventScroll:true})};
      }
    }
    function filter(){
      stop();draw=null;
      const q=search.value.trim().toLowerCase();
      filtered=rows.filter(s=>selects.every(f=>!f.value||s[f.dataset.key]===f.value)&&
        [s.id,s.name,s.label,s.color,...s.stops.map(v=>v[0])].some(v=>v.toLowerCase().includes(q)));
      one('output').textContent='별 '+filtered.length+' / '+rows.length+'종';
      list.replaceChildren();
      if(!filtered.length){card.innerHTML='<p class="empty">조건에 맞는 별이 없어요. 전체 보기로 돌아가세요.</p>';return}
      for(const s of filtered){
        const btn=document.createElement('button');
        btn.value=s.id;btn.innerHTML=`<i style="background:${s.color}"></i>${s.name}<span>${s.material} · ${s.type}</span>`;
        btn.onclick=()=>{show(s);card.scrollIntoView({block:'nearest',behavior:'instant'})};
        list.append(btn);
      }
      show(filtered.includes(selected)?selected:filtered[0]);
    }
    one('.clear').onclick=()=>{search.value='';selects.forEach(f=>f.value='');filter()};
    search.oninput=filter;
    selects.forEach(f=>f.onchange=filter);
    reduced.addEventListener('change',()=>{if(filtered.length)show(selected)});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
    filter();
  }
})();
