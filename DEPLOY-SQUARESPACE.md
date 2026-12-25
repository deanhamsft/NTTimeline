# Deploy on Squarespace

Put the Gospel Timeline on a page of a Squarespace site you already have. Squarespace 7.1 has no developer mode, and it will not run this folder as the website. You upload the paintings, then paste the page into one Code block.

These steps follow Squarespace Help Center articles current as of October–December 2026. Menu names can move. Custom code is outside Squarespace support.

The other guide is `DEPLOY-SUBSPLASH.md`. The picture addresses are different on each host, so keep a separate paste for each one.

## What has to be true first

The timeline is JavaScript. A Code block runs JavaScript on the Core, Plus, and Advanced plans, and on some older Business and Commerce plans. On the Basic plan the block can hold the code, and visitors still will not get a working timeline.

Confirm the plan under billing settings before you build the page. The plan list is in [Choose the right Squarespace plan](https://support.squarespace.com/hc/en-us/articles/206536797-Choose-the-right-Squarespace-plan).

Use a blank layout page. A blog post, store page, or other collection page will not let you hide the header, and an index page often keeps a Code block from running.

## Leave the project folder alone

`index.html` still opens from the `NTTimeline` folder by double-click. Edit copies when you prepare the paste. The folder on your computer is the source. The Squarespace page is a second copy.

You need:

| File | What you do with the copy |
| --- | --- |
| `css/styles.css` | Scope it so it styles the timeline only, and point the scrollwork picture at Squarespace |
| `js/backgrounds.js` | Point each painting at Squarespace |
| `js/manuscripts.js` | Point each card photograph at Squarespace |
| `js/data.js` | Paste as-is |
| `js/crossrefs.js` | Leave it out of the paste. It is about 700 KB, above the Code block limit. The local page loads it |
| `js/app.js` | Paste as-is |
| `index.html` | Copy the timeline markup only |
| `img/bg/*.jpg` and `img/elegant-black-white-scrollwork-background.jpg` | Upload these 13 pictures |
| `img/ms/*.jpg` | Upload these 187 manuscript pages the same way |

The code you will paste is about 210 KB. A Code block allows 400 KB, about 300,000 characters, so this page fits. The pictures do not count toward that limit. They are uploaded on their own.

## Upload the 13 pictures

Squarespace’s asset library is for image blocks. The timeline needs a direct address it can load from CSS and JavaScript. Use Custom Files, which accepts `.jpg` and gives you that address. Each of these files is under Squarespace’s 20 MB upload limit.

1. Open the Custom CSS panel: [Add custom CSS to your site](https://support.squarespace.com/hc/en-us/articles/206545567-Add-custom-CSS-to-your-site).
2. Click **Custom Files**. On version 7.0 the button says **Manage Custom Files**. If the upload window does not open, allow pop-ups for Squarespace.
3. Click **Add images or fonts** and upload all 13 files. Their names already use letters, numbers, and hyphens.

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

To copy an address, click in the site-wide CSS box, then click the file. Squarespace pastes a direct URL at the cursor. Copy that URL into a note, then delete it from the site-wide CSS box. Repeat for each file. Save the Custom CSS panel only after the box is empty again. CSS left in that panel applies to the whole site.

Each URL should start with `https://`. Open it in a browser tab and confirm the picture loads before you continue. Squarespace assigns these addresses. You cannot rename them.

## Prepare the CSS copy

Open a copy of `css/styles.css`. Make these four edits. They keep the timeline full-height inside the Squarespace page and leave the rest of the site’s header, footer, and scrolling alone.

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

If you keep the Squarespace header visible, change `100vh` to `calc(100vh - 80px)` and change `80` until the overview bar sits at the bottom of the window.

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

Put the Squarespace URL inside the quotes:

```css
url("https://the-url-squarespace-pasted") center / cover no-repeat;
```

## Prepare the paintings list

Open a copy of `js/backgrounds.js`. Replace every `src` value with the matching Squarespace URL. A finished line looks like this:

```javascript
src: "https://the-url-squarespace-pasted",
```

`ethiopian-mary.jpg` appears twice. Both lines get the same URL. Leave `credit` and `href` as they are. Those credits stay linked to Wikimedia Commons.

## Manuscript photographs

Upload every file in `img/ms/` the same way as the paintings, through Custom Files. There are 187 photographs, about 10 MB together. Each file is under the 20 MB limit. Uploading them one by one is slow. They stay outside the Code block.

Open a copy of `js/manuscripts.js`. Replace every `src` value with the matching Squarespace URL, the same way as `backgrounds.js`. Leave `MANUSCRIPT_CREDIT` as it is. That credit stays linked to the Internet Archive.

## Build one paste file

Create a file named `squarespace-paste.html` on your computer. Put the pieces in this order. The four scripts have to stay in this order because each one uses the one before it.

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

Leave `js/crossrefs.js` out of this paste. The harvested list is about 700 KB, larger than the Code block. A cross-reference written as the third argument of `p()` still appears. The local page loads `js/crossrefs.js` before `js/app.js`.

From `index.html`, copy the `<div class="app" id="app">` element and the `<noscript>` line under it. Leave out the doctype, `html`, `head`, `body`, the font links at the top (they are already above), and the `<script src="js/...">` lines at the bottom. Those paths exist only on your computer.

The font links ask Google for Fraunces and Outfit. If Squarespace drops them, the timeline uses Palatino, Georgia, and the system sans-serif.

## Add the page

1. Open the Pages panel and add a blank layout page. Name it, and set the URL slug you want, such as `timeline`.
2. Keep the page out of an index. On version 7.0, Ajax loading can also stop a Code block from running.
3. Open page settings, click **Navigation**, and turn off **Show Header** and **Show Footer** if you want the timeline to fill the window. Those toggles exist on layout pages in version 7.1. Collection pages do not have them. The steps are in [Build your site header](https://support.squarespace.com/hc/en-us/articles/360000667707-Build-your-site-header).
4. Edit the page. Use one section. In the section’s design settings, set the padding to zero if a padding control is there, and let the section use the full width.
5. Add one **Code** block. Drag it so it spans the whole section grid. The steps for the block are in [Add custom code to a page with code blocks](https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks).
6. Open the block with the pencil icon. Set the mode to **HTML**. Leave **Display Source** off. CSS and JavaScript modes show the source as text.
7. Paste the contents of `squarespace-paste.html`. The field is large and may take a moment. Wait until the paste finishes, then save.

Use one Code block on the page. The timeline looks up the id `app`. A second copy of the block on the same page gives that id to two elements.

## View it the way a visitor will

Squarespace often hides JavaScript while you are logged in. Click **Preview in Safe Mode**, or open the page URL in a private window where you are logged out.

Check these:

- Landmark cards are on the path. Drag or scroll sideways to travel.
- The zoom slider and **Whole story** change what is on the path.
- A card opens the side panel. A passage link opens that verse on Blue Letter Bible. Those links need a network connection.
- Traveling changes the painting. The credit line in the lower left changes with it and opens Wikimedia Commons.
- A tall painting meets the top and bottom of the timeline, with scrollwork at the sides. A wide painting stays whole, with scrollwork above and below.
- On a narrow window, about the width of a phone, the path still travels sideways and a card still opens.

A link of the form `https://your-site.com/timeline#nativity` opens that scene. The word after `#` is the scene id in `js/data.js`.

## If something is wrong

The page is frozen, or the rest of the site will not scroll. The pasted CSS still contains `body { overflow: hidden; }` or `html, body { height: 100%; }`. Remove those rules from the paste and save again.

The timeline is a short band with empty Squarespace space around it. Drag the Code block to the full grid width, set the section padding to zero, and hide the header and footer on this page. Then set the `.app` height as described above.

You see the code as text. The block mode is HTML, and Display Source is off.

Nothing appears while you are logged in. Use Preview in Safe Mode, or a private window.

The block still does nothing after you log out. Move the page out of any index, log out, and look again. On version 7.0, turn Ajax loading off and look again. Squarespace describes that test in the Code block article.

Paintings, scrollwork, or the band on a card are missing. A `src` or the scrollwork `url(...)` still points at `img/...`. Replace it with the `https://` address and confirm that address opens the picture in a browser tab.

The editor will not respond, or a banner says injected code caused a preview error. Click **Disable Scripts in Preview** at the bottom of the editor. Visitors still see the code. You can turn scripts back on with **Enable Scripts in Preview**. Squarespace documents this in [Customize parts of your site with code injection](https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection).

## When the timeline changes

Edit `js/data.js` in the project folder, the same way you would for the local page. Keep each `year` greater than the one before it. An outside link in a summary or note is written `[the words readers see](https://example.com)`. A cross-reference is the third argument of a passage, for example `p("matthew", "Matthew 1:18–25", ["Isaiah 7:14"])`, and it appears under that reference in the summary pane. The longer list in `js/crossrefs.js` stays on the local page. Leave Scripture wording out of the summaries. The page links to the NKJV on Blue Letter Bible and does not copy it.

Then replace the matching `<script>` or `<style>` in `squarespace-paste.html`, paste the whole file into the Code block again, and save. A new painting or manuscript page also needs a new Custom Files upload and a new `src` line.

Squarespace support will not troubleshoot this block. If the block is refused for size, the paste has passed 400 KB. Shorten the copy you paste, or split the work by keeping the pictures on Custom Files, which they already are.
