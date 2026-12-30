# Sudan Poudel — Portfolio (`sudanpoudel.com.np`)

A dynamic, minimal, responsive developer portfolio built with **React + Vite + Tailwind CSS + Framer Motion**, ready for **free Cloudflare Pages hosting** and your `.com.np` custom domain.

---

## Features

- **Dual Dark / Light Theme** with persistent preference
- **Floating Glass Navbar** with scroll progress indicator & active section highlight
- **Quick Jump Command Palette (`Ctrl+K` / `⌘K`)** to navigate, toggle theme, copy email, or open links
- **Subtle Spotlight Cursor & Grid Background** (respects `prefers-reduced-motion`)
- **Live Nepal Time (NPT / UTC+5:45)** in the Hero profile card
- **Bento About & Tech Stack** section
- **Interactive HajirFlow Case Study** (Features, Architecture, Core Logic, 6-table DB Schema)
- **Contact Form with Direct Email Notification** (Web3Forms + honeypot spam protection + `mailto:` fallback)

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Output is generated in `dist/`.

---

## Deploy Free on Cloudflare Pages (`https://sudanpoudel.com.np`)

1. Push this folder to a new GitHub repo (e.g., `sudan-portfolio`).
2. In your **Cloudflare Dashboard** (same account where HajirFlow is configured):
   - **Workers & Pages → Create → Pages → Connect to Git** → select your portfolio repo.
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. After deploy finishes, go to the project's **Custom domains → Set up a custom domain**:
   - Enter `sudanpoudel.com.np`
   - Cloudflare automatically configures DNS & SSL (HTTPS).
   - *(If `sudanpoudel.com.np` isn't added to Cloudflare yet, first click **Add a domain** on Cloudflare and update the 2 Nameservers in your `register.com.np` panel.)*

---

## Enable Instant Email Notifications (Contact Form)

1. Go to [web3forms.com](https://web3forms.com) and enter **`Sudanpoudel058@gmail.com`**.
2. Copy the free **Access Key** sent to your email.
3. For local testing, create `.env` from `.env.example`:
   ```env
   VITE_WEB3FORMS_KEY=your_access_key_here
   ```
4. For production on Cloudflare Pages:
   - **Pages Project → Settings → Environment variables**
   - Add `VITE_WEB3FORMS_KEY` with your key, then **Retry deployment**.

Every message submitted on `sudanpoudel.com.np` will arrive directly in your Gmail inbox — no XAMPP or paid backend needed!

---

## Updating Content

Edit a single file: `src/data/portfolio.js` — update your bio, add new projects under `MORE_PROJECTS`, or adjust timeline entries.
