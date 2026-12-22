// 공개 69 galaxy-looks.mjs의 공방 목록과 정지 장식
const looks=[
 ['lilac','sky',15000,'라일락 성운','Lilac Nebula'],
 ['tide','sky',15000,'청록빛 물결','Teal Tides'],
 ['eclipse','sky',50000,'푸른 일식','Blue Eclipse'],
 ['dawn','sky',100000,'여명의 은하수','River of Dawn'],
 ['honey','light',3000,'꿀빛 별가루','Honey Dust'],
 ['ice','light',3000,'얼음 결정','Ice Crystals'],
 ['rose','light',3000,'장밋빛 별','Rose Stars'],
 ['shower','motion',8000,'한밤의 유성우','Midnight Meteors'],
 ['fireflies','motion',8000,'반딧불의 춤','Firefly Waltz'],
 ['ring','edge',8000,'금빛 궤도','Golden Orbit'],
 ['lace','edge',8000,'초승달 화관','Crescent Garland']
].map(([id,group,cost,ko,en])=>({id,group,cost,ko,en}));
const lights={ice:'#96edff',honey:'#ffda87',rose:'#ffadc4'};
const dust=Array.from({length:43},(_,i)=>{
 const x=(i*71+13)%101,y=(i*i*17+i*7+13)%103;
 return '<i style="left:'+x+'%;top:'+y+'%;--size:'+(i%7===0?4:1+i%2)+'px;--delay:-'+(i%11)/2+'s"></i>';
}).join('');
function skyArt(wear){
 const {sky,light,motion,edge}=wear;
 const haze=sky?'<span class="gl-haze gl-'+sky+'"></span>':'';
 const stars=light||motion==='fireflies'?'<span class="gl-sparks" style="--light:'+(lights[light]||'#ffe7a3')+'">'+dust+'</span>':'';
 const trails=motion==='shower'?'<span class="gl-trails"><i></i><i></i><i></i></span>':'';
 const frame=edge?'<span class="gl-edge gl-'+edge+'"><i></i><i></i></span>':'';
 return '<span aria-hidden="true" class="gl-art'+(motion==='fireflies'?' gl-pulse':'')+'">'+haze+stars+trails+frame+'</span>';
}
