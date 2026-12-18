import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const load=name=>import(pathToFileURL(process.cwd()+'/web/'+name+'.mjs'));
const {createState,restore}=await load('dust-engine');
const {collectGold,goldProduction}=await load('economy');
for(const [seconds,expected] of [[19,0],[20,1],[1799,89],[1800,90],[1801,90],[28800,90]]){
 const t=seconds*1000, s=restore(JSON.stringify(createState(0)),t), old=s.gold;
 assert.equal(goldProduction(s,s.dusts[0],t).amount,expected);
 collectGold(s,1,t);
 assert.equal(s.gold-old,expected);
 const again=restore(JSON.stringify(s),t);
 assert.equal(again.gold,old+expected);
 assert.equal(collectGold(again,1,t).ok,false);
 console.log(seconds,old,again.gold,expected,'OK');
}
