// Génère public/documents/CV-Imad-Guettouche.pdf à partir de scripts/cv/cv.html (A4, une page).
// Usage : npm run cv:pdf — à relancer après toute modification du CV.
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const source = new URL('./cv.html', import.meta.url)
const output = fileURLToPath(new URL('../../public/documents/CV-Imad-Guettouche.pdf', import.meta.url))

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(source.href)
await page.evaluate(() => document.fonts.ready)
const overflow = await page.evaluate(() => document.body.scrollHeight - document.body.clientHeight)
if (overflow > 0) console.warn(`[cv] Attention : le contenu dépasse la page A4 de ${overflow} px.`)
await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true })
await browser.close()
console.log(`[cv] PDF généré : ${output}`)
