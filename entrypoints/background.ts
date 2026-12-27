export default defineBackground(() => {
  console.log('Hello background!', { id: browser.runtime.id });
  // await browser.downloads.download({
  //   url: 
  //   filename:
  // })
});
