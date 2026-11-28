# Media kit (Colon Polyps Guide)

`ColonPolypsGuide-Media-Kit-2026-11.pdf` is the three-page media kit for
affiliate networks and brands. Alkaline-PH.com has its own kit in
`Alkaline-ph/site/docs/media-kit/`, in that site's repo.

- **Network-generic.** It names no affiliate network and says nothing about
  any network relationship, so every network gets the same file.
- **Facts as of 2026-11-28:** 47 articles in six hubs (counted from
  `content/`), 97 sources and the publisher counts from the home page's
  sources band. No traffic figures yet. Re-check these before reissuing.
- **Rules from AGENTS.md hold here too:** no "best", "tested" or "recommend",
  no prices, no health claim the sources do not support.
- **File name has no spaces.** Impact rejects uploads whose names have them.

## Rebuilding

Playwright is not a dependency; point `PLAYWRIGHT_MODULE_ROOT` at an npx cache
that holds it. In Git Bash, from this folder:

    export PLAYWRIGHT_MODULE_ROOT="$LOCALAPPDATA/npm-cache/_npx/705bc6b22212b352/node_modules/"
    node capture.mjs img "home=https://colon-polyps.com/" "table=https://colon-polyps.com/product-reviews/best-fiber-supplements#div.my-8:has(table)"
    node render.mjs "$(cygpath -w "$PWD/kit.html")" ColonPolypsGuide-Media-Kit-2026-11.pdf

`render.mjs` prints "no overflow" when every page fits above its footer.
