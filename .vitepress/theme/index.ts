import { h } from 'vue'
import { withBase } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './custom.css'

export default {
  extends: DefaultTheme,
  // Same as the old .vuepress/theme/layouts/Layout.vue: Chevereto Cloud banner on top of the sidebar.
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'sidebar-nav-before': () =>
        h(
          'a',
          {
            class: 'cloud-promo',
            href: 'https://cloud.chevereto.com',
            target: '_blank',
            rel: 'noopener noreferrer',
          },
          [h('img', { src: withBase('/products/cloud/social-preview.png'), alt: 'Chevereto Cloud' })],
        ),
    }),
} satisfies Theme
