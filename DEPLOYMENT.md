# Deploying to Vercel (storefront + admin)

This repo contains two Next.js apps:

- **Storefront** — repo root (`next build` from `.`)
- **Admin dashboard** — `dashboard/` (`next build` from `dashboard/`)

Use **two Vercel projects** pointing at the same Git repository, with different **Root Directory** settings.

## 1. Vercel projects

| Project      | Root Directory | Purpose        |
| ------------ | -------------- | -------------- |
| Storefront   | `.`            | Main site      |
| Dashboard    | `dashboard`    | Admin app      |

## 2. Domains

- Storefront: `https://baba.ge` (and `https://www.baba.ge` if you use it)
- Dashboard (direct): `https://admin.baba.ge`

Add both domains in each Vercel project’s **Settings → Domains**, and configure DNS as Vercel instructs (typically `admin` → CNAME to `cname.vercel-dns.com`).

## 3. Path: `/admin` on the main domain

Root `vercel.json` rewrites the storefront so `/admin` is served by the dashboard deployment:

- `GET /admin` → `https://admin.baba.ge`
- `GET /admin/anything` → `https://admin.baba.ge/anything`

**Important:** Replace `admin.baba.ge` in `vercel.json` if your dashboard uses a different production hostname.

## 4. Environment variables

Set variables per project in Vercel (**Settings → Environment Variables**). Copy from your local `.env` as needed; do not commit secrets.

### Storefront project

| Variable                 | Example (production)   |
| ------------------------ | ---------------------- |
| `NEXT_PUBLIC_SITE_URL`   | `https://baba.ge`      |
| `NEXTAUTH_URL`           | `https://baba.ge`      | _(if auth is used)_ |

Plus any Supabase, keys, etc. required by the root app.

### Dashboard project

| Variable                 | Example (production)      |
| ------------------------ | ------------------------- |
| `NEXTAUTH_URL`           | `https://admin.baba.ge`   |
| `NEXT_PUBLIC_SITE_URL`   | `https://baba.ge`         | _(optional; canonical site)_ |

`NEXTAUTH_URL` must match the URL users use for the admin app (direct subdomain is simplest). Password reset and metadata in the dashboard depend on this.

Plus the same Supabase/auth secret variables the dashboard needs locally.

### Preview deployments

For preview URLs, `VERCEL_URL` is set automatically. For auth or redirect URLs that require explicit allowlists, add preview host patterns or separate preview env values as your providers require.

## 5. Deploy order

1. Create and deploy the **dashboard** project; attach `admin.baba.ge`.
2. Create and deploy the **storefront** project; attach `baba.ge`.
3. Confirm `https://admin.baba.ge` loads, then confirm `https://baba.ge/admin` loads (rewrite).

## 6. Local development

From repo root:

- Storefront: `npm run dev`
- Dashboard: `npm run dev:dashboard` (port `3001`)
- Both: `npm run dev:all`
