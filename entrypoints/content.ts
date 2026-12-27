import { createElement } from "react";

export default defineContentScript({
  matches: ["https://x.com/*"],
  main() {
    
    function getHandle(post: HTMLLIElement){
      const accountHeader = post.querySelector(
          'div[class^="@container/post"]',
      );
  
      if (accountHeader) {
          const spanLists = accountHeader.querySelectorAll("span");
          const twitterHandle = Array.from(spanLists).find((elements) => {
            return elements.textContent.trim().startsWith("@");
          });
  
          return twitterHandle?.textContent
      }
    }
  
    function getImgSource(post:HTMLLIElement){
      const postAttachments = post.querySelector('div[id$="-attachments"]');
      const imgSource = postAttachments?.querySelector("img");
      if(imgSource?.src.includes("video_thumb")) return null
      console.log(imgSource?.src)
      return imgSource?.src;
    }

    const posts = document.querySelectorAll<HTMLLIElement>(
      'li[data-key^="tweet-"]',
    );

    const downloadContianer = document.createElement('div');
    const downloadButton = document.createElement('button');
    downloadButton.type = "button"
    downloadButton.addEventListener("click", ()=>{
      // download logic here
    })
    downloadButton.innerHTML = `
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
    `
    if (posts) {
      for (const post of posts) {
        const handle = getHandle(post);
        const imgSource = getImgSource(post)
      }
    }

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;

          if (node.matches("li")) {
            const post = node

            const handle = getHandle(post);
            const imgSource= getImgSource(post);

          }
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  },
});
