# milos.fyi

Personal site and blog, served at https://milos.fyi from GitHub Pages. Next.js 16 static export (`output: "export"`), React Compiler, Tailwind CSS 4, Markdown posts rendered with next-mdx-remote. Plain JavaScript, no TypeScript.

## Commands

- `npm run dev`: dev server on http://localhost:1234
- `npm run build`: static export to `out/`. `postbuild` strips the slashes from void elements in the exported HTML, and the production build also writes `public/rss.xml` (generated, gitignored).
- `npm run lint` / `npm run fix`: ESLint
- `npm run format`: Prettier over `src/`, blog Markdown included
- `python3 -m http.server 4321 -d out`: serve the export, when what matters is the built site rather than the dev server

## Layout

- `src/app/(pages)/`: home, blog (`[slug]`, `tags`), projects, resume, uses
- `src/content/blog/<slug>.md`: posts; the file name is the slug
- `src/content/data.json`: the data behind projects, resume and uses
- `src/lib/`: post loading (`blog.js`), the MDX pipeline (`mdx.js`), metadata, dates
- `src/components/`: shared components; MDX overrides in `mdx-components.js`
- `public/blog/`: post images and diagrams
- `scripts/`: `rss.js` (feed) and `postbuild.js`

## Constraints

- The site must keep working as a static export on GitHub Pages: nothing that needs a server at request time (no proxy, Server Actions, dynamic route handlers or ISR).
- URLs stay as they are. A post's URL is its file name, so don't rename posts.
- No external scripts, services or analytics without asking.

## Blog posts

- Front matter: `title`, `date` (`"YYYY-MM-DD"`), `description`, `tags` (array). Follow an existing post.
- When editing a post, change only what was asked and keep the author's voice, personal observations and opinions. Don't touch `date`. Wording the author wrote or approved stays as it is unless they ask for a rewrite.
- No serial (Oxford) comma in the author's own text: "A, B and C", not "A, B, and C", unless leaving it out makes the sentence ambiguous. A comma between two independent clauses stays. Quotes and quoted correspondence keep their original wording and punctuation.
- External facts, statistics and benchmarks need a reliable source. Never invent a citation or a result.
- Diagrams are hand-written SVGs in `public/blog/` with no title or subtitle inside the image: the alt text already renders as a caption under it. Content starts 30px from the top and the viewBox is no taller than the content. Side-by-side comparisons keep one short label per panel, nothing more.

## Before you say "done"

- `npm run lint` passes, `npx prettier --check src` passes and `npm run build` succeeds.
- For visual changes, look at the page in a browser at mobile and desktop widths.

## Git and deploy

- Work goes straight to `master`, and every push to `master` deploys to milos.fyi (`.github/workflows/deploy.yml`).
- Commit messages are one conventional line (`fix: …`, `chore: …`): no body, no `Co-Authored-By` trailer.
- Commit, push, merge, tag or release only when asked.
- Don't discard or overwrite uncommitted changes you didn't make, such as unpublished posts.
- `.claude/` stays out of git.

## Dependencies

- `package-lock.json` is never committed (gitignored), not even to work around a broken release. The deploy runs `npm install` on a clean runner, so every deploy builds with the latest versions the ranges in `package.json` allow.
- The local `package-lock.json` keeps the local tree where it was, so a new release can break the deploy before it breaks anything locally. `npm outdated` lists the direct dependencies the deploy would get newer versions of (the "Wanted" column).
- `.github/workflows/compatibility.yml` runs the same fresh install, lint, Prettier check and build every Monday and on demand, without deploying. When it fails, a new release broke something: find it in the "List resolved versions" step and pin it.
- When a new release breaks something, pin the last working version in `package.json` (`overrides` for a transitive dependency). The commit that pins it says why, and the pin goes once upstream is fixed.
- Ask before adding a dependency or changing a declared version or range. Dependabot covers GitHub Actions only.
- When a Next.js upgrade reminder shows up, report it with the command to run instead of upgrading.

## Decisions: don't re-propose

- The deploy workflow keeps separate `build` and `deploy` jobs. Upload and deploy in one job failed with "No artifacts named github-pages" (actions/deploy-pages#451).
- On desktop the navigation stays an inline row of links in the header. The sticky `[ menu ]` bar and drawer are for mobile only; using them on desktop was tried and reverted.
- Internal links use `next/link` with Next.js's default scrolling, with no ScrollReset and no custom scroll restoration. Plain `<a>`, always-scroll-to-top and manual restoration were all tried and dropped. Brave on iPhone landing at the wrong offset after swipe-back is a known, accepted quirk.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
