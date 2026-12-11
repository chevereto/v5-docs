import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

/** Maps `page.md` files and `folder/` subfolders to their labels; key order is menu order. */
export type Labels = Record<string, string>

/** Menu data, defined in menu.ts. */
export interface Menu {
  /** Top-level section folders (`section/`) and their labels. */
  sections: Labels
  /** Labels of the folders inside the sections, keyed by path from the docs root. */
  folders: Record<string, Labels>
  /** Sections shown as a group inside another section's sidebar, after the given entry. */
  embeds: Record<string, { into: string; after: string }>
  /** Sections whose root pages are grouped in the sidebar under the given title. */
  rootGroups?: Record<string, string>
  /** Top nav: a section name, or a hand-written nav item. */
  nav: (string | DefaultTheme.NavItem)[]
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ignored = new Set(['node_modules', 'public', 'src'])

/** Label keys that are URLs are external links, not files on disk. */
const isUrl = (key: string) => /^https?:\/\//.test(key)

/** Turn a source path like `guides/docker/README.md` into a route like `/guides/docker/`. */
export function toLink(rel: string): string {
  return '/' + rel.replace(/(^|\/)README\.md$/, '$1').replace(/\.md$/, '')
}

function titleOf(file: string): string {
  const text = fs.readFileSync(file, 'utf8')
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const fmTitle = fm?.[1].match(/^title:\s*['"]?(.+?)['"]?\s*$/m)?.[1]
  if (fmTitle) return fmTitle
  const h1 = text.match(/^#\s+(.+)$/m)?.[1]
  return h1?.trim() ?? path.basename(file, '.md')
}

function firstLink(list: DefaultTheme.SidebarItem[]): string | undefined {
  for (const item of list) {
    if (item.link) return item.link
    const nested = item.items && firstLink(item.items)
    if (nested) return nested
  }
}

/** Build the theme's `nav` and `sidebar` from the menu data and the docs on disk. */
export function buildNavigation(menu: Menu): {
  nav: DefaultTheme.NavItem[]
  sidebar: DefaultTheme.SidebarMulti
} {
  const labels = (dir: string): Labels | undefined => (dir ? menu.folders[dir] : menu.sections)

  /** Entries of a folder (`x.md` / `x/`), configured ones first in their order, the rest alphabetically. */
  function entries(dir: string): string[] {
    const abs = path.join(root, dir)
    const onDisk = fs
      .readdirSync(abs, { withFileTypes: true })
      .filter((d) => !d.name.startsWith('.') && !ignored.has(d.name))
      .flatMap((d) => (d.isDirectory() ? [d.name + '/'] : d.name.endsWith('.md') ? [d.name] : []))
    const configured = Object.keys(labels(dir) ?? {}).filter((k) => isUrl(k) || onDisk.includes(k))
    const rest = onDisk.filter((k) => !configured.includes(k)).sort()
    return [...configured, ...rest]
  }

  function items(dir: string, collapsed = false): DefaultTheme.SidebarItem[] {
    return entries(dir).map((entry) => {
      const rel = dir ? `${dir}/${entry}` : entry
      const label = labels(dir)?.[entry]
      if (isUrl(entry)) return { text: label ?? entry, link: entry }
      if (entry.endsWith('/')) {
        const sub = rel.slice(0, -1)
        return { text: label ?? entry.slice(0, -1), collapsed, items: items(sub, collapsed) }
      }
      return { text: label ?? titleOf(path.join(root, rel)), link: toLink(rel) }
    })
  }

  const sections = entries('').filter((e) => e.endsWith('/')).map((e) => e.slice(0, -1))
  const sectionLabel = (s: string) => menu.sections[`${s}/`] ?? s

  /** A section's sidebar, with the sections embedded into it (their subgroups start collapsed). */
  function sectionItems(section: string): DefaultTheme.SidebarItem[] {
    let list = items(section)
    const groupTitle = menu.rootGroups?.[section]
    if (groupTitle) {
      const pages = list.filter((item) => item.link)
      const at = list.findIndex((item) => item.link)
      list = list.filter((item) => !item.link)
      if (pages.length) list.splice(at, 0, { text: groupTitle, collapsed: false, items: pages })
    }
    for (const [embedded, { into, after }] of Object.entries(menu.embeds)) {
      if (into !== section || !sections.includes(embedded)) continue
      const group = { text: sectionLabel(embedded), collapsed: false, items: items(embedded, true) }
      list.splice(entries(section).indexOf(after) + 1, 0, group)
    }
    return list
  }

  const sidebar: DefaultTheme.SidebarMulti = Object.fromEntries(
    sections.map((section) => [`/${section}/`, sectionItems(menu.embeds[section]?.into ?? section)]),
  )

  const nav = menu.nav.flatMap((entry): DefaultTheme.NavItem[] => {
    if (typeof entry !== 'string') return [entry]
    if (!sections.includes(entry)) return []
    const embedded = Object.keys(menu.embeds).filter((e) => menu.embeds[e].into === entry)
    return [
      {
        text: sectionLabel(entry),
        link: firstLink(sidebar[`/${entry}/`] as DefaultTheme.SidebarItem[]) ?? `/${entry}/`,
        activeMatch: `^/(${[entry, ...embedded].join('|')})/`,
      },
    ]
  })

  return { nav, sidebar }
}
