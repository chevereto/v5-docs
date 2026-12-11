import type { Menu } from './navigation'

/**
 * Site menu: top nav and sidebar entries. Logic lives in navigation.ts.
 *
 * Every label map lists `page.md` files and `folder/` subfolders: the key order
 * is the menu order. A key that is a URL adds an external link at that spot. Any .md file or folder on disk that is not listed is still
 * shown, appended alphabetically, using its frontmatter `title` or first `# H1`.
 */
export default {
  /** Top-level section folders. */
  sections: {
    'introduction/': 'Get started',
    'guides/': 'Installation guides',
    'application/': 'Application',
    'developer/': 'Developer',
    'api/': 'API',
  },

  /** Folders inside the sections, keyed by their path from the docs root. */
  folders: {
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
      'chevereto-free.md': 'Chevereto Free',
    },
    'introduction/changelog': {
      'welcome-back.md': 'Welcome back',
      '5.0.md': 'Pachuco (5.0)',
    },

    application: {
      'features/': 'Features',
      'installing/': 'Installing & Updating',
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
      'README.md': 'Overview',
      'https://schwager.chevereto.com/latest/api.html': 'Reference',
      'tenants/': 'Tenants API',
      '1/': 'API V1 (legacy)',
    },
    'api/tenants': {
      'README.md': 'Overview',
      'signing.md': 'Request signing',
      'https://schwager.chevereto.com/latest/tenants-api.html': 'Reference',
    },
    'api/1': {
      'README.md': 'Overview',
      'file-upload.md': 'File upload',
      'migrate.md': 'Migrate to V5',
    },

    guides: {
      'README.md': 'Overview',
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
  },

  /**
   * Sections shown as a group inside another section's sidebar (and nav entry),
   * placed after the given entry. Their pages keep their own URLs.
   */
  embeds: {
    guides: { into: 'application', after: 'installing/' },
  },

  /**
   * Sections whose root pages are shown in the sidebar as a group with this
   * title, placed where the first root page is. Their pages keep their URLs.
   */
  rootGroups: {
    api: 'API V5',
  },

  /**
   * Top nav, in order. A string is a section: its entry links to the section's
   * first page. An object is a hand-written nav item.
   */
  nav: [
    'introduction',
    'application',
    'developer',
    'api',
    {
      text: 'Resources',
      items: [
        {
          text: 'Manuals',
          items: [
            { text: 'Admin manual', link: 'https://v5-admin.chevereto.com/' },
            { text: 'User manual', link: 'https://v5-user.chevereto.com/' },
          ],
        },
        {
          text: 'Chevereto',
          items: [
            { text: 'Website', link: 'https://chevereto.com' },
            { text: 'Community', link: 'https://chevereto.com/community/' },
            { text: 'Discord', link: 'https://chevereto.com/go/discord' },
          ],
        },
      ],
    },
    {
      text: 'V5',
      items: [
        { text: 'V4 docs', link: 'https://v4-docs.chevereto.com/' },
        { text: 'V3 docs', link: 'https://v3-docs.chevereto.com/' },
      ],
    },
  ],
} satisfies Menu
