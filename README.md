# Janes Jeans (Eleventy)

A fictional denim storefront: a small static site for testing. Built from a shared brand kit (tokens, product list, SVG images).

    pnpm install
    pnpm build   # static HTML in _site/

Pages: home, shop (3 pages), 12 product pages, lookbook with 6 posts, about.
`catalogue.json` lists the pull-request changes and what each should be judged as; `node scripts/make-branches.mjs` creates them as local branches.
