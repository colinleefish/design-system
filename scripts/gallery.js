import assert from 'node:assert/strict'
export async function checkGallery(page,url){
  await page.setViewportSize({width:1100,height:800})
  await page.goto(url+'gallery.html')
  await page.waitForSelector('td:text("gateway")')
  if(process.env.GALLERY)await page.screenshot({path:process.env.GALLERY})
  await page.click('[role=checkbox]')
  assert.equal(await page.locator('tbody tr[aria-rowindex]').count(),2)
  await page.click('[role=switch]')
  await page.click('button:has-text("全部区域")')
  await page.click('[role=menuitem]:has-text("东京")')
  await page.click('button:has-text("添加服务")')
  await page.fill('form input','sample')
  await page.click('button:has-text("确认添加")')
  await page.waitForSelector('td:text("sample")')
  await page.click('header button')
  await page.setViewportSize({width:360,height:780})
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
}
