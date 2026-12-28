import { addListener } from "node:cluster";

export default defineBackground( async () => {
  console.log('Hello background!', { id: browser.runtime.id });

  browser.runtime.onMessage.addListener(async(message)=>{
    if (message.type === "SAVE_FILE") {
    await browser.downloads.download({
      url: message.src,
      filename: `${message.fileName}.${message.fileExtension}`,
      saveAs:true
    });
  }
  })
});
