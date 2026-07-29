<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Git workflow — push every change immediately

Standing instruction from Obid (repo owner): after completing ANY change requested in this repo, commit it and push to GitHub `main` immediately, in the same working session — do not wait for permission and do not ask before committing or pushing. This applies to every Claude session working on this project, on any device or surface (Cowork, Claude Code, claude.ai). Pushing to `main` triggers the GitHub Actions build and deployment — that is intended: every change should go live right away.

Use clear, descriptive commit messages (this repo's history is mostly in Uzbek — match it). Work directly on `main` unless Obid asks for a branch.

The only exceptions that still require checking with Obid first: force pushes or history rewrites, deleting branches, and pushing anything that appears to contain secrets or credentials.
