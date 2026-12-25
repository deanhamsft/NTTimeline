# Deploy on Subsplash

Put the Gospel Timeline on a page of a Subsplash website built with SnapPages. SnapPages runs HTML, CSS, and JavaScript in the browser. It will not run this folder as the website, and it will not run PHP or other server-side code.

These steps follow Subsplash Support articles current as of February–June 2026. Menu names can move. Custom code is outside SnapPages support. Subsplash asks you to use Chrome or Firefox for the editor. Safari is more likely to mishandle a paste this large.

This is the website. The Subsplash app and its custom feeds are a separate product. Publishing this page does not place the timeline in the app. Visitors reach it by opening the website page.

The other guide is `DEPLOY-SQUARESPACE.md`. The picture addresses are different on each host, so keep a separate paste for each one.

## Leave the project folder alone

`index.html` still opens from the `NTTimeline` folder by double-click. Edit copies when you prepare the paste. The folder on your computer is the source. The SnapPages page is a second copy.

You need:

| File | What you do with the copy |
| --- | --- |
| `css/styles.css` | Scope it so it styles the timeline only, and point the scrollwork picture at SnapPages |
| `js/backgrounds.js` | Point each painting at SnapPages |
| `js/manuscripts.js` | Point each card photograph at SnapPages |
| `js/data.js` | Paste as-is |
| `js/crossrefs.js` | Leave it out of the paste. It is about 700 KB. The local page loads it |
| `js/app.js` | Paste as-is |
| `index.html` | Copy the timeline markup only |
| `img/bg/*.jpg` and `img/elegant-black-white-scrollwork-background.jpg` | Upload these 13 pictures |
| `img/ms/*.jpg` | Upload these 187 manuscript pages the same way |

SnapPages does not publish a size limit for a Code block. The code you will paste is about 210 KB. The editor can pause while that paste lands. Wait for it. The pictures are uploaded on their own and are not part of the paste.

## Upload the 13 pictures

SnapPages stores pictures under Storage and shows a URL for each one. That URL is what the timeline loads.

1. In SnapPages, open **Storage**, then **Images**.
2. Click **Upload Images** and upload all 13 files.
3. Select a picture. The details panel shows its URL. Copy that URL.
4. Open the URL in a browser tab and confirm the picture loads.

The image library is described in [Managing Your Website's Images](https://support.subsplash.com/en/articles/9021655-managing-your-website-s-images).

| File | Where its address goes |
| --- | --- |
| `img/elegant-black-white-scrollwork-background.jpg` | The scrollwork line in the CSS copy |
| `img/bg/berlinghiero.jpg` | `backgrounds.js`, prologue |
| `img/bg/zechariah.jpg` | Zechariah |
| `img/bg/fre-seyon.jpg` | Annunciation |
| `img/bg/ethiopian-mary.jpg` | Nativity and the temple visit at age twelve. One upload, two lines |
| `img/bg/giotto-baptism.jpg` | Baptism |
| `img/bg/giotto-cana.jpg` | Cana |
| `img/bg/giotto-lazarus.jpg` | Lazarus |
| `img/bg/giotto-entry.jpg` | Entry into Jerusalem |
| `img/bg/last-supper.jpg` | Last Supper |
| `img/bg/crucifixion.jpg` | Crucifixion, held through the resurrection morning |
| `img/bg/pentecost.jpg` | Pentecost |
| `img/bg/damascus.jpg` | Damascus road, held through the house in Rome |

## Prepare the CSS copy

Open a copy of `css/styles.css`. Make these four edits. SnapPages warns that custom CSS which changes padding, margins, or position can fight the theme. These edits keep those rules on the timeline, and they leave the host page’s own `body` alone. SnapPages documents that boundary in [Custom Code](https://support.subsplash.com/en/articles/9114488-custom-code).

1. Change the first selector from `:root {` to `.app {`.

2. Delete both of these rules:

```css
html, body {
  margin: 0;
  height: 100%;
  height: 100dvh;
  background: var(--bg);
  color: var(--ink);
  overscroll-behavior: none;
}

body {
  overflow: hidden;
  -webkit-text-size-adjust: 100%;
}
```

3. Find the `.app` rule that contains `height: 100%` and replace that rule’s opening with:

```css
.app {
  height: 100vh;
  min-height: 640px;
  overflow: hidden;
  color: var(--ink);
  display: flex;
```

Leave the rest of that rule, including the background gradients, as it is. You now have two `.app` blocks. That is valid. The first holds the colors and the font. The second holds the height.

If you keep the SnapPages header visible, change `100vh` to `calc(100vh - 80px)` and change `80` until the overview bar sits at the bottom of the window.

4. Replace the three global rules for box sizing and buttons:

```css
*,
*::before,
*::after { box-sizing: border-box; }

button, input { font: inherit; color: inherit; }

button { cursor: pointer; }
```

with:

```css
.app, .app *, .app *::before, .app *::after { box-sizing: border-box; }

.app button, .app input { font: inherit; color: inherit; }

.app button { cursor: pointer; }
```

5. Replace the scrollwork path. The line looks like this:

```css
url("../img/elegant-black-white-scrollwork-background.jpg") center / cover no-repeat;
```

Put the SnapPages image URL inside the quotes:

```css
url("https://the-url-from-storage") center / cover no-repeat;
```

## Prepare the paintings list

Open a copy of `js/backgrounds.js`. Replace every `src` value with the matching Storage URL. A finished line looks like this:

```javascript
src: "https://the-url-from-storage",
```

`ethiopian-mary.jpg` appears twice. Both lines get the same URL. Leave `credit` and `href` as they are. Those credits stay linked to Wikimedia Commons.

## Manuscript photographs

Upload every file in `img/ms/` the same way as the paintings, through Storage. There are 187 photographs, about 10 MB together. Uploading them one by one is slow. They stay outside the Code block.

Open a copy of `js/manuscripts.js`. Replace every `src` value with the matching Storage URL, the same way as `backgrounds.js`. Leave `MANUSCRIPT_CREDIT` as it is. That credit stays linked to the Internet Archive.

## Build one paste file

Create a file named `subsplash-paste.html` on your computer. Put the pieces in this order. The four scripts have to stay in this order because each one uses the one before it.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* the edited styles.css */
</style>

<!-- from index.html: the <div class="app" id="app"> block,
     through the </div> that closes it, then the <noscript> line -->

<script>
/* data.js, the whole file */
</script>
<script>
/* the edited backgrounds.js, the whole file */
</script>
<script>
/* the edited manuscripts.js, the whole file */
</script>
<script>
/* app.js, the whole file */
</script>
```

Leave `js/crossrefs.js` out of this paste. The harvested list is about 700 KB. A cross-reference written as the third argument of `p()` still appears. The local page loads `js/crossrefs.js` before `js/app.js`.

From `index.html`, copy the `<div class="app" id="app">` element and the `<noscript>` line under it. Leave out the doctype, `html`, `head`, `body`, and the `<script src="js/...">` lines at the bottom. Those paths exist only on your computer.

The font links ask Google for Fraunces and Outfit. If the block drops them, put the same three `<link>` lines in the page’s header code, described below. The timeline also works in Palatino, Georgia, and the system sans-serif.

## Add the page

1. Open **Pages** and create a page. Put it in **Navigation** if it should appear in the menu, or in **Online** if people should reach it only by the link. Page lists are described in [Page Management](https://support.subsplash.com/en/articles/9021015-page-management).
2. Edit the page in Chrome or Firefox. How the editor is organized is in [Editing a page](https://support.subsplash.com/en/articles/8955110-editing-a-page).
3. Use one section. Add one **Code** block and drop it in that section. [Adding Third-Party Widgets](https://support.subsplash.com/en/articles/9021101-adding-third-party-widgets) shows the same block.
4. Paste with the keyboard, Ctrl+V on Windows. SnapPages does not support right-click paste in this field. Give the snippet a title you will recognize, such as `Gospel timeline`.
5. Hover the block and open **Block Options**. Clear any maximum width so the timeline can use the page width. Block options are listed in [Overview of Blocks](https://support.subsplash.com/en/articles/9021089-overview-of-blocks).
6. Save. Saving stores the editor copy and also stores the snippet under **Storage → Code**, where you can edit it later. [Managing Your Site's Code Snippets](https://support.subsplash.com/en/articles/9062299-managing-your-site-s-code-snippets) describes that library.
7. Click **Publish**. Save alone leaves the live site unchanged.

Use one Code block on the page. The timeline looks up the id `app`. A second copy of the block on the same page gives that id to two elements.

## Header, footer, and fonts for this page only

To let the timeline fill the window on this page, hide the SnapPages header and footer here. Leave **Settings → CODE** alone. That area applies to the whole website.

1. Open this page’s settings and choose the **Code** tab. You can do that from the page editor or from the pages list. The tab is described in [Overview of Page Settings](https://support.subsplash.com/en/articles/9021020-overview-of-page-settings).
2. In the header field, add:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  #sp-header { display: none !important; }
  #sp-footer { display: none !important; }
</style>
```

3. Save the page settings, then **Publish** again.

Those two selectors are the ones Subsplash documents in [Remove Header/Footer](https://support.subsplash.com/en/articles/9118985-remove-header-footer). Keeping them in the page Code tab limits them to this page. If you want the site header to stay, omit the `#sp-header` and `#sp-footer` rules and use the shorter `.app` height described above.

## View the live page

Open the published URL. The editor preview is a useful check, and the live page is the one visitors get.

Check these:

- Landmark cards are on the path. Drag or scroll sideways to travel.
- The zoom slider and **Whole story** change what is on the path.
- A card opens the side panel. A passage link opens that verse on Blue Letter Bible. Those links need a network connection.
- Traveling changes the painting. The credit line in the lower left changes with it and opens Wikimedia Commons.
- A tall painting meets the top and bottom of the timeline, with scrollwork at the sides. A wide painting stays whole, with scrollwork above and below.
- On a narrow window, about the width of a phone, the path still travels sideways and a card still opens. SnapPages also has a separate mobile layout. Open the page on a phone, or use the editor’s phone view, and confirm the Code block is visible there. [Editing for Mobile & Tablet](https://support.subsplash.com/en/articles/9126306-editing-for-mobile-tablet) covers that layout.

A link of the form `https://your-site.com/timeline#nativity` opens that scene. The word after `#` is the scene id in `js/data.js`.

## If something is wrong

The whole website lost its header. The hide rules were added under **Settings → CODE**. Remove them there. Put them in this page’s Code tab if you still want them on the timeline page, then publish.

The page is frozen, or the rest of the site will not scroll. The pasted CSS still contains `body { overflow: hidden; }` or `html, body { height: 100%; }`. Remove those rules from the snippet and publish again.

The timeline is a narrow column. Open Block Options and clear the maximum width. Shorten the section padding in the section settings if the theme added a large empty band.

You see the code as text, or the block is empty. Paste again with Ctrl+V, into a Code block. Save, then Publish.

The theme’s fonts or colors show through. SnapPages’ theme CSS can override a rule. Extra overrides belong under `.app`, in the pasted stylesheet. Subsplash support will not debug that conflict.

Paintings, scrollwork, or the band on a card are missing. A `src` or the scrollwork `url(...)` still points at `img/...`. Replace it with the Storage URL and confirm that address opens the picture in a browser tab.

## When the timeline changes

Edit `js/data.js` in the project folder, the same way you would for the local page. Keep each `year` greater than the one before it. An outside link in a summary or note is written `[the words readers see](https://example.com)`. A cross-reference is the third argument of a passage, for example `p("matthew", "Matthew 1:18–25", ["Isaiah 7:14"])`, and it appears under that reference in the summary pane. The longer list in `js/crossrefs.js` stays on the local page. Leave Scripture wording out of the summaries. The page links to the NKJV on Blue Letter Bible and does not copy it.

Then replace the matching `<script>` or `<style>` in `subsplash-paste.html`. Update the snippet from **Storage → Code**, or paste into the Code block again. Save, then **Publish**. A new painting or manuscript page also needs a new image upload and a new `src` line.
