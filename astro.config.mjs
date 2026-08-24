// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: cambia esto por el dominio real cuando publiques el sitio.
  // Se usa para la URL canónica, og:url, og:image y el sitemap.
  site: 'https://showroompartytecate.com',
  integrations: [sitemap()],
});
