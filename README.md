## Description

Sample app used to generate photo collage in the browser (no lib, no account, ...).

Made to be used by anyone on an iPhone: pick 2 to 4 photos, the collage is ready, then save or send it. Touch a photo to move, zoom, swap, replace or remove it.

The first version was generated using ChatGPT 5.2 and the two following prompts:

```
# prompt 1
how can i make a simple photo collage app in full web javascript (deployed statically on github pages) ?

# prompt 2
It's a good start. Now can you add: 
- Drag & drop reordering 
- multiple layout: 2 verticaly, 2 horizontaly, 2 square on top and 1 big horizontaly, 1 big verticaly and 2 square on the right 
- Per-photo controls: rotate, zoom, focal point (store transform per image)
```

## Offline and install

It is a PWA (`manifest.webmanifest` + `sw.js`): after a first visit it works offline, and it can be installed on iPhone, Android and desktop. Files are served from the cache and refreshed in the background, so a new version shows up on the next launch. Requires HTTPS or `localhost`. A new file needed offline must be added to `FILES` in `sw.js`.

## Getting started

* use it on [Gitlab Pages](https://fdubrez.github.io/photo-grid/)
* just open `index.html` file in your browser
* a simple live reload server can be launched using `npx live-server .`
