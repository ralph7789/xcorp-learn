# XCorp Learn

Customer-facing documentation portal for XCorp products. Next.js 16 + Fumadocs.

## Status: Phase 1 scaffold — NOT yet built or verified

Written offline from the official Fumadocs `examples/next` source. It has not
been installed, type-checked or built yet; CI on first push is the first check.
No lockfile is committed yet: generate it with `pnpm install` and commit
`pnpm-lock.yaml`, then switch CI to `pnpm install --frozen-lockfile`.

## Develop

    corepack enable
    pnpm install
    pnpm dev          # http://localhost:3000

## Content

MDX files in `apps/web/content/docs/`. Frontmatter: `title`, `description`.
