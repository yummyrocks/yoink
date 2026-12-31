import { isAuthorSortedStore, alwaysSaveAsStore, parseFilenameTemplate, filenameTemplateStore, trimHandleStore, conflictActionStore} from "@/lib/utils";


export default defineBackground(() => {
  browser.runtime.onMessage.addListener(async({type, imgId, handle, src, fileExtension})=>{
    
    const isAuthorSorted = await isAuthorSortedStore.getValue()
    let alwaysSaveAs = await alwaysSaveAsStore.getValue()
    const filenameTemplate = await filenameTemplateStore.getValue()
    const trimHandle = await trimHandleStore.getValue()
    const conflictAction = await conflictActionStore.getValue()
    

    if (type === "SAVE_FILE") {


      let fileName= parseFilenameTemplate(filenameTemplate, handle, imgId, trimHandle, isAuthorSorted)
      console.log(fileName)
      await browser.downloads.download({
        url: src,
        filename:`${fileName}.${fileExtension}`,
        saveAs: alwaysSaveAs,
        conflictAction
      });
  }
  })
});
