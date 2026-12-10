# Thanal and AGES Consortium — Website

A responsive website for the **Thanal and AGES Consortium**, with a clear
description of each team's role and an editorial, nature-inspired visual
system.

The homepage brings together services, a filtered garden-photo gallery,
before-and-after comparison, a project-planning guide, a multi-step Garden
Planner, an AI Garden Assistant, and a WhatsApp enquiry form. Visitors can also
open dedicated consortium and garden-products pages. Product examples and
prices are labelled as illustrative; payment is disabled for those samples.
The palette pairs forest green and sage with warm ivory and terracotta.

---

## 🚀 Quickstart: Running in Visual Studio Code

### 1. Prerequisites
- **Node.js** (v20.19 or newer). Download from [nodejs.org](https://nodejs.org).
- **Visual Studio Code**. Download from [code.visualstudio.com](https://code.visualstudio.com).

### 2. Open Project in VS Code
1. Clone or download this project repository.
2. Open VS Code, click **File > Open Folder...**, and select this project directory.
3. Open the integrated terminal in VS Code:
   - Shortcut: `Ctrl + \`` (Windows/Linux) or `Cmd + \`` (macOS)
   - Or click menu: **Terminal > New Terminal**

### 3. Install Dependencies & Run
In the VS Code terminal:

**On Windows (PowerShell - default in VS Code on Windows):**
Create a local environment file and add your Gemini API key to it. Keep the key
private; the server reads it and it is never sent as a frontend environment
variable.
```powershell
Copy-Item .env.example .env
notepad .env
npm install
npm run dev
```

**On macOS / Linux / Git Bash / Command Prompt:**
```bash
cp .env.example .env
# Add GEMINI_API_KEY to .env before starting the app.
npm install
npm run dev
```

The Node server starts the Vite development app and server-side AI endpoints:
```text
Thanal Landscapes development listening on port 3000
```
Press `Ctrl + click` (or `Cmd + click` on macOS) on `http://localhost:3000/` or open it in your browser.

The garden assistant sends a Gemini request when a visitor asks a question and
requires a valid `GEMINI_API_KEY`; configure it in `.env` locally and in your
host's secret manager in production. Never put it in a `VITE_` variable or
browser code. The Garden Planner collects project details and passes them to the consultation
form. Thanal confirms project scope and pricing after reviewing the site.

---

## 📸 Managing Brand Media

You have **two easy ways** to add or replace the company's logo, video poster,
and project photos:

### Option A: In the Live Website (Zero Code)
1. Open the website.
2. Click **"Manage photos & logo"** in the footer.
3. Use the tabs to upload your logo, a video poster image, or project photos.
4. The site updates instantly and persists in your browser!

### Option B: Permanent File Replacement in VS Code
Place your media files directly in the `/public` folder:
- **Company Logo**: `/public/images/logo.png` (or `/public/images/logo.svg`)
- **Desktop Hero Video**: `/public/videos/tropical-garden-broll-720p.mp4`
- **Mobile Hero Video**: `/public/videos/tropical-garden-mobile-360p.mp4`
- **Video Poster**: `/public/videos/tropical-garden-broll-poster.jpeg`
- **Mobile Video Poster**: `/public/videos/tropical-garden-mobile-poster.jpeg`
- **Project Showcase Photos**: `/public/images/projects/villa1.jpg`, etc.

Any file placed inside `/public` is automatically served at the root URL (e.g. `/images/logo.png`) without requiring any build step or code modifications.

The partnership page is available at `/partnership`. It uses the official AGES
logo from [agesindia.org](https://www.agesindia.org/) and summarizes the
collaboration scope and roles described in the consortium agreement. The
product catalog is available at `/products`.
The product page currently contains reference-only pots and grass listings,
category filters, a cart and a checkout form. Reference prices are illustrative
and cannot be paid. Razorpay checkout is gated off until the product catalog and
prices are confirmed and the server-side payment configuration is enabled.

The desktop hero plays Tony Flanagan's looping 720p clip from
[Pexels](https://www.pexels.com/video/b-roll-10-20737732/). At viewport widths
up to 700px, it switches to Alex Ohan's portrait
[greenhouse garden clip](https://www.pexels.com/video/lush-indoor-garden-walkway-in-greenhouse-34729827/)
at 360x640. Both videos are used under the
[Pexels License](https://www.pexels.com/license/), are muted, and play inline.
Each uses a still from its own clip as its loading poster or when reduced motion
is enabled; an uploaded custom poster overrides both. No project-photo
carousel appears in the hero.

---

## 🌐 Steps to Deploy Live to Production

### Deploy to Vercel and share a link

1. Push the project to a GitHub repository. Do not commit `.env` or share API
   keys.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Use `npm run build` as the build command and `dist` as the output directory.
   Vercel detects the `api/` directory for the Garden Assistant and payment endpoints.
4. In Vercel project settings, add `GROQ_API_KEY` or `GEMINI_API_KEY` as an
   environment variable. Store it as a secret; never use a `VITE_` variable or
   put it in frontend code.
5. Keep Razorpay disabled until real catalog prices are confirmed. To enable it
   later, configure `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
   `RAZORPAY_PAYMENTS_ENABLED=true`, `STORE_CATALOG_CONFIRMED=true`, and
   `STORE_PUBLIC_ORIGIN=https://your-production-domain` as server environment
   variables. Set the origin to the exact HTTPS site origin (no path). Set
   `PAYMENT_FIREWALL_CONFIGURED=true` only after completing the firewall step,
   and do not clear `referenceOnly` in `shared/storeCatalog.js` until product
   prices are confirmed. Requests to create or verify payments must come from
   that origin and use JSON. Order contact and delivery details are stored in
   Razorpay order notes for manual fulfillment. Never expose
   `RAZORPAY_KEY_SECRET` in frontend code.
6. Configure Vercel Firewall rate limits for `/api/payments/create-order` and
   `/api/payments/verify` before enabling live payments. The application also
   applies per-instance limits, but serverless instances do not share memory,
   so those limits are only a fallback and are not a replacement for the
   platform firewall. Use a limit of 8 create-order requests and 12 verification
   requests per minute per IP, or tighter.
7. Deploy the project and share the generated `*.vercel.app` URL with your
   client. Future pushes to GitHub will trigger deployments automatically.

If the provider key is not configured, the website and quotation form still
work, but the Garden Assistant will be unavailable.

### Option 3: Push to GitHub
1. Initialize git and commit:
   ```bash
   git init
   git add .
   git commit -m "Thanal Landscapes Website"
   ```
2. Create a repository on [github.com](https://github.com) and push:
   ```bash
   git remote add origin https://github.com/<your-username>/thanal-landscapes.git
   git branch -M main
   git push -u origin main
   ```
3. Import the GitHub repository into Vercel for automatic deployments on every future commit.

---

## 🛠️ Project Structure
```text
├── index.html
├── package.json
├── server/
│   └── index.js                # Node server, Vite development middleware, and private Gemini endpoints
├── public/
│   └── images/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components/
│   │   ├── InteractiveShowcase.tsx # Filtered garden photos and lightbox
│   │   ├── ProjectProcessSection.tsx # How a project gets started
│   │   ├── LandscapeStudio.tsx # Garden planner and enquiry brief
│   │   └── GardenAssistant.tsx # AI garden guidance
└── vercel.json                # Page rewrites and security headers
```

---

## 🌿 The Thanal Ethos
*“തണൽ” (Thanal)* represents the restorative shelter and living canopy of nature. This website is built with clean architectural aesthetics, zero artificial clutter, accessible semantic HTML, and responsive mobile perfection.
