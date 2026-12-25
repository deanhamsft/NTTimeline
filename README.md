# The Gospel Timeline

A static page. Nothing to install, and nothing to build.

## Open the file

1. Open the `NTTimeline` folder.
2. Double-click `index.html`.

It opens in your default browser. The address looks like `file:///F:/NTTimeline/index.html` on Windows.

Any current browser works: Edge, Chrome, Firefox, or Safari. JavaScript must be enabled. That is the default.

## What you should see

The title **The Gospel Timeline**, filters for the four gospels and Acts, and a horizontal path of landmark cards. Drag or scroll sideways to travel. Use the zoom slider, or **Whole story**, to pull back and see the full arc.

Passage links open the NKJV on Blue Letter Bible, so those need a network connection. The page itself does not.

## Fonts

The page asks Google Fonts for Fraunces and Outfit. Offline, or if that request is blocked, the browser uses Palatino, Georgia, and the system sans-serif. The timeline still works.

## Optional local server

You do not need one. Use a server only if you want an `http://localhost` address.

From this folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

If `python` is not on your PATH, try `py -m http.server 8080`. Stop the server with Ctrl+C.

## Files

| File | Role |
| --- | --- |
| `index.html` | The page |
| `css/styles.css` | Layout and appearance |
| `js/data.js` | Eras and scenes |
| `js/backgrounds.js` | Paintings that follow the center of the story |
| `js/manuscripts.js` | Codex Vaticanus pages matched to each card |
| `js/crossrefs.js` | Cross-references harvested from Blue Letter Bible |
| `js/app.js` | Timeline behavior |
| `img/bg/` | Public-domain paintings used behind the timeline |
| `img/ms/` | Public-domain facsimile photographs on the cards |

Edit `js/data.js` to add or change a scene, then refresh the browser. Keep events in story order, and keep each `year` greater than the one before it. Do not paste NKJV text into the summaries. A cross-reference is the third argument of a passage, for example `p("matthew", "Matthew 1:18–25", ["Isaiah 7:14"])`. It appears under that reference in the summary pane. `js/crossrefs.js` lists the cross-references Blue Letter Bible links from each verse, under that same passage.
