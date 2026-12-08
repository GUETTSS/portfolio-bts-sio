// Génère docs/script-oral.pdf à partir de docs/script-oral.md (A4, imprimable).
// Usage : npm run oral:pdf — à relancer après toute modification du script.
// Convertisseur Markdown minimal, limité aux éléments utilisés dans le script.
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../../', import.meta.url)
const source = fileURLToPath(new URL('docs/script-oral.md', root))
const output = fileURLToPath(new URL('docs/script-oral.pdf', root))
// Polices intégrées en base64 : une page chargée par setContent ne peut pas lire de fichier local.
const font = (path) =>
  `url(data:font/woff2;base64,${readFileSync(new URL(`node_modules/@fontsource-variable/${path}`, root)).toString('base64')}) format('woff2')`

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function inline(text) {
  return escape(text)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, (_, code) => `<mark>${code}</mark>`)
    .replace(/\*\*→ ([^*]+)\*\*/g, '<span class="cue">→ $1</span>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

function render(markdown) {
  const lines = markdown.split('\n')
  const html = []
  let i = 0
  const paragraph = []
  const flush = () => {
    const text = paragraph.join(' ')
    // Une consigne « → … » seule reste collée au texte qui la suit.
    if (paragraph.length) html.push(`<p${/^\*\*→ [^*]+\*\*$/.test(text) ? ' class="keep"' : ''}>${inline(text)}</p>`)
    paragraph.length = 0
  }
  while (i < lines.length) {
    const line = lines[i]
    const heading = /^(#{1,3}) (.*)$/.exec(line)
    if (heading) {
      flush()
      const level = heading[1].length
      const [, title, time] = /^(.*?)(?: — (\d.*))?$/.exec(heading[2])
      html.push(`<h${level}>${inline(title)}${time ? ` <span class="time">${time}</span>` : ''}</h${level}>`)
    } else if (line.startsWith('|')) {
      flush()
      const rows = []
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++])
      i--
      const cells = (row) =>
        row
          .split('|')
          .slice(1, -1)
          .map((c) => inline(c.trim()))
      const [head, , ...body] = rows
      html.push(
        `<table><thead><tr>${cells(head)
          .map((c) => `<th>${c}</th>`)
          .join('')}</tr></thead><tbody>` +
          body
            .map(
              (r) =>
                `<tr>${cells(r)
                  .map((c) => `<td>${c}</td>`)
                  .join('')}</tr>`,
            )
            .join('') +
          '</tbody></table>',
      )
    } else if (line.startsWith('>')) {
      flush()
      const parts = [[]]
      while (i < lines.length && lines[i].startsWith('>')) {
        const text = lines[i++].replace(/^> ?/, '')
        if (text === '') parts.push([])
        else parts.at(-1).push(text)
      }
      i--
      html.push(`<blockquote>${parts.map((p) => `<p>${inline(p.join(' '))}</p>`).join('')}</blockquote>`)
    } else if (line.startsWith('- ')) {
      flush()
      const items = []
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('  '))) {
        if (lines[i].startsWith('- ')) items.push(lines[i].slice(2))
        else items[items.length - 1] += ' ' + lines[i].trim()
        i++
      }
      i--
      html.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</ul>`)
    } else if (line === '---') {
      flush()
      html.push('<hr />')
    } else if (line.trim() === '') {
      flush()
    } else {
      paragraph.push(line.trim())
    }
    i++
  }
  flush()
  return html.join('\n')
}

const page = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8" /><title>Script de l’oral — Imad Guettouche</title>
<style>
  @font-face { font-family: 'Cormorant'; src: ${font('cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2')}; font-weight: 300 700; }
  @font-face { font-family: 'Manrope'; src: ${font('manrope/files/manrope-latin-wght-normal.woff2')}; font-weight: 200 800; }
  @page { size: A4; margin: 16mm 17mm 18mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10pt/1.5 'Manrope', sans-serif; color: #211817; font-variant-numeric: lining-nums; }
  h1, h2, h3 { font-family: 'Cormorant', serif; font-weight: 650; line-height: 1.15; break-after: avoid; }
  h1 { font-size: 26pt; margin: 0 0 2mm; color: #5B2029; }
  h2 { font-size: 16pt; margin: 7mm 0 2mm; padding-bottom: 1mm; border-bottom: 0.4pt solid #B69A70; display: flex; justify-content: space-between; align-items: baseline; }
  h3 { font-size: 12.5pt; margin: 4mm 0 1.5mm; display: flex; justify-content: space-between; align-items: baseline; }
  .time { font: 600 8.5pt 'Manrope', sans-serif; color: #5B2029; background: #F3ECE1; padding: 0.6mm 2mm; border-radius: 1mm; white-space: nowrap; }
  p { margin: 0 0 2mm; }
  .keep { break-after: avoid; margin-bottom: 1.5mm; }
  .cue { display: inline-block; font-weight: 700; font-size: 8.5pt; color: #fff; background: #5B2029; padding: 0.5mm 2mm; border-radius: 1mm; }
  blockquote { margin: 0 0 3mm; padding: 2mm 0 1mm 4mm; border-left: 1.2mm solid #B69A70; background: #FAF6F0; font-size: 10.5pt; break-inside: auto; }
  blockquote p { margin-bottom: 1.8mm; orphans: 3; widows: 3; }
  mark { background: #FCEFC7; color: #5a3d00; padding: 0 1mm; border-radius: 0.6mm; font-style: italic; }
  table { width: 100%; border-collapse: collapse; margin: 2mm 0 3mm; font-size: 9pt; break-inside: avoid; }
  th { text-align: left; background: #211817; color: #E9DFCF; font-weight: 600; padding: 1.4mm 2mm; }
  td { padding: 1.2mm 2mm; border-bottom: 0.3pt solid #d9cfc0; }
  tr:nth-child(even) td { background: #FAF6F0; }
  ul { margin: 0 0 2mm; padding-left: 5mm; } li { margin-bottom: 1mm; }
  hr { border: 0; border-top: 0.4pt solid #B69A70; margin: 4mm 0; }
  strong { font-weight: 700; }
</style></head><body>
${render(readFileSync(source, 'utf8'))}
</body></html>`

const browser = await chromium.launch()
const tab = await browser.newPage()
await tab.setContent(page, { waitUntil: 'load' })
await tab.evaluate(() => document.fonts.ready)
await tab.pdf({
  path: output,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate:
    '<div style="width:100%;font:7.5pt sans-serif;color:#8a7a68;padding:0 17mm;display:flex;justify-content:space-between"><span>Script de l’oral — Imad Guettouche, BTS SIO SISR</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
})
await browser.close()
console.log(`[oral] PDF généré : ${output}`)
