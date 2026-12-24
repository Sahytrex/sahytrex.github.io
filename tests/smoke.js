import assert from "node:assert/strict"
import { chromium } from "playwright-core"
import { preview } from "vite"

const server = await preview({ preview: { host: "127.0.0.1" } })
let browser
try {
  browser = await chromium.launch({ channel: "chrome" })
  for (const width of [1440, 390, 768, 320]) {
    const mobile = width < 761
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: mobile ? "reduce" : "no-preference",
    })
    page.setDefaultTimeout(5000)
    const errors = []
    page.on("pageerror", e => errors.push(e.message))
    await page.goto(server.resolvedUrls.local[0])
    await page.waitForSelector("h1")
    await page.evaluate(() => document.fonts.ready)
    if (process.env.SCREENSHOTS) await page.screenshot({ path: "dist/view-" + width + ".png" })
    const button = name => page.getByRole("button", { name })
    await button(mobile ? "Play animation" : "Pause animation").click()
    await button(mobile ? "Pause animation" : "Play animation").click()
    if (mobile) await button("Menu").click()
    await page.locator("nav a").first().click()
    await page.waitForURL("**/#services")
    for (const card of await page.locator(".card").all()) {
      await card.click()
      await page.getByRole("dialog").waitFor()
      await page.keyboard.press("Escape")
    }
    await page.locator(".intro a[href='#open-source']").click()
    await page.waitForURL("**/#open-source")
    assert.equal(await page.locator("figure img").evaluate(img => img.naturalWidth), 444)
    for (const format of ["svg", "png"]) {
      const downloading = page.waitForEvent("download")
      await page.locator("figure a[download][href$='." + format + "']").click()
      const download = await downloading
      assert.equal(download.suggestedFilename(), "sahytrex-qr." + format)
      assert.equal(await download.failure(), null)
    }
    assert.deepEqual(errors, [])
    assert.equal(await page.locator("body").evaluate(el => el.scrollWidth), width)
    console.log(width, "passed")
    await page.close()
  }
} finally {
  await browser?.close()
  server.httpServer.close()
}
