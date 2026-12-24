// Temporary expressions only. Reward availability stays on the existing buttons.
const moods=['calm','joy','eager','surprise','shy','sleep','bored','proud'];
const reactions={
 welcome:{fairy:'eager',keeper:'joy',nari:'shy'},
 discovery:{fairy:'eager',keeper:'surprise',nari:'shy'},
 merge:{fairy:'surprise',keeper:'eager',nari:'proud'},
 gold:{fairy:'proud'},return:{keeper:'joy'},mission:{nari:'proud'}
};
const discoverySmile={fairy:'joy',keeper:'eager',nari:'joy'};
const resultFaces={
 return:{find:'eager',complete:'proud'},
 mission:{wish:'shy',theme:'eager'}
};
const reward=e=>e==='gold'||e==='return'||e==='mission';
// Panels use the same faces without consuming a queued room reaction.
function reactionMood(event,id,result){
 return resultFaces[event]?.[result]??reactions[event][id];
}
function panelFairy(svg,event,result,seen){
 const id=svg.dataset.fairy;
 showMood(svg,reactionMood(event,id,result));
 svg.dataset.panelFairy=seen?.has(id)?'rest':'intro';
 seen?.add(id);
}
function expression(id,mood){
 const moa=id==='fairy',lumi=id==='keeper',ink=moa?'#431937':'#301d4d';
 const path=(d,w=1.55)=>`<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const open=(rx,ry,spark=false)=>[-6,6].map(x=>`<ellipse cx="${x}" rx="${rx}" ry="${ry}" fill="${ink}"/>`+
 (spark?`<path d="M${x} -3l.65 1.7 1.55 .55-1.55 .55L${x} 1.5l-.65 -1.7-1.55 -.55 1.55 -.55Z" fill="#fffac2"/>`:`<circle cx="${x-.5}" cy="-.7" r=".76" fill="white"/>`)).join('');
 const smile=path('M-2 3Q0 5.6 2 3',1.25);
 const closed=path('M-8.6 0q2.6 2.4 5.2 0M3.4 0q2.6 2.4 5.2 0');
 if(mood==='beaming'){
  const eyes=moa?path('M-9 0Q-6 -5.4 -3 0M3 0Q6 -5.4 9 0',2.1):lumi?closed:open(2.55,3.4,true);
  const mouth=lumi?smile:'<path d="M-2.7 2.7Q0 4.3 2.7 2.7C2.7 8 -2.7 8 -2.7 2.7" fill="#561c49"/><ellipse cy="5.7" rx="1.4" ry=".72" fill="#ff869b"/>';
  return eyes+mouth+[-10,10].map(x=>`<ellipse cx="${x}" cy="3.7" rx="3.1" ry="1.7" fill="#ff6388" opacity=".6"/>`).join('');
 }
 switch(mood){
  case 'eager':return open(2.7,3.8,true)+`<path d="M-2.1 3Q0 4 2.1 3Q0 8 -2.1 3" fill="${ink}"/>`;
  case 'surprise':return open(moa?3.2:2.65,lumi?3.5:3.1)+`<ellipse cy="4" rx="1.4" ry="1.7" fill="${ink}"/>`;
  case 'shy':return closed+smile+[-9,9].map(x=>`<ellipse cx="${x}" cy="3" rx="3.3" ry="1.65" fill="#ff657f" opacity=".8"/>`).join('');
  case 'sleep':return closed+`<ellipse cy="4" rx="1.1" ry=".85" fill="${ink}"/>`;
  case 'bored':return `<g transform="translate(${moa?-1.6:1.4} ${lumi?-1:0})">${open(1.9,2.45)}</g>`+path('M-1.2 3.6h2.4',1.2);
  case 'proud':return lumi?closed+smile:moa?path('M-9 0Q-6 -4 -3 0M3 0Q6 -4 9 0',1.9)+smile:path('M-8 0l2 -1.6 2 1.6M4 0l2 -1.6 2 1.6',1.9)+path('M-2.7 3Q0 6.2 2.7 2.5',1.4);
  default:return '';
 }
}
function showMood(svg,mood,beaming=false){
 if(svg.dataset.mood===mood&&('beaming' in svg.dataset)===beaming)return;
 if(beaming)svg.dataset.beaming='';
 else delete svg.dataset.beaming;
 const face=svg.querySelector('.fairy-expression');
 face.innerHTML=expression(svg.dataset.fairy,beaming?'beaming':mood);
 svg.dataset.mood=mood;
}
