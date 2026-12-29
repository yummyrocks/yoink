export { cn } from "cn"
import { storage } from 'wxt/utils/storage';

export const alwaysSaveAsStore = storage.defineItem<boolean>('local:alwaysSaveAs',{
  fallback: true
})
export const isAuthorSortedStore = storage.defineItem<boolean>('local:isAuthorSorted',{
  fallback: true
})