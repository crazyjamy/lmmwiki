import {chromium} from '/Users/bhl/orca/workspaces/afanc/dustgame/node_modules/playwright-core/index.mjs';
const [url,out,label]=process.argv.slice(2);
const browser=await chromium.launch({channel:'chrome'});
const rows=[];
for(const [w,h,touch] of [[320,568,true],[390,844,true],[1280,800,false]]){
 const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1});
 const page=await ctx.newPage();
 await page.goto(url,{waitUntil:'networkidle'});
 const enter=page.getByRole('button',{name:/은하계로 가기/});if(await enter.count())await enter.first().click();
 await page.waitForTimeout(600);
 await page.locator('#settings').click();
 await page.selectOption('#gameLanguage','en');await page.waitForTimeout(400);
 await page.locator('#modal [aria-label="Close"]').first().click();await page.waitForTimeout(400);
 let speech=null;
 for(let i=0;i<60&&!speech;i++){
  speech=await page.$eval('#modal [data-star-speech]',e=>e.textContent).catch(()=>null);
  if(speech)break;
  const surprise=page.locator('#modal button',{hasText:'Meet a surprise star'});
  if(await surprise.count()){await surprise.first().click().catch(()=>{});}
  else if(!(await page.$('#modal .modal-card')))await page.$eval('#glowTrigger',b=>b.click()).catch(()=>{});
  await page.waitForTimeout(1500);
 }
 const title=await page.$eval('#modal .modal-card h2',e=>e.textContent).catch(()=>null);
 await page.screenshot({path:`${out}/${label}-en-${w}-greeting.png`});
 // guide spacing
 if(await page.$('#modal .modal-card'))await page.locator('#modal [aria-label="Close"]').first().click().catch(()=>{});
 await page.waitForTimeout(400);
 await page.locator('#settings').click();await page.waitForTimeout(400);
 await page.locator('[data-economy]').click();await page.waitForTimeout(600);
 const guide=await page.$eval('#modal .modal-card',c=>({ko:c.innerText.split('\n').filter(l=>/[가-힣]/.test(l)).length,glued:/cyclesbefore/.test(c.innerText),spaced:/production cycles before resting/.test(c.innerText)}));
 await page.locator('#modal p',{hasText:'How to collect'}).scrollIntoViewIfNeeded();
 await page.screenshot({path:`${out}/${label}-en-${w}-guide.png`});
 rows.push({size:w,title,speech,speechKo:/[가-힣]/.test(speech||''),...guide});
 await ctx.close();
}
await browser.close();
console.table(rows);
