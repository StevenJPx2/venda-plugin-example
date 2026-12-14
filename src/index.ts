import type { AdminPlugin } from '@venda/admin';

// One of each slot, the way a plugin outside Venda's repository writes them.
export default {
  id: 'example',
  pages: [
    {
      id: 'example.about',
      path: 'settings/example',
      title: 'Example plugin',
      section: 'settings',
      access: 'administrator',
      load: () => import('./AboutPage.vue'),
      description: 'A page from a plugin installed from outside Venda.',
      nav: { label: 'Example plugin', icon: 'i-lucide-puzzle' }
    }
  ],
  actions: [
    {
      id: 'example.copy-slug',
      label: 'Copy slug',
      icon: 'i-lucide-clipboard',
      run: ({ slug }) => navigator.clipboard.writeText(slug)
    }
  ],
  panels: [
    {
      id: 'example.fields',
      label: 'Fields filled',
      load: () => import('./FieldsPanel.vue')
    }
  ],
  blocks: [
    {
      id: 'example.aside',
      name: 'Aside',
      label: 'Aside',
      icon: 'i-lucide-panel-right',
      props: { title: '' },
      load: () => import('./AsideBlock.vue')
    }
  ],
  mediaSources: [
    {
      id: 'example.swatch',
      label: 'Colour swatch',
      icon: 'i-lucide-palette',
      load: () => import('./SwatchSource.vue')
    }
  ]
} satisfies AdminPlugin;
