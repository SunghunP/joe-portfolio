// Builds the site, serves it, and prints /print to public/Joe_Park_Portfolio.pdf
// using the locally installed Chrome or Edge in headless mode.
import { spawn, execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { preview } from 'vite'

const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].filter(Boolean)
const browser = browsers.find((p) => existsSync(p))
if (!browser) throw new Error('No Chrome/Edge found. Set CHROME_PATH.')

execSync('npx vite build', { stdio: 'inherit' })

const server = await preview({ preview: { port: 4179, strictPort: true } })
const out = resolve('public/Joe_Park_Portfolio.pdf')

await new Promise((done, fail) => {
  const proc = spawn(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=10000',
    `--print-to-pdf=${out}`,
    'http://localhost:4179/joe-portfolio/print',
  ], { stdio: 'inherit' })
  proc.on('exit', (code) => (code === 0 ? done() : fail(new Error(`browser exited ${code}`))))
})

await server.close()
console.log(`Saved ${out}`)
