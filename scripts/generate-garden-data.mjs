import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = path.join(root, 'docs')
const outFile = path.join(docsDir, '.vitepress/theme/garden-data.json')
const categories = {
  'fe-dev': '프런트엔드',
  'be-dev': '백엔드',
  essay: '경험정리',
  'next-web-research': '선행개발',
  garden: '정원',
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'en') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...await walk(full))
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(full)
  }
  return files
}

function parseFrontmatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---/)
  const data = {}
  if (!match) return data
  for (const line of match[1].split('\n')) {
    const item = line.match(/^([\w-]+):\s*(.*)$/)
    if (!item) continue
    const [, key, raw] = item
    const value = raw.trim().replace(/^['"]|['"]$/g, '')
    if (key === 'tags') {
      data.tags = value.replace(/^\[|\]$/g, '').split(',').map((tag) => tag.trim()).filter(Boolean)
    } else {
      data[key] = value
    }
  }
  return data
}

function titleFrom(source, fallback) {
  const heading = source.match(/^#\s+(.+)$/m)?.[1]
  return (heading || fallback).replace(/<[^>]+>/g, '').replace(/[`*_]/g, '').trim()
}

function urlFrom(file) {
  const relative = path.relative(docsDir, file).replaceAll(path.sep, '/')
  if (relative === 'index.md') return '/'
  return `/${relative.replace(/\/index\.md$/, '/').replace(/\.md$/, '')}`
}

function normalizeLink(raw, currentUrl) {
  if (!raw || raw.startsWith('#') || /^(https?:|mailto:|tel:)/.test(raw)) return null
  const [withoutHash] = raw.split('#')
  if (!withoutHash || /\.(png|jpe?g|gif|svg|webp|html|pdf)$/i.test(withoutHash)) return null
  let url = withoutHash
  if (!url.startsWith('/')) {
    const base = currentUrl.endsWith('/') ? currentUrl : `${currentUrl}/`
    url = new URL(url, `https://example.com${base}`).pathname
  }
  url = decodeURIComponent(url).replace(/\.md$/, '').replace(/\/index$/, '/')
  return url
}

const files = await walk(docsDir)
const notes = []
for (const file of files) {
  const source = await readFile(file, 'utf8')
  const relative = path.relative(docsDir, file).replaceAll(path.sep, '/')
  const [section = 'garden'] = relative.split('/')
  const frontmatter = parseFrontmatter(source)
  const url = urlFrom(file)
  const links = [...source.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g)]
    .map((match) => normalizeLink(match[1], url))
    .filter(Boolean)
  notes.push({
    title: frontmatter.title || titleFrom(source, path.basename(file, '.md')),
    url,
    section,
    category: categories[section] || section,
    status: frontmatter.status || (relative.endsWith('/index.md') || relative === 'index.md' ? 'evergreen' : 'sprout'),
    tags: frontmatter.tags || [],
    updated: frontmatter.updated || frontmatter.date || '',
    description: frontmatter.description || '',
    links: [...new Set(links)],
  })
}

const byUrl = new Map(notes.map((note) => [note.url, note]))
for (const note of notes) {
  note.links = note.links.filter((url) => byUrl.has(url) && url !== note.url)
  note.backlinks = notes
    .filter((candidate) => candidate.links.includes(note.url))
    .map(({ title, url, category, status }) => ({ title, url, category, status }))
  const related = new Map()
  for (const url of note.links) related.set(url, byUrl.get(url))
  for (const candidate of notes) {
    if (candidate.url === note.url) continue
    const sharedTags = candidate.tags.filter((tag) => note.tags.includes(tag)).length
    if (sharedTags > 0 || candidate.backlinks?.some((backlink) => backlink.url === note.url)) {
      related.set(candidate.url, candidate)
    }
  }
  note.related = [...related.values()]
    .slice(0, 6)
    .map(({ title, url, category, status }) => ({ title, url, category, status }))
}

const counts = Object.fromEntries(
  Object.keys(categories).map((section) => [section, notes.filter((note) => note.section === section).length]),
)

await writeFile(outFile, `${JSON.stringify({ generatedAt: new Date().toISOString(), counts, notes }, null, 2)}\n`)
console.log(`Garden data generated: ${notes.length} notes`)
