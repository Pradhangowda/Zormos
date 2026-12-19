import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const sourceDir = 'C:/Users/Dell/.qoder/vibe_images'
const outDir = path.resolve('public/images')
await mkdir(outDir, { recursive: true })

const sources = {
  hero: { file: 'zormos-hero_1797651717.png', main: 1024, small: 560 },
  side: { file: 'zormos-side_1797651910.png', main: 1024, small: 560 },
  display: { file: 'zormos-display_1797651896.png', main: 960, small: 520 },
  power: { file: 'zormos-power_1797651905.png', main: 960, small: 520 },
  office: { file: 'zormos-office_1797651902.png', main: 900, small: 560 },
  travel: { file: 'zormos-travel_1797651946.png', main: 900, small: 560 },
  gym: { file: 'zormos-gym_1797651935.png', main: 900, small: 560 },
  college: { file: 'zormos-college_1797651942.png', main: 900, small: 560 },
}

for (const [name, spec] of Object.entries(sources)) {
  const input = path.join(sourceDir, spec.file)
  for (const [suffix, width, quality] of [
    ['', spec.main, 84],
    ['-sm', spec.small, 80],
  ]) {
    const output = path.join(outDir, `${name}${suffix}.webp`)
    const info = await sharp(input)
      .resize({ width, withoutEnlargement: false })
      .webp({ quality, effort: 6 })
      .toFile(output)
    console.log(`${name}${suffix}.webp`, `${Math.round(info.size / 1024)} KB`, `${info.width}x${info.height}`)
  }
}

// Social share card composed from the hero render.
const ogProduct = await sharp(path.join(sourceDir, sources.hero.file))
  .resize({ height: 630 })
  .png()
  .toBuffer()

const ogText = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="30%" cy="70%" r="55%">
      <stop offset="0%" stop-color="#E23744" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#E23744" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#080808"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(600 42)">
    <text x="0" y="48" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" letter-spacing="10" fill="#FFFFFF">ZORMOS</text>
    <text x="0" y="86" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="500" letter-spacing="4" fill="#E23744">BY ZOMATO</text>
    <text x="0" y="250" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" letter-spacing="-3" fill="#FFFFFF">ONE BOTTLE.</text>
    <text x="0" y="330" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" letter-spacing="-3" fill="#FFFFFF">EVERY</text>
    <text x="0" y="410" font-family="Arial, Helvetica, sans-serif" font-size="72" font-weight="800" letter-spacing="-3" fill="#E23744">TEMPERATURE.</text>
    <text x="0" y="478" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#B9B9B9">The smart thermos. Your Temperature. Your Way.</text>
  </g>
</svg>`)

await sharp({
  create: { width: 1200, height: 630, channels: 4, background: '#080808' },
})
  .composite([
    { input: ogText, top: 0, left: 0 },
    { input: ogProduct, top: 0, left: 168 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(outDir, 'og-image.jpg'))

console.log('og-image.jpg generated')
