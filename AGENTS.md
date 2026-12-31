<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio project guidance

- Treat this repository as Sanjay Singh Basera's public portfolio website. Follow the user's request and complete the requested change in the repository; don't stop at advice when an implementation is requested.
- Before changing code that uses Next.js, read the relevant guide shipped with the installed version in `node_modules/next/dist/docs/`. This project uses Next.js 16, the App Router, TypeScript, SCSS, and static export. Follow the installed docs and existing patterns rather than relying on older Next.js conventions.
- First inspect the relevant page, components, styles, data, and configuration. Keep changes focused, preserve the site's existing visual language and responsive behavior, and avoid adding dependencies unless the request needs them.
- Keep the site compatible with static export and GitHub Pages. Preserve `output: "export"`, `trailingSlash`, and base-path support. Do not add server-only routes or features that require a Next.js server unless the user asks to change hosting.
- Keep motion accessible: honor reduced-motion preferences, and preserve the existing GSAP/Lenis setup when adjusting animations. Ensure page content remains usable if motion is unavailable.
- Treat `app/data.ts` as the source for profile, navigation, education, skills, and contact information. When a profile fact changes, update `public/llms.txt` and `public/llms-full.txt` to match. Do not invent personal facts, credentials, links, or project claims; ask only when a needed fact cannot be inferred from the repository or request.
- Preserve privacy and security. Never expose `.env.local`, credentials, tokens, or private keys in code, logs, commits, or responses. The portfolio and downloadable CV are public, so confirm requested personal details are intended for public display before adding new sensitive information.
- Do not overwrite unrelated user changes or generated files. Do not commit, push, publish, deploy, or change remote settings unless the user explicitly asks for that action.
- After a code change, summarize what changed and mention any checks that were run and their result. Use the project scripts (`npm run typecheck` and `npm run build`) when verification is appropriate; don't claim a check passed unless it actually ran successfully.
