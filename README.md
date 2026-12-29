# Alalaam الأعلام

Who lived beside whom in Islamic history. A static site: no build step, no packages.

- `public/`: the site. This folder goes to Cloudflare as it is.
- `public/crossings/data.js`: people, stays and ties. `narrations.js` and `sayings.js`: reports with their chains.
- `public/about/books.js`: the book list.
- `db/schema.sql`: the PostgreSQL design. The site does not use it yet.

## Commands

- `make verify`: checks scripts, data and links. It must pass before a merge.
- `make dev`: opens the site on your computer.
- `make deploy`: checks, then sends the site to Cloudflare. You must be signed in (`npx wrangler login`).

## State

This is a draft. The first 32 timelines come mostly from web pages and need a check against the books.
`public/_headers` tells search engines to stay away (`X-Robots-Tag: noindex`). Remove that line when the data is ready.
