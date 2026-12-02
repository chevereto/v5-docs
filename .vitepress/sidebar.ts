import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

/**
 * Sidebar structure (replaces the old naming.php + sorting.php files).
 *
 * Keys are folder paths relative to the docs root. Each `items` object maps a
 * file (`page.md`) or subfolder (`folder/`) to its sidebar label, and the key
 * order is the sidebar order.
 *
 * Any .md file or folder that exists on disk but is not listed here is still
 * shown, appended alphabetically, using its frontmatter `title` or first `# H1`.
 */
export const structure: Record<string, Record<string, string>> = {
  '': {
    'introduction/': 'Intro',
    'application/': 'App',
    'developer/': 'Dev',
    'api/': 'API',
    'guides/': 'Guides',
  },

  introduction: {
    'get-started/': 'Get started',
    'editions/': 'Editions',
    'changelog/': 'Changelog',
  },
  'introduction/get-started': {
    'welcome.md': 'Welcome',
    'links.md': 'Links',
    'contributing.md': 'Contributing',
    'copyright.md': 'Copyright',
  },
  'introduction/editions': {
    'compare.md': 'Compare editions',
    'chevereto-pro.md': 'Chevereto Pro',
    'chevereto-lite.md': 'Chevereto Lite',
    'chevereto-free.md': 'Chevereto Free',
  },
  'introduction/changelog': {
    'welcome-back.md': 'Welcome back',
    '5.0.md': 'Pachuco (5.0)',
  },

  application: {
    'installing/': 'Installing & Updating',
    'features/': 'Features',
    'configuration/': 'Configuration',
    'stack/': 'Stack',
    'reference/': 'Reference',
  },
  'application/installing': {
    'installation.md': 'Installation',
    'updating.md': 'Updating',
    'upgrading.md': 'Upgrading',
  },
  'application/configuration': {
    'configuring.md': 'Configuring',
    'environment.md': 'Environment',
    'multitenancy.md': 'Multitenancy',
  },
  'application/features': {
    'README.md': 'Overview',
    'users.md': 'Multi-user',
    'tenants.md': 'Multi-tenant',
    'storage.md': 'Multi-storage',
    'languages.md': 'Multi-language',
    'login-providers.md': 'Multi-provider login',
  },
  'application/stack': {
    'operating-system.md': 'Operating system',
    'php.md': 'PHP',
    'mysql-server.md': 'MySQL Server',
    'web-server.md': 'Web Server',
    'redis.md': 'Redis',
    'utilities.md': 'Utilities',
    'cron.md': 'CRON',
  },
  'application/reference': {
    'cli.md': 'CLI',
    'encryption.md': 'Encryption',
    'errors.md': 'Errors',
    'security.md': 'Security',
  },

  developer: {
    'how-to/': 'How-to',
    'customization/': 'Customization',
  },
  'developer/how-to': {
    'debug.md': 'Debug',
    'repl.md': 'REPL',
    'troubleshoot.md': 'Troubleshoot',
  },
  'developer/customization': {
    'language.md': 'Language',
    'routes.md': 'Routes',
    'theme.md': 'Theme',
  },

  api: {
    '4/': 'API V4',
    '1/': 'API V1',
  },
  'api/4': {
    'authorization.md': 'Authorization',
    'tenants.md': 'Tenants',
  },
  'api/1': {
    'file-upload.md': 'File upload',
  },

  guides: {
    'README.md': 'Installation guides',
    'docker/': 'Docker',
    'server/': 'Install on Server',
    'cpanel/': 'Install on cPanel',
    'plesk/': 'Install on Plesk',
  },
  'guides/docker': {
    'README.md': 'Install on Docker',
    'pure-docker.md': 'Install on Pure Docker',
  },
  'guides/server': {
    'vps.md': 'VPS',
  },
  'guides/cpanel': {
    'README.md': 'Introduction',
    'php.md': 'PHP',
    'database.md': 'Database',
    'app-files.md': 'App files',
    'ffmpeg.md': 'FFmpeg',
    'cron.md': 'CRON',
  },
  'guides/plesk': {
    'README.md': 'Introduction',
    'php.md': 'PHP',
    'database.md': 'Database',
    'app-files.md': 'App files',
    'ffmpeg.md': 'FFmpeg',
    'cron.md': 'CRON',
  },
}

/** Top-level sections that get a nav entry. */
export const navSections = ['introduction', 'application', 'developer', 'api', 'guides']

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ignored = new Set(['node_modules', 'public', 'src'])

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

/** Entries of a folder (`x.md` / `x/`), configured ones first in their order, the rest alphabetically. */
function entries(dir: string): string[] {
  const abs = path.join(root, dir)
  const onDisk = fs
    .readdirSync(abs, { withFileTypes: true })
    .filter((d) => !d.name.startsWith('.') && !ignored.has(d.name))
    .flatMap((d) => (d.isDirectory() ? [d.name + '/'] : d.name.endsWith('.md') ? [d.name] : []))
  const configured = Object.keys(structure[dir] ?? {}).filter((k) => onDisk.includes(k))
  const rest = onDisk.filter((k) => !configured.includes(k)).sort()
  return [...configured, ...rest]
}

function items(dir: string): DefaultTheme.SidebarItem[] {
  return entries(dir).map((entry) => {
    const rel = dir ? `${dir}/${entry}` : entry
    const label = structure[dir]?.[entry]
    if (entry.endsWith('/')) {
      const sub = rel.slice(0, -1)
      return { text: label ?? entry.slice(0, -1), collapsed: false, items: items(sub) }
    }
    return { text: label ?? titleOf(path.join(root, rel)), link: toLink(rel) }
  })
}

function firstLink(list: DefaultTheme.SidebarItem[]): string | undefined {
  for (const item of list) {
    if (item.link) return item.link
    const nested = item.items && firstLink(item.items)
    if (nested) return nested
  }
}

const sections = entries('').filter((e) => e.endsWith('/')).map((e) => e.slice(0, -1))

export const sidebar: DefaultTheme.SidebarMulti = Object.fromEntries(
  sections.map((section) => [`/${section}/`, items(section)]),
)

export const nav: DefaultTheme.NavItem[] = navSections
  .filter((s) => sections.includes(s))
  .map((s) => ({
    text: structure[''][`${s}/`] ?? s,
    link: firstLink(sidebar[`/${s}/`] as DefaultTheme.SidebarItem[]) ?? `/${s}/`,
    activeMatch: `^/${s}/`,
  }))
