import { isAuthorSortedStore, alwaysSaveAsStore } from "@/lib/utils";


export default defineBackground(() => {
  browser.runtime.onMessage.addListener(async({type, imgId, handle, src, fileExtension})=>{
    const isAuthorSorted = await isAuthorSortedStore.getValue()
    let alwaysSaveAs = await alwaysSaveAsStore.getValue()
    let fileName=`${handle} ${imgId}.${fileExtension}`
    if (isAuthorSorted) {
      fileName = `${handle}/${imgId}.${fileExtension}`
      alwaysSaveAs = false
    }
    if (type === "SAVE_FILE") {
    await browser.downloads.download({
      url: src,
      filename:fileName,
      saveAs: alwaysSaveAs
    });
  }
  })
});
