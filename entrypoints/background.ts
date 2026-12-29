import { addListener } from "node:cluster";

export default defineBackground( async () => {
  console.log('Hello background!', { id: browser.runtime.id });

  browser.runtime.onMessage.addListener(async({type, imgId, handle, src, fileExtension})=>{
    if (type === "SAVE_FILE") {
    await browser.downloads.download({
      url: src,
      filename: `${handle} ${imgId}.${fileExtension}`,
      saveAs:false
    });
  }
  })
});
