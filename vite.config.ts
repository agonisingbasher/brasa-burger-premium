import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { restaurant } from './src/config';

// Metadados estáticos no HTML publicado (inclusive para crawlers sem JavaScript).
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]!));
const brandMetadata: Plugin = {
  name: 'brand-metadata',
  transformIndexHtml: {
    order: 'pre',
    handler(html) {
      const tags: Record<string, string> = {
        BRASA_TITLE: restaurant.name + ' — ' + restaurant.tagline,
        BRASA_DESCRIPTION: restaurant.name + ' — ' + restaurant.description,
        BRASA_THEME_COLOR: restaurant.colors.background,
        BRASA_SITE_URL: restaurant.siteUrl,
        BRASA_SOCIAL_IMAGE: new URL(restaurant.socialImage, restaurant.siteUrl).href,
      };
      return html.replace(/%(BRASA_[A-Z_]+)%/g, (token, key: string) => tags[key] === undefined ? token : escapeHtml(tags[key]));
    },
  },
};
export default defineConfig({plugins:[brandMetadata,react()],base:'./'});
