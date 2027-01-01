import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: ({browser}) => ({
    permissions: ['downloads', 'storage'],
    ...(browser === 'firefox' &&{
      browser_specific_settings:{
        id: "yoink@yummy.rocks",
        strict_min_version: '140.0',
        data_collection_permissions: {
            required: ['none'],
        },
      }
    }),
    icons:{
      16: "icon/yoink-16.webp",
      32: "icon/yoink-32.webp",
      64: "icon/yoink-64.webp",
      128: "icon/yoink-128.webp"
    }
  }),
});
