<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Work efficiently

- Start with `git status --short`. Preserve existing edits, including changes in files you need to touch.
- Trace the affected behavior with targeted searches. Read the relevant files and nearby examples before editing.
- Proceed directly on clear, reversible tasks. Ask only when a missing decision affects the outcome or an action needs approval.
- Fix the cause with the smallest complete change. Reuse existing components, utilities, and dependencies. Skip unrelated refactors and formatting.
- Keep secrets and patient or enquiry data out of logs, fixtures, and replies. Document new environment variables with placeholders in `.env.example`.

## TypeScript standard

- Use modern TypeScript and TSX for application and configuration code.
- Use strict typing, ECMAScript modules (`import`/`export`), `const` and `let`, async/await, and current React and Next.js patterns.
- Prefer inference where types are obvious; avoid `any`, unsafe assertions, and unnecessary legacy abstractions.
- Do not introduce CommonJS, `var`, jQuery, legacy React class components, or obsolete browser compatibility patterns.

## Maintainable Next.js code

- Keep route composition in `src/app`, feature components in their existing `src/components` folders, and reusable business logic in `src/lib`. Keep types near their consumers unless shared.
- Default to Server Components. Put `"use client"` on the smallest interactive boundary. Keep database access, credentials, and authorization on the server.
- Give components and functions one clear purpose. Use descriptive names, early returns, and explicit error handling. Comment on non-obvious decisions.
- Derive values from props or existing state. Reserve effects for synchronization with external systems and clean up subscriptions and timers.
- Validate untrusted input on the server and check permissions for protected operations. Return actionable errors without exposing internal details.
- Reuse existing treatment data and SEO helpers. Preserve public URLs, metadata, and working booking links during refactors.

## Clinic UI and UX

- Start with the visitor's goal. Make the treatment, key information, and next action easy to find. Use specific labels such as "Request a consultation" when booking requires confirmation.
- Preserve the clinic's calm editorial style. Reuse the palette, display and body fonts, and CSS variables in `src/app/globals.css`. Respect the existing Tailwind layer order and disabled preflight.
- Check `src/components/ui` for existing controls, icons, photography, and section layouts before creating new ones. Scope feature styles locally.
- Establish hierarchy with headings, alignment, spacing, and readable line lengths. Avoid unnecessary cards, decorative effects, and competing primary buttons.
- Design for narrow screens first. Let long treatment names wrap. Keep navigation and sticky actions clear of content, focused fields, and the mobile keyboard.
- Use approved imagery and copy. Never invent treatment outcomes, testimonials, qualifications, or prices. Reserve image dimensions, provide responsive sizes, and check crops on small screens.
- Use semantic headings, links for navigation, and buttons for actions. Provide visible keyboard focus, sufficient contrast, generous touch targets, and meaningful image alternatives.
- Support keyboard navigation and Escape dismissal for dialogs. Restore focus on close. Respect reduced motion and keep essential content visible without animation.
- Give fields persistent labels and appropriate autocomplete hints. Associate errors with fields, announce submission status, preserve input after failure, and prevent duplicate submissions.
- Cover loading, empty, error, and success states where applicable. Confirm an enquiry only after the server accepts it. Distinguish a received request from a confirmed appointment.

## Verify before finishing

- Run the fastest check that exercises the change first. For a bug fix, reproduce the failure and confirm the same case passes afterward.
- For TypeScript or TSX changes, run `npx eslint <changed-files>` and `npm run typecheck`. Use `npm run lint` for project-wide changes.
- Run `npm run build` when routing, rendering, configuration, or production behavior may be affected. For UI changes, check the affected flow at mobile and desktop widths.
- Inspect changed screens in a browser at narrow, tablet, and wide widths. Check for overflow, layout shifts, keyboard access, and console errors. Exercise relevant success and failure paths with safe test data and isolated services.
- For documentation-only edits, verify referenced commands against `package.json` and review the diff. Skip the application build.
- Review your changes with `git diff` and `git diff --check`. Report what changed, which checks passed, and anything still unverified.
