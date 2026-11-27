/**
 * Download a brand icon from Iconify into public/img/icons so the site
 * serves it itself (no third-party request at runtime).
 *
 * Usage:  npm run icon -- <logos|simple-icons> <icon-name>
 * e.g.    npm run icon -- logos aws-s3
 *         npm run icon -- simple-icons openai
 *
 * Browse icons: https://icon-sets.iconify.design/logos/ and /simple-icons/
 */
const fs = require('fs')
const path = require('path')

const SETS = ['logos', 'simple-icons']
const [set, name] = process.argv.slice(2)

if (!SETS.includes(set) || !/^[a-z0-9-]+$/.test(name || '')) {
  console.error('Usage: npm run icon -- <logos|simple-icons> <icon-name>')
  process.exit(1)
}

const url = `https://api.iconify.design/${set}/${name}.svg`
const outDir = path.join(__dirname, '..', 'public', 'img', 'icons', set)
const outFile = path.join(outDir, `${name}.svg`)

fetch(url)
  .then(async res => {
    const svg = await res.text()
    if (!res.ok || !svg.startsWith('<svg')) {
      throw new Error(`Icon not found: ${set}/${name}`)
    }
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(outFile, svg + '\n')
    console.log(`Saved ${path.relative(process.cwd(), outFile)}`)
  })
  .catch(err => {
    console.error(err.message)
    process.exit(1)
  })
