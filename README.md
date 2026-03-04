# flynas Brand Compliance Checker

AI-powered tool to check visuals against flynas brand guidelines 2023.

---

## Deploy to Vercel (Step by Step)

### What you need
- Free [GitHub](https://github.com) account
- Free [Vercel](https://vercel.com) account
- Anthropic API key from [console.anthropic.com](https://console.anthropic.com)

---

### Step 1 — Upload to GitHub
1. Go to github.com → sign in
2. Click **+** → **New repository**
3. Name it `flynas-checker`, set to **Private**, click **Create repository**
4. Click **uploading an existing file**
5. Drag ALL files from this folder into the upload area
6. Click **Commit changes**

### Step 2 — Deploy on Vercel
1. Go to vercel.com → sign in with GitHub
2. Click **Add New → Project**
3. Select `flynas-checker` → click **Import**
4. Click **Environment Variables** and add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your key (starts with `sk-ant-...`)
5. Click **Deploy**
6. Done! You'll get a live URL in ~1 minute.

---

## Project Structure
```
flynas-checker/
├── api/
│   └── check.js        ← Backend (keeps API key secret)
├── public/
│   └── index.html      ← Frontend UI
├── vercel.json         ← Deployment config
└── package.json        ← Dependencies
```
