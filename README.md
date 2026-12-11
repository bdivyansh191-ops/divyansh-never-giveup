# Public Portfolio Template

A standalone Swiss editorial personal portfolio built with Next.js 15, Tailwind CSS, and Supabase. Designed to be forked by individual users and deployed under their own Vercel account, connected to the central Portfolio CMS.

---

## 1. Fork This Repository

1. Click **Fork** in GitHub to create a copy of this repository under your own GitHub account (e.g. `yourusername/my-portfolio`).
2. Ensure the `main` branch contains the full monorepo (`apps/public`, `packages/shared`, `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`).

---

## 2. Environment Variables

Configure these environment variables in your Vercel project (or in `apps/public/.env.local` for local development — see `.env.example`):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase Publishable Key (`sb_publishable_...`) |
| `PORTFOLIO_OWNER_ID` | Your personal `profiles.id` UUID from the Admin CMS (**Vercel & Hosting** tab) |
| `REVALIDATION_SECRET` | Secret used by `/api/revalidate` for instant CMS publishing |

---

## 3. Deploy Under Your Own Vercel Account

### Option A: Automatic Setup via Admin CMS
1. Sign in to the Admin CMS and open **Vercel & Hosting**.
2. Enter your own **Vercel Personal Access Token** and your forked GitHub repository (`yourusername/my-portfolio`).
3. Click **Deploy / Sync My Vercel Project**. The CMS will create the project under your own Vercel account, configure `Root Directory = apps/public`, enable **Include source files outside of the Root Directory**, sync your environment variables, and trigger a deployment from `main`.

### Option B: Manual Setup in Vercel Dashboard
1. In your own **Vercel Dashboard → Add New → Project**, import your forked GitHub repository.
2. Set **Root Directory** to `apps/public`.
3. Enable **Include source files outside of the Root Directory** (required so `packages/shared` is available during build).
4. Keep the build/install commands from `apps/public/vercel.json`:
   - **Install Command**: `cd ../.. && pnpm install`
   - **Build Command**: `cd ../.. && pnpm --filter @divyansh/shared build && pnpm --filter @divyansh/public build`
5. Add the 4 environment variables above and click **Deploy**.

---

## 4. Local Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.
