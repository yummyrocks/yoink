import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: {
    permissions: ['downloads', 'storage'],
    icons:{
      16: "icon/yoink-16.webp",
      32: "icon/yoink-32.webp",
      64: "icon/yoink-64.webp",
      128: "icon/yoink-128.webp"
    }
  },
});
