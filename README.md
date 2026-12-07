# Ammorack app

Michele's task board, components and carts, as a phone and computer app (PWA).
Address: https://mikesigno.github.io/ammorack/

## How it works
- The page (index.html + app.js) is the same code as the Ammorack page in Google Apps Script.
- Since Code.gs 7 Dec 2026 the Google page reads its files from here (GitHub Pages): gas/Index.html (the page shell
  with the Apps Script loader) and app.js. So a merged pull request updates the Google page and the app together;
  nothing needs copying into Drive. Index.html and app.js in the Drive folder are only the fallback if GitHub is down.
- api.js sends each call to the Ammorack Code.gs web app (doPost) with the secret key.
  The key is not in this repository: each device gets it once from the setup link (Code.gs > setupApp emails it).
- sw.js keeps the page files on the device, so the app opens at once, also with no signal.
- The board data is in the Ammorack Google Sheet. Nothing from the board is in this repository.

## Update the app
python3 tools/build_app.py gas/Index.html app.js app_src . <Code.gs web app /exec address>
then commit and push. Phones get the new files in the background and use them at the next open.

## Files
- index.html, app.js, api.js, sw.js, manifest.webmanifest, icon-*.png: the built app (served by GitHub Pages)
- gas/Index.html: the page shell for the Google page (source of index.html)
- app_src/: the app-only files before the build (api.js and sw.js templates, manifest, icons)
- tools/build_app.py: makes the app from Index.html + app.js
- tools/test_pwa.py + tools/fake_server.py: local test with a fake Code.gs
