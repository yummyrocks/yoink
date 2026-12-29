import { defineConfig } from 'wxt';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    permissions: ['downloads'],
    icons:{
      16: "icon/yoink-16.webp",
      32: "icon/yoink-32.webp",
      64: "icon/yoink-64.webp",
      128: "icon/yoink-128.webp"
    }
  },
});
