# Deployment

STEMLink is a static site. Pushing to `main` builds the app and publishes it to GitHub Pages. There is no server, no account, and no paid host.

**Live URL:** https://sashik-thivanka.github.io/StemLink/

The site is served under `/StemLink/` because this is a project site on `github.io`. Vite's `base`, the web app manifest `start_url` and `scope`, and the service worker all use that path. Routes are hashes (`#/` and `#/rate-of-reaction`), so Pages does not need a rewrite rule.

## What runs

Workflow: [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml).

| Trigger | When |
|---------|------|
| Push to `main` | A merge to `main` is a production deploy. Merging still needs the CEO's approval. |
| `workflow_dispatch` | An admin can re-run the current `main` build from the Actions tab. |

Steps: checkout, Node 22, `npm ci`, `npm run build` (typecheck, then Vite), upload `dist` with `actions/upload-pages-artifact`, deploy with `actions/deploy-pages`. `actions/configure-pages` runs first so Pages metadata is available. Action versions are pinned to the current major tag.

Permissions on the workflow token are `contents: read`, `pages: write`, and `id-token: write`. Nothing else. The concurrency group is `pages`, and an in-progress deploy is not cancelled.

No secrets. No analytics. A failed run leaves the previous deployment online.

## One-time repository setting

GitHub Pages is not enabled by this workflow. `actions/configure-pages` only turns a site on when it is given a personal or app token with Pages administration rights. This workflow uses the default `GITHUB_TOKEN`, which cannot do that (`enablement` stays off).

A repository admin does this once:

1. Open **Settings → Pages → Build and deployment**.
2. Set **Source** to **GitHub Actions**.

Then run **Deploy GitHub Pages** from the Actions tab (or push to `main` again). The first successful run is what publishes the URL above. No custom domain and no extra account.

## Roll back

The last successful deployment stays live until a newer one succeeds.

1. Open **Actions → Deploy GitHub Pages**, find the last known-good run, and choose **Re-run all jobs**. That builds and deploys the same commit again.
2. Or revert the bad commit on `main`. That merge is a production deploy and needs the CEO's approval. The push publishes the reverted tree.

Each build uses a new service-worker cache name, so the next visit picks up the rolled-back shell and drops the previous cache.

## Local preview

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Dev server: http://127.0.0.1:5173/StemLink/ (no service worker; refresh stays instant).

```bash
npm run build
npm run preview
```

Production preview: http://127.0.0.1:4173/StemLink/ . The service worker registers from this build. Open the URL once while online, then the shell loads again offline.
