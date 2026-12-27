export default defineContentScript({
  matches: ['https://x.com/*'],
  main() {
    console.log('Hello content.');

    const posts = document.querySelector<HTMLLIElement>('li[data-key^="tweet-"]');
    if(posts){

      const accountHeader = posts.querySelector('div[class^="@container/post"]')
      if(accountHeader){
        const spanLists = accountHeader.querySelectorAll("span")
        const twitterHandle = Array.from(spanLists).find((elements) => {
          return elements.textContent.trim().startsWith("@");
        })

        console.log(twitterHandle?.textContent)
      }

      const postAttachments = posts.querySelector('div[id$="-attachments"]')
      const imgSource = postAttachments?.querySelector('img')
      console.log(imgSource?.src)
    }


  },
});
