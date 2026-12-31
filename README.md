# Alalaam الأعلام

Who lived beside whom in Islamic history. The public pages are plain files. One small Worker adds the admin area and the book list. No build step, no packages.

- `public/`: the site. This folder goes to Cloudflare as it is.
- `public/crossings/data.js`: people, stays and ties. `narrations.js` and `sayings.js`: reports with their chains.
- `public/about/books.js`: the first book list. The homepage still counts from it. The About page and the plan page use it only when the database does not answer.
- `public/admin.html`, `public/admin/`: the admin page.
- `src/worker.js`: answers `/admin` and `/live/books.js`. `src/auth.js`: the login check. `src/books.js`: reads and saves the books.
- `db/schema.js`: the database design (Cloudflare D1), with the approval rules. `src/pipeline.js`: the name matching. The site does not use the tables for people and reports yet.

## Admin area

`/admin` is where you add books, rate them, comment on them, and load a contents list. Cloudflare Access does the login: it sends a code to your email. The site has no password, and this repository has no email or key in it. Without the set-up below, `/admin` stays locked for everybody.

Set it up once, in the Cloudflare dashboard:

1. Go to **Zero Trust > Access controls > Applications**. Create a **Self-hosted** application. Domain: your site. Path: `admin`.
2. Add one **Allow** policy: **Emails**, then your email address only.
3. Go to **Workers & Pages > alalaam > Settings > Variables and Secrets**. Add `ACCESS_TEAM` (`https://<your team>.cloudflareaccess.com`) and `ACCESS_AUD` (the Audience tag of the application).
4. Open `/admin` on your site and sign in. The first visit makes the tables and brings in the 12 books.

The database is `alalaam-library`. The first deploy makes it. The older `alalaam-db` is not used.

## Commands

- `make verify`: checks scripts, data, links, the menus (every public page has those of the homepage), the login, the admin area and the database rules. It must pass before a merge.
- `make dev`: opens the site on your computer. `/admin` is locked there, because Access is not in front of it.
- `make deploy`: checks, then sends the site to Cloudflare. You must be signed in (`npx wrangler login`).

## State

**No automatic retrieval yet.** Shamela is not connected to the site. Today a contents list comes in as a CSV file, with the columns `title_id, heading, volume, page`.

This is a draft. The first 32 timelines come mostly from web pages and need a check against the books.
`public/_headers` tells search engines to stay away (`X-Robots-Tag: noindex`). Remove that line when the data is ready.
