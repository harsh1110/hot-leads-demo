import { createRequire } from 'module'
const require = createRequire('/home/hatch/workspace/demo-sites/kanha-home-kitchen/package.json')
const { chromium } = require('playwright-core')
const exe = '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell'
const base = 'http://127.0.0.1:4173/'
const browser = await chromium.launch({ executablePath: exe })
const results = []
for (const width of [390, 360]) {
  const page = await browser.newPage({ viewport: { width, height: 844 } })
  const check = async (name, url) => {
    await page.goto(base + url, { waitUntil: 'networkidle' })
    await page.waitForTimeout(350)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    await page.screenshot({ path: `mobile-${name}-${width}.png` })
    results.push(`${width} ${name}: overflow ${overflow}`)
  }
  await check('home', '')
  await check('shop', '#/shop')
  await check('product', '#/product/red-ride-on-car')
  // add to cart then cart + checkout + confirm
  await page.click('text=Add to cart')
  await page.waitForTimeout(300)
  await check('cart', '#/cart')
  await check('checkout', '#/checkout')
  await page.fill('input[placeholder="Your name"]', 'Test Parent')
  await page.fill('input[placeholder="10 digit mobile number"]', '9876543210')
  await page.fill('input[placeholder="City"]', 'Rajkot')
  await page.fill('textarea', 'Test address, Rajkot')
  await page.click('text=Place order')
  await page.waitForTimeout(600)
  const overflowC = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const confirmText = await page.evaluate(() => document.body.innerText.includes('Order Placed') && document.body.innerText.includes('Send order on WhatsApp'))
  await page.screenshot({ path: `mobile-confirm-${width}.png` })
  results.push(`${width} confirm: overflow ${overflowC}, placed+whatsapp ${confirmText}`)
  await check('about', '#/about')
  await check('admin', '#/admin')
  // admin tabs
  for (const tab of ['Orders', 'Products', 'Customers', 'Enquiries']) {
    await page.click(`.admin-bottom button:has-text("${tab}")`)
    await page.waitForTimeout(300)
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    await page.screenshot({ path: `mobile-admin-${tab.toLowerCase()}-${width}.png` })
    results.push(`${width} admin-${tab}: overflow ${ov}`)
  }
  // order detail sheet
  await page.click('.admin-bottom button:has-text("Orders")')
  await page.waitForTimeout(250)
  await page.click('.order-row >> nth=0')
  await page.waitForTimeout(350)
  const ov2 = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  await page.screenshot({ path: `mobile-admin-order-detail-${width}.png` })
  results.push(`${width} admin-order-detail: overflow ${ov2}`)
  await page.close()
}
await browser.close()
console.log(results.join('\n'))
