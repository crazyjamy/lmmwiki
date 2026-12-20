import {chromium} from '/Users/bhl/orca/workspaces/afanc/dustgame/node_modules/playwright-core/index.mjs';
const [base,out]=process.argv.slice(2);
const browser=await chromium.launch({channel:'chrome'});
const rows=[];
for(const [w,h,touch] of [[320,568,true],[390,844,true],[1280,800,false]]){
 for(const mode of ['story','growthPair','growthObserve','guide']){
  const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1});
  const page=await ctx.newPage();
  await page.goto(base+'/',{waitUntil:'networkidle'});
  {const enter=page.getByRole('button',{name:/은하계로 가기/});if(await enter.count())await enter.first().click();}
  await page.waitForTimeout(600);
  await page.locator('#settings').click();
  await page.selectOption('#gameLanguage','en');await page.waitForTimeout(400);
  await page.locator('#modal [aria-label="Close"]').first().click();await page.waitForTimeout(400);
  if(mode!=='guide'){
   await page.goto(base+'/?dev=1',{waitUntil:'networkidle'});await page.waitForTimeout(800);
   await page.locator('#modal [aria-label="닫기"]').first().click();await page.waitForTimeout(400);
   await page.locator('#settings').click();
   await page.selectOption('#gameLanguage','en');await page.waitForTimeout(400);
   await page.locator('#modal [aria-label="Close"]').first().click();await page.waitForTimeout(400);
   await page.$eval('[data-dev-scenes]',b=>b.click());await page.waitForTimeout(500);
   await page.selectOption('#devSceneType',mode);await page.waitForTimeout(300);
   await page.$eval('#devSceneForm',f=>f.requestSubmit());await page.waitForTimeout(1800);
  }
  let text='';
  if(mode==='guide'){
   await page.locator('button[aria-label="Settings and saves"]').click();await page.waitForTimeout(400);
   await page.locator('[data-economy]').click();await page.waitForTimeout(600);
   text=await page.$eval('#modal .modal-card',c=>c.innerText);
   await page.locator('#modal p',{hasText:'How to collect'}).scrollIntoViewIfNeeded();
  }else{
   text=await page.evaluate(()=>document.body.innerText);
  }
  const ko=[...new Set(text.split('\n').map(s=>s.trim()).filter(l=>/[가-힣]/.test(l)))];
  await page.screenshot({path:`${out}/pre-5008630-en-${w}-${mode}.png`});
  rows.push({size:w,mode,koLines:ko.length,ko:ko.slice(0,3).join(' / ').slice(0,90),glued:/cyclesbefore/.test(text),lemon:/I just polished it/.test(text),keep:/Keep growing/.test(text)});
  await ctx.close();
 }
}
await browser.close();
console.table(rows);
