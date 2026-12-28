import { createElement } from "react";

export default defineContentScript({
  matches: ["https://x.com/*"],
  runAt:"document_start",
  main() {
    
    function getHandle(post: HTMLElement){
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
  
    function getImgSource(post:HTMLElement){
      const postAttachments = post.querySelector('div[id$="-attachments"]');
      const imgSources = postAttachments?.querySelectorAll("img");
      const imgSourceArr = []
      if(imgSources){
        for (const imgSource of imgSources){
          if(imgSource.src.includes("video_thumb") || imgSource.src.includes("profile") ) continue
          imgSourceArr.push(imgSource.src)
        }
      }
      return imgSourceArr
    }

    function appendDownloadButton(post: HTMLElement, handle:string, imgSource: string[]){
      
      function handleClick(twtHandle=handle, imgSources=imgSource){
        for (const src of imgSource) {
          const fileExtension = new URL(src).searchParams.get("format")
          const randomName = (new URL(src).pathname.split("/"))[2]
          browser.runtime.sendMessage({
            type:"SAVE_FILE",
            fileName:`${handle} ${randomName}`,
            src,
            fileExtension
          })
        }
      }

      if(!(post.querySelector('#yoink-button'))){
        const downloadContainer = document.createElement('div');
        const actionsContainer = post.querySelector('div[id$="-counts"]')
        const downloadButton = document.createElement('button');
        downloadButton.type = "button"
        downloadButton.id="yoink-button"
        downloadButton.className="transition-colors hover:text-brand text-primary h-9 px-2.5 [&>:first-child]:size-[18.75px]"
        downloadContainer.className="min-w-0"
        downloadButton.addEventListener("click", ()=>{
          handleClick()
        })
        downloadButton.innerHTML = `
        <svg
          width="18"
          height="18"
          viewBox="0 2 24 24"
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
        downloadContainer.append(downloadButton)
        actionsContainer?.append(downloadContainer)
  
      }

    }

    function addYoink(post: HTMLElement){
        const imgSource = getImgSource(post)
        if(imgSource.length > 0){
          const handle = getHandle(post);
          if (handle) {
            appendDownloadButton(post, handle, imgSource);
          } 
        }
    }

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
          for (const node of mutation.addedNodes) {
            if (!(node instanceof HTMLElement)) continue;
            const post = node.closest<HTMLElement>('li[data-key^="tweet-"]')
            
            let saved: ReturnType <typeof addYoink>

            if (!post) {
              for (const post of node.querySelectorAll<HTMLElement>('li[data-key^="tweet-"]')) {
                saved = addYoink(post);
              }
            } else { saved = addYoink(post); }
          }
        }
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  },
});
