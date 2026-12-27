export default defineContentScript({
  matches: ['https://x.com/*'],
  main() {
    console.log('Hello content.');

    const posts = document.querySelector<HTMLDivElement>('div[id^="_r_"]');
    if(posts){
      const postAttachments = posts.querySelector('img')
    }
  },
});
