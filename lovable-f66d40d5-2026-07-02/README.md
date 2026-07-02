# SmartAI Labs — Official Website

A warm, human-first marketing site for **SmartAI Labs** — an AI, apps and design studio based in Peshawar, Pakistan, working with clients worldwide.

Built with **TanStack Start · React 19 · Tailwind v4 · Motion**.

---

## 1. Local development

```bash
# install deps
bun install         # or: npm install

# start dev server
bun run dev         # http://localhost:8080
```

## 2. Production build

```bash
bun run build
```

The compiled output lives in `.output/` (server + `.output/public/` static assets).

---

## 3. Deploying on **Lovable** (recommended)

1. Open the project on [lovable.dev](https://lovable.dev).
2. Click **Publish** in the top-right corner.
3. Copy the generated `*.lovable.app` URL — the site is live.

Every future change deploys automatically when you click **Update** in the publish dialog.

---

## 4. Deploying to **GitHub → Vercel**

1. Push this repo to GitHub (`main` branch).
2. On [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Vercel auto-detects Vite. Confirm:
   - **Build Command**: `bun run build`  (or `npm run build`)
   - **Install Command**: `bun install`   (or `npm install`)
   - **Output Directory**: leave as the framework default
4. Click **Deploy** — the site is live at `your-project.vercel.app`.

A minimal `vercel.json` is included so client-side routes (like `/privacy-policy` and `/terms-conditions`) resolve correctly on refresh.

---

## 5. Connecting a **Namecheap** custom domain

### If deployed on Vercel
1. In Vercel → **Project → Settings → Domains** → add `yourdomain.com` and `www.yourdomain.com`.
2. In Namecheap → **Domain List → Manage → Advanced DNS**, add:
   | Type   | Host | Value                    | TTL       |
   | ------ | ---- | ------------------------ | --------- |
   | A      | @    | `76.76.21.21`            | Automatic |
   | CNAME  | www  | `cname.vercel-dns.com`   | Automatic |
3. Wait 5–30 mins for propagation. Vercel auto-issues SSL.

### If deployed on Lovable
1. In Lovable → **Project Settings → Domains → Connect Domain**.
2. In Namecheap → **Advanced DNS**, add:
   | Type | Host | Value               |
   | ---- | ---- | ------------------- |
   | A    | @    | `185.158.133.1`     |
   | A    | www  | `185.158.133.1`     |
   | TXT  | _lovable | *(value shown in Lovable UI)* |
3. Wait for verification — Lovable provisions SSL automatically.

---

## 6. Project structure

```
src/
├── assets/            # brand + generated imagery
├── components/        # shared UI (WhatsApp FAB, shadcn/ui)
├── lib/               # helpers (whatsapp.ts, utils)
├── routes/
│   ├── __root.tsx           # global shell + head + WhatsApp FAB
│   ├── index.tsx            # home / marketing page
│   ├── privacy-policy.tsx
│   └── terms-conditions.tsx
└── styles.css         # Tailwind v4 theme (Lime × Forest palette)
```

---

## 7. Contact

- **Website**: [smartailabs.site](https://smartailabs.site)
- **Email**: info@smartailabs.site
- **WhatsApp**: click the floating green button on any page

© SmartAI Labs. All rights reserved.
