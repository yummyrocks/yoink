import { isAuthorSortedStore, alwaysSaveAsStore, parseFilenameTemplate, filenameTemplateStore} from "@/lib/utils";


export default defineBackground(() => {
  browser.runtime.onMessage.addListener(async({type, imgId, handle, src, fileExtension})=>{
    
    const isAuthorSorted = await isAuthorSortedStore.getValue()
    let alwaysSaveAs = await alwaysSaveAsStore.getValue()
    const filenameTemplate = await filenameTemplateStore.getValue()
    
    
    if (type === "SAVE_FILE") {
      let fileName= parseFilenameTemplate(filenameTemplate, handle, imgId)
      if (isAuthorSorted) {
        fileName = `${handle}/${imgId}`
        alwaysSaveAs = false
      }
      console.log(fileName)
        await browser.downloads.download({
        url: src,
        filename:`${fileName}.${fileExtension}`,
        saveAs: alwaysSaveAs,
        conflictAction: "uniquify"
      });
  }
  })
});
