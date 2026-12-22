// 3-10의 개선 얼굴을 양쪽에 쓰고, 몸 위에 얹는 색만 비교한다.
(()=>{
  const recipes=[
    ['crumb','솔라','살구와 꿀빛','금빛 중심을 살리고 아래쪽에 살구색을 번지게 해요.',
      [['#ff935b',27,86,67,.86],['#ffdc39',83,47,58,.72],['#fffdd0',27,23,48,.85]]],
    ['pink','로제타','복숭아와 라일락','분홍색 주위에 보랏빛을 섞어 꽃잎처럼 보여요.',
      [['#ffad81',19,29,61,.79],['#a47aff',84,78,60,.8],['#ff77ab',33,87,55,.69]]],
    ['soot','움브라','보랏빛 반사','흰 눈 주위는 어둡게 두고 왼쪽에만 빛을 모아요.',
      [['#20194e',55,43,59,.83],['#bd94ff',1,55,39,.97],['#787aff',29,98,37,.83]]],
    ['dew','셀레네','물빛 반사','물방울 아래에 하늘빛을 모으고 끝에 옅은 온기를 남겨요.',
      [['#62d7ff',30,84,63,.83],['#797bed',81,64,55,.63],['#fff3bf',51,10,39,.85]]],
    ['mint','루나','민트와 옅은 장밋빛','민트색을 넓게 남기고 오른쪽 끝에만 분홍빛을 더해요.',
      [['#6de6d2',29,58,68,.77],['#89bbff',57,96,47,.71],['#ff9dbc',97,47,36,.86]]],
    ['night','해왕성','남빛과 산호색','푸른 물결이 중심이에요. 산호색은 아래 모서리에만 살짝 남겨요.',
      [['#25235c',48,40,70,.91],['#497dff',81,32,52,.87],['#ff986f',31,94,32,.72]]]
  ];
  const methods=['넓게 번지는 색','한쪽에 맺히는 빛','작은 보색 포인트'];
  for(const host of document.querySelectorAll('star-palette')){
    const root=host.attachShadow({mode:'open'});
    root.innerHTML=`<style>
      :host{display:block;font:14px/1.5 system-ui,sans-serif;color:#eff5ff;container-type:inline-size}
      *{box-sizing:border-box}
      .controls,.levels,label{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .controls{justify-content:space-between;margin-bottom:12px}
      button{background:#232d40;color:inherit;font:inherit;border:1px solid #485675;border-radius:11px;min-height:44px;padding:6px 13px;cursor:pointer}
      button[aria-pressed=true]{background:#b9dcff;color:#16223c}
      input{accent-color:#b9dcff;height:32px;margin:0;cursor:pointer}
      input[type=checkbox]{width:18px}
      output{width:42px;font-variant-numeric:tabular-nums;color:#b9dcff}
      .cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
      article{border:1px solid #33405c;background:radial-gradient(ellipse at 60% 110%,#292846,transparent 80%),#10182c;padding:14px;border-radius:18px}
      h3{font-size:14px;margin:0 0 9px;color:#b9dcff;font-weight:500}
      header{display:flex;align-items:center;gap:6px}
      strong{margin-right:auto;font-size:16px}
      i{width:13px;height:13px;border-radius:50%}
      .pair{display:grid;grid-template-columns:1fr 1fr;text-align:center;color:#bfd2e8;font-size:12px}
      svg{width:100%;display:block;max-width:178px;overflow:visible;margin:auto}
      p{color:#c6d3e8;font-size:13px;word-break:keep-all;margin:10px 0 0}
      @container(max-width:560px){.cards{grid-template-columns:1fr}.controls label:last-child{width:100%}input[type=range]{flex:1;min-width:60px}}
    </style>
    <div class="controls"><div class="levels"><button value="1">Lv.1</button><button value="2">Lv.2</button></div>
    <label><input type="checkbox">웃는 눈</label>
    <label>혼합 강도<input type="range" value="75" min="0" max="100" step="5"><output></output></label></div>
    <div class="cards"></div>`;
    const cards=root.querySelector('.cards'),range=root.querySelector('[type=range]'),smile=root.querySelector('[type=checkbox]');
    function paint(){
      root.querySelector('output').textContent=range.value+'%';
      for(const layer of cards.querySelectorAll('.wash'))layer.setAttribute('opacity',range.value/100);
    }
    let level=2;
    function build(){
      for(const b of root.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.value===level));
      cards.replaceChildren();
      recipes.forEach(([id,name,title,note,stops],i)=>{
        const article=document.createElement('article'),star=youngStars.stars.find(s=>s.id===id);
        article.innerHTML=`<h3>0${1+Math.floor(i/2)}　${methods[Math.floor(i/2)]}</h3>
          <header><strong>${name}</strong>${stops.map(([c])=>`<i style="background:${c}" title="${c}"></i>`).join('')}</header>
          <div class="pair"><div>3-10 기준</div><div>${title}</div></div><p>${note}</p>`;
        for(const [index,slot] of article.querySelectorAll('.pair div').entries()){
          const prefix='palette-'+id+'-'+index+'-';
          const a=window.youngPortrait(star,level,false,prefix);
          a.draw(smile.checked?1:0);
          const svg=a.svg;
          svg.setAttribute('viewBox','16 16 68 68');
          if(index){
            const body=svg.querySelector('.body'),surface=body.firstElementChild;
            const group=document.createElementNS(svg.namespaceURI,'g');
            group.setAttribute('class','wash');
            // 색을 얼굴과 기존 반사광 아래에 두고 원화의 윤곽으로 자른다.
            body.querySelector('path[stroke]').before(group);
            stops.forEach(([c,x,y,r,opacity],j)=>{
              const uid=prefix+j;
              svg.querySelector('defs').insertAdjacentHTML('beforeend',`<radialGradient id="${uid}" cx="${x}%" cy="${y}%" r="${r}%">
                <stop stop-color="${c}" stop-opacity="${opacity}"/><stop offset=".45" stop-color="${c}" stop-opacity="${opacity*.64}"/>
                <stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);
              const path=surface.cloneNode(false);
              path.setAttribute('fill','url(#'+uid+')');group.append(path);
            });
          }
          slot.append(svg);
        }
        cards.append(article);
      });
      paint();
    }
    range.oninput=paint;smile.onchange=build;
    for(const b of root.querySelectorAll('button'))b.onclick=()=>{level=+b.value;build()};
    build();
  }
})();
