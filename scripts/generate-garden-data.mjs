import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const docsDir = path.join(root, 'docs')
const outFile = path.join(docsDir, '.vitepress/theme/garden-data.json')
const categories = {
  'fe-dev': '프런트엔드',
  ai: 'AI',
  'be-dev': '백엔드',
  essay: '경험정리',
  'next-web-research': '선행개발',
  garden: '아카이브',
  home: '홈',
}
const topics = {
  'game-development': 'AI 게임 제작',
  assistant: 'AI 비서',
  'dev-agents': 'AI 개발 에이전트',
  javascript: 'JavaScript',
  'good-code': '좋은 코드',
  optimization: '성능 최적화',
  framework: '프레임워크',
  'design-patterns': '디자인 패턴',
  refactoring: '리팩터링',
  paradigm: '프로그래밍 패러다임',
  'project-management': '프로젝트 관리',
  'self-management': '자기 관리',
  'interview-guide': '면접',
  aws: 'AWS',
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

function cleanTitle(title) {
  return title
    .replace(/^(?:since\s+)?\d{4}[.\-/]\d{1,2}(?:[.\-/]\d{1,2})?[,\s]+/i, '')
    .replace(/^\{[^}]+\}\s*/, '')
    .replace(/^\[([^\]]+)\]\s*/, '$1 · ')
    .trim()
}

function titleFrom(source, fallback) {
  const heading = source.match(/^#\s+(.+)$/m)?.[1]
  return cleanTitle((heading || fallback).replace(/<[^>]+>/g, '').replace(/[`*_]/g, '').trim())
}

function cleanMarkdown(text) {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_~>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function excerptFrom(source, description) {
  if (description) return cleanMarkdown(description).slice(0, 180)
  const body = source
    .replace(/^---\n[\s\S]*?\n---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^#.*$/gm, '')
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((block) => block.split('\n').filter((line) => !/^\s*(?:[-*+]|\d+\.|\||>|:::)/.test(line)).join(' '))
    .map(cleanMarkdown)
    .filter((text) => text.length >= 45 && !/^(목차|참고|출처|링크)/.test(text))
  const excerpt = paragraphs[0] || ''
  return excerpt.length > 180 ? `${excerpt.slice(0, 177).trim()}…` : excerpt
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
  return decodeURIComponent(url).replace(/\.md$/, '').replace(/\/index$/, '/')
}

function kindFrom(relative) {
  if (relative === 'index.md' || relative.endsWith('/index.md')) return 'index'
  if (relative.includes('/code-snippets/')) return 'snippet'
  if (relative.includes('/books/')) return 'book'
  return 'article'
}

function isPublishable(note) {
  if (note.kind !== 'article') return false
  if (note.title.length < 7 || note.excerpt.length < 45) return false
  if (/^(README|Vuex|Todo List|Component|Fragment DOM|Simple DOM|Simple Component)$/i.test(note.title)) return false
  if (note.url.includes('/pet-project/')) return false
  return true
}

const files = await walk(docsDir)
const notes = []
for (const file of files) {
  const source = await readFile(file, 'utf8')
  const relative = path.relative(docsDir, file).replaceAll(path.sep, '/')
  const parts = relative.split('/')
  const section = relative === 'index.md' ? 'home' : parts[0]
  const frontmatter = parseFrontmatter(source)
  const url = urlFrom(file)
  const title = cleanTitle(frontmatter.title || titleFrom(source, path.basename(file, '.md')))
  const excerpt = excerptFrom(source, frontmatter.description || '')
  const plainLength = cleanMarkdown(source.replace(/```[\s\S]*?```/g, '')).length
  const topicKey = parts[1] || ''
  const topic = section === 'essay'
    ? '개발 경험'
    : section === 'next-web-research'
      ? 'Web API'
      : topics[topicKey] || categories[section] || section
  const links = [...source.matchAll(/\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g)]
    .map((match) => normalizeLink(match[1], url))
    .filter(Boolean)
  const note = {
    title,
    url,
    section,
    category: categories[section] || section,
    topic,
    kind: kindFrom(relative),
    status: frontmatter.status || 'published',
    tags: frontmatter.tags || [],
    updated: frontmatter.updated || frontmatter.date || '',
    description: frontmatter.description || '',
    excerpt,
    readingMinutes: Math.max(2, Math.ceil(plainLength / 650)),
    links: [...new Set(links)],
  }
  note.publishable = isPublishable(note)
  notes.push(note)
}

const byUrl = new Map(notes.map((note) => [note.url, note]))
const summary = ({ title, url, category, topic, excerpt, readingMinutes }) => ({
  title, url, category, topic, excerpt, readingMinutes,
})
for (const note of notes) {
  note.links = note.links.filter((url) => byUrl.has(url) && url !== note.url)
  note.backlinks = notes
    .filter((candidate) => candidate.publishable && candidate.links.includes(note.url))
    .map(summary)
  const related = new Map()
  for (const url of note.links) {
    const candidate = byUrl.get(url)
    if (candidate?.publishable) related.set(url, candidate)
  }
  for (const candidate of notes) {
    if (!candidate.publishable || candidate.url === note.url) continue
    const sharedTags = candidate.tags.filter((tag) => note.tags.includes(tag)).length
    if (sharedTags > 0 || candidate.topic === note.topic) related.set(candidate.url, candidate)
  }
  note.related = [...related.values()].slice(0, 4).map(summary)
}

const articles = notes.filter((note) => note.publishable)
const counts = Object.fromEntries(
  Object.keys(categories).map((section) => [section, articles.filter((note) => note.section === section).length]),
)

await writeFile(outFile, `${JSON.stringify({ generatedAt: new Date().toISOString(), counts, notes }, null, 2)}\n`)
console.log(`Garden data generated: ${articles.length} publishable articles / ${notes.length} notes`)
