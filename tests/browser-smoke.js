'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  try{
    const p=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true});
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.goto(pathToFileURL(path.resolve(__dirname,'../OpenMetalCalc.html')).href);
    assert.equal(await p.locator('#f_od').inputValue(),'60.32');
    assert.match(await p.locator('#mainValue').innerText(),/kg/);
    await p.locator('#nb').selectOption('200');
    assert.equal(await p.locator('#f_od').inputValue(),'219.08');
    await p.getByRole('tab',{name:'Square / rectangular tube'}).click();
    assert.equal(await p.locator('#mainValue').innerText(),'44.240 kg');
    await p.getByRole('button',{name:'Add to list'}).click();
    assert.equal(await p.locator('#bomTotal').innerText(),'44.240 kg');
    await p.locator('#f_t').fill('75');
    assert.match(await p.locator('#error').innerText(),/half/);
    await p.getByRole('tab',{name:'Ring / flat flange'}).click();
    assert.match(await p.locator('#mainValue').innerText(),/kg/);
    await p.getByRole('tab',{name:'Pipe bend'}).click();
    assert.match(await p.locator('#mainValue').innerText(),/kg/);
    await p.getByRole('button',{name:'Add to list'}).click();
    assert.equal(await p.locator('#bomRows tr').count(),2);
    const downloadPromise=p.waitForEvent('download');
    await p.getByRole('button',{name:'Export CSV'}).click();
    const download=await downloadPromise;assert.equal(download.suggestedFilename(),'openmetalcalc-bom.csv');
    await p.getByRole('button',{name:'Remove Pipe bend line 2'}).click();
    assert.equal(await p.locator('#bomTotal').innerText(),'44.240 kg');
    await p.getByRole('button',{name:'Clear list'}).click();
    assert.equal(await p.locator('#bomRows tr').count(),0);
    await p.locator('summary').click();
    await p.locator('#mm').fill('50.8');
    assert.equal(await p.locator('#inches').inputValue(),'2');
    await p.setViewportSize({width:375,height:812});
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    assert.deepEqual(errors,[]);
    console.log('Browser smoke tests passed.');
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
