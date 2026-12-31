const mode=process.argv[2],r='./'+mode+'/';
const E=await import(r+'dust-engine.mjs?v=public-growth35-20261215');
const C=await import(r+'economy.mjs?v=public-growth35-20261215');
const {convertSky}=await import(r+'one-sky.mjs?v=public-growth35-20261215');
const t=Date.parse('2027-01-04T00:00:00+09:00');
let s=convertSky(E.createState(t));
const star=s.dusts[0];star.id='aurora';s.collectionBook.discovered=['aurora'];C.startClock(s,star,t);let now=t+10800000;
let result={amount:C.goldProduction(s,star,now).amount};C.lockProduction(s,star,now);result.pricedCycles=star.pricedCycles;result.pricedUnits=star.pricedUnits;
try{E.restore(JSON.stringify(s),now);result.restore='ok'}catch(e){result.restore=String(e)}
console.log(mode,result);
