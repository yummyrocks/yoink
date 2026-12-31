export { cn } from "cn"
import { storage } from 'wxt/utils/storage';

export function parseFilenameTemplate(template:string, handle:string, imgId:string){
  const values: Record<string, string> = {
    imgid: imgId,
    handle: handle
  }
  const filename = template.replace(/\$(\w+)/g, (fullMatch, key) => {
    return values[key] ?? fullMatch;
  });
  return filename
}

export const alwaysSaveAsStore = storage.defineItem<boolean>('local:alwaysSaveAs',{
  fallback: true
})

export const trimHandleStore = storage.defineItem<boolean>('local:trimHandle',{
  fallback: false
})

export const isAuthorSortedStore = storage.defineItem<boolean>('local:isAuthorSorted',{
  fallback: false
})

export const filenameTemplateStore = storage.defineItem<string>('local:filenameTemplate',{
  fallback: "$handle $imgid"
})

export const conflictActionStore = storage.defineItem<"uniquify" | "prompt" | "overwrite">('local:conflictAction',{
  fallback: "uniquify"
})