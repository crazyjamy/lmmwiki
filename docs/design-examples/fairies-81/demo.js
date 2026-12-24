const portrait=document.querySelector('.fairy-portrait');
const svg=portrait.querySelector('svg');
const label=document.querySelector('output');
const again=document.querySelector('#again');
const reduce=document.querySelector('input');
const system=matchMedia('(prefers-reduced-motion: reduce)');
const names={eager:'기대에 찬 인사',joy:'눈웃음',calm:'편안한 미소',shy:'수줍게 별 안기',proud:'별 자랑하기'};
let start,hello;
function paint(){
 const now=performance.now();
 const mood=shopMoaMood(now-start,now-hello,!reduce.checked);
 showMood(svg,mood);
 if(label.value!==names[mood])label.value=names[mood];
}
function restart(){
 document.documentElement.classList.toggle('reduce-motion',reduce.checked);
 again.disabled=reduce.checked;
 start=performance.now();
 hello=-Infinity;
 svg.dataset.panelFairy='rest';
 svg.getBoundingClientRect();
 if(!reduce.checked)svg.dataset.panelFairy='intro';
 paint();
}
function greet(){hello=performance.now();paint();}
function sync(){reduce.checked=reduce.disabled=system.matches;restart();}
system.addEventListener('change',sync);
reduce.addEventListener('change',restart);
portrait.addEventListener('pointerenter',greet);
portrait.addEventListener('click',greet);
again.addEventListener('click',restart);
sync();
setInterval(paint,300);
