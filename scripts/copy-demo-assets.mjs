import { cp, mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = path.join(root, 'docs')
const distDir = path.join(docsDir, '.vitepress/dist')
const sources = [
  'essay/demo',
  'fe-dev/code-snippets',
  'fe-dev/pet-project',
]
const extensions = new Set([
  '.html', '.js', '.css', '.json',
  '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp',
])
let copied = 0

async function copyDirectory(relativeDir) {
  const sourceDir = path.join(docsDir, relativeDir)
  const entries = await readdir(sourceDir, { withFileTypes: true })
  for (const entry of entries) {
    const relative = path.join(relativeDir, entry.name)
    if (entry.isDirectory()) {
      await copyDirectory(relative)
    } else if (entry.isFile() && extensions.has(path.extname(entry.name).toLowerCase())) {
      const destination = path.join(distDir, 'docs', relative)
      await mkdir(path.dirname(destination), { recursive: true })
      await cp(path.join(docsDir, relative), destination)
      copied += 1
    }
  }
}

for (const source of sources) await copyDirectory(source)
console.log(`Demo assets copied: ${copied} files`)
