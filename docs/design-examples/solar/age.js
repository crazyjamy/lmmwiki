// 어린 별은 한 번의 몸 변환에 눈과 자세를 맞춘다. 이동량은 65.52px 시안 기준이다.
window.ageResponse=(model,level,uid,smooth,density,mood)=>{
  const id=model.id,star=youngStars.stars.find(s=>s.id===id);
  const limit=[0,2,3,5,7][level]*100/65.52;
  const angle=[0,3,5,8,11][level];
  const amount=[0,.25,.44,.7,1][level]*(density===9?1:density===24?.8:.6);
  const gesture=(u,still)=>{
    const t=still?.46:u;
    const beat=(a,b)=>Math.sin(Math.PI*smooth((t-a)/(b-a)));
    const main=beat(.06,.8),late=beat(.47,1),first=beat(.06,.59);
    let x=0,y=0,r=0,stretch=0;
    const face=(smooth(t/.33)-smooth((t-.67)/.33))*[0,.43,.64,.83,1][level];
    if(mood==='happy'){
      y=-.4*main;r=.4*main;stretch=.04*main;
    }else if(id==='crumb'){
      y=level>=3?-.86*beat(.12,.62):-.23*main;
      const press=level>=3?beat(.57,.8)+beat(.8,1):late;
      stretch=.05*main-.1*press;r=.5*(first-late);
    }else if(id==='soot'){
      y=.2*main;r=-.48*main;stretch=-.15*main;
    }else if(id==='pink'){
      x=.46*main;r=.93*main;y=.25*first-.37*late;stretch=-.08*first;
    }else if(id==='mint'){
      x=.62*first;y=-.84*first;r=-first+.38*late;stretch=.05*first-.08*late;
    }else if(id==='night'){
      x=.38*main;r=.78*main;stretch=-.04*main;
    }else{
      y=-.78*first-(level>2?.41*late:0);r=.6*(first-late);
      stretch=.09*first-.1*beat(.49,.71)+.045*late;
    }
    const k=still?0:amount;
    return {face,x:x*k*limit,y:y*k*limit,angle:r*k*angle,stretch:stretch*k};
  };
  return makeJuniorStar(star,level,uid,0,0,{glow:{checked:true}},smooth,gesture);
};
window.ageHint=(id,level)=>[
  '입과 추가 발광 없이 눈과 작은 기울기로만 답해요.',
  '작은 입과 중심의 빛이 나타나요.',
  '눈웃음과 함께 고유한 몸짓이 조금씩 보여요.',
  '움직임이 커지고 몸 바깥으로 빛이 퍼져요.',
  starReplies[id][0],
  '별의 크기와 최대 밝기는 유지하고 답례를 1.25배 길게 보여줘요.'
][level-1];

// 같은 경과 시간으로 여섯 단계를 비교한다. 은하계로 전환하면 비교 재생을 멈춘다.
window.mountAgeBoard=(root,models,reduced,create,smooth,selectLevel)=>{
  const board=root.querySelector('.ages'),room=root.querySelector('section');
  const q=s=>board.querySelector(s);
  board.innerHTML=`<div class="row"><select aria-label="비교할 별">${models.map(m=>`<option>${m.name}</option>`).join('')}</select>
    <button class="peak">대표 자세</button><button class="base">기본</button></div>
    <div class="series"></div>
    <div class="row"><button class="run">함께 재생</button><button class="slow" aria-pressed="false">0.5배속</button><output></output></div>
    <input type="range" min="0" max="3750" class="clock" aria-label="성장별 답례 경과 시간">
    <small>각 단계를 누르면 은하계에서 직접 교감해요. Lv.6은 같은 몸짓을 천천히 마무리해요.</small>`;
  const range=q('.clock'),select=q('select'),run=q('.run');
  let actors=[],time=0,frame=0,slow=false,peak=true;
  function stop(){cancelAnimationFrame(frame);frame=0;run.textContent='함께 재생'}
  function draw(ms,representative=false){
    time=ms;peak=representative;
    const id=models[select.selectedIndex].id;
    actors.forEach((a,i)=>{
      const t=representative?(i<4?starPalette.blends[id][4]*(1+.13*Math.max(0,i-1))*.46:a.delay+starReplies[id][1]/a.rate):Math.min(3000,ms/(i===5?1.25:1));
      a.render(t,reduced.matches&&i<4);
    });
    range.value=ms;range.hidden=reduced.matches;
    q('.peak').setAttribute('aria-pressed',String(peak));
    q('output').textContent=peak?'개별 시점':(ms/1000).toFixed(2)+' / 3.75초';
  }
  function build(){
    stop();
    const model=models[select.selectedIndex],id=model.id;
    q('.series').replaceChildren();
    actors=solarStages.map(({name},i)=>{
      const level=i+1,uid='age-board-'+level+'-';
      const a=level<5?ageResponse(model,level,uid,smooth,9,'love'):create({...model,reply:9},'love',uid);
      if(level>=5)connectStarReaction(a,id,'love',{glow:{checked:true},symbol:{checked:id==='crumb'||id==='dew'}},smooth,uid+'finish',level===6);
      const cell=document.createElement('button');
      cell.innerHTML=`<small>Lv.${level}</small><b>${name.split(' ').slice(1).join(' ')}</b>`;
      a.svg.setAttribute('viewBox','-12 -20 124 132');
      cell.querySelector('b').before(a.svg);
      cell.onclick=()=>{stop();selectLevel(select.selectedIndex,level)};
      q('.series').append(cell);
      return a;
    });
    run.hidden=q('.slow').hidden=reduced.matches;
    draw(time,peak);
  }
  select.onchange=build;
  q('.base').onclick=()=>{stop();draw(0)};
  q('.peak').onclick=()=>{stop();draw(0,true)};
  range.oninput=()=>{stop();draw(+range.value)};
  q('.slow').onclick=()=>{slow=!slow;q('.slow').setAttribute('aria-pressed',String(slow))};
  run.onclick=()=>{
    if(frame){stop();return}
    if(peak||time===3750)draw(0);
    run.textContent='일시정지';
    let last;
    function tick(now){
      draw(Math.min(3750,time+(now-(last??now))*(slow?.5:1)));last=now;
      if(time<3750)frame=requestAnimationFrame(tick);else stop();
    }
    frame=requestAnimationFrame(tick);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  reduced.addEventListener('change',()=>{stop();if(!board.hidden){time=0;peak=true;build()}});
  return index=>{
    stop();board.hidden=index===null;room.hidden=!board.hidden;
    if(!board.hidden){select.selectedIndex=index;build()}
  };
};
