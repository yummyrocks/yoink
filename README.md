# Yoink

<div align="center">
  <img src="public/icon/yoink-128.webp" alt="i{code}" width="128" />
</div>

A firefox browser extension that lets you download images from twitter at their highest resolution, with the author's twitter handle in the filename. It hasn't been published to the firefox's extension store, so you have to install it yourself using the .zip files in the [release page](https://github.com/yummyrocks/yoink/releases)

### Temporary installation

Because this beta build is unsigned, load it as a temporary add-on. Firefox removes temporary add-ons when you close the browser, so repeat steps 2-4 after restarting.

1. Download `wxt-react-starter-0.0.0-firefox.zip` from the Assets section below.
2. Open `about:debugging#/runtime/this-firefox` in your browser's address bar.
3. Click **Load Temporary Add-on...**.
4. Select the downloaded `.zip` file.

# Roadmap

Things i want to do / plan on doing

- Release it officialy on firefox's extension store
- Chromium version
- Scan the timeline for images, and have a one click `Download All` button
- Support for other sites (Pixiv, danbooru, etc)

# Why

I made this because i use arts made by artists on twitter, but i also like to keep track who made them, so i put their handle in the file name like `by <twitterHandle>` but that got tiring and kinda tedious. So i made yoink.

An artist friend of mine said that he also needs this because he uses other artist's art for refrence or to study, and that made me a little bit more motivated to develop this further. Originally i was gonna make this fit my use case and then that was it, but my friend had some feature requests and i thought why not, theyre good features anyway.

I am also using this as learning opportunity, since i have never made a browser extension before and most of my projects before this has been simple CRUD web apps. All of the code was written by me, AI was only used a teacher, so that i can get feedback faster and learn faster. If you like to see how im limiting my AI use see [AGENTS.md](AGENTS.md)

# Screenshots

<div align="center">
  <img src="assets/settings-preview.png" alt="i{code}" width="500" />
</div>
<div align="center">
  <img src="assets/twitter-action-bar.png" alt="i{code}" width="500" />
</div>