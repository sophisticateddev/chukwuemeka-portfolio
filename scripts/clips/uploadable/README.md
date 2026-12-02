# Uploadable clips

Scripts that record the Uploadable case study clips. They run the real app on this machine with the
product's generated test statements (a made-up "Example Bank"), never real documents, and block every
request that leaves the machine, so nothing is uploaded and no visit is counted.

Record only what is live. Check https://uploadablepdf.com/version.json for the deployed commit.
The first clip used `62638fe` (checked 1 Dec 2026).

## Set up (from outside the product's checkout)

1. Export the live commit: `git -C ~/PDF-Tool archive <commit> | tar -x -C <folder>`, then `npm ci` there.
2. The product needs Node 24. With only Node 22.14 here, in the exported copy only:
   - in `node_modules/astro/bin/astro.mjs`, change `const engines = '>=22.23.4'` to `'>=22.14.0'`
   - build with `NODE_OPTIONS="--import tsx" npm run build`
3. Make the test statements: `npm run fixtures`. If Playwright's browser is missing, pass
   `executablePath` to `chromium.launch` in `scripts/make-fixtures.ts`, pointing at one that is installed.
4. Serve it: `npx tsx scripts/serve-dist.ts --port 8091`. This also runs the adviser inbox API, with its
   files kept in memory.

## Record

Needs ffmpeg and Playwright's Chromium. From the portfolio folder:

    UP_DIR=<folder> UP_OUT=<output folder> node scripts/clips/uploadable/fits.mjs

Frames come straight from the browser at 2x. The page runs 5 times slower while recording and the video
is sped back up (see `lib.mjs`). The PDF engine runs in a worker at real speed, so builds are cut out of
the video rather than shown sped up. The picture should really change more than 50 times a second.
Watch every clip for errors, warnings the result contradicts, and numbers that don't add up.

## Shot list

| Script | Shows | Notes |
|---|---|---|
| `fits.mjs` | Phone: choose Canada IRCC, add two statements, months, make the PDF, verdict and checks | Two statements on purpose: with three the app warns of black and white, then keeps colour. Only the app's own area scrolls; the live app also scrolls the page after a build and hides its header (found 1 Dec 2026). Remove that patch once fixed. |

When you're finished, stop the server and delete the exported folder.
