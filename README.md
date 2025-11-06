# Real Estate Property Listing Portal

## How to run (quick)

Important: run commands only (do not paste descriptive text into PowerShell/terminal).

A) Recommended — run from project root (contains server.js and package.json)
1. Open PowerShell (or terminal) and change to project root:
   cd "C:\Users\Jebel\Documents\webtech lab\exp_8"

2. Install dependencies:
   npm install

3. Start (uses package.json start script):
   npm start
   (Or: node server.js)

4. Open http://localhost:3000 in your browser.

B) Alternative — run from UI subfolder
If you are inside real-estate-portal, use the provided package.json there which runs the parent server:

1. Change to UI folder:
   cd "C:\Users\Jebel\Documents\webtech lab\exp_8\real-estate-portal"

2. Install (only if needed):
   npm install

3. Start:
   npm start
   (This runs node ../server.js — do not run `node server.js` from this folder)

C) If you see errors about MONGODB_URI or MongoClient:
- Ensure .env in project root contains a valid MONGODB_URI.
- Example (already in repo): MONGODB_URI="mongodb+srv://<user>:<pass>@<cluster>/?retryWrites=true&w=majority"
- You can also set the env var inline:
  PowerShell:
    $env:MONGODB_URI="mongodb+srv://<user>:<pass>@<cluster>/?retryWrites=true&w=majority"; npm start
  CMD:
    set MONGODB_URI="mongodb+srv://<user>:<pass>@<cluster>/?retryWrites=true&w=majority" && npm start
  macOS/Linux:
    MONGODB_URI="mongodb+srv://<user>:<pass>@<cluster>/?retryWrites=true&w=majority" npm start

D) Quick checks if things fail
- Are you in the folder that contains server.js?
  PowerShell: Get-ChildItem
  CMD: dir
  macOS/Linux: ls -la
- To run server directly from UI folder without npm:
  cd real-estate-portal
  node ../server.js

If you run a command and still get an error, copy and paste only the exact command and full terminal output here (do not paste explanatory text).

---

## Push to GitHub (copy/paste)

1) Ensure .gitignore contains `.env` (so secrets are not committed).

2) Initialize repo and commit
- Open PowerShell / terminal at project root:
  cd "C:\Users\Jebel\Documents\webtech lab\exp_8"

- If repo not initialized:
  git init
  git add .
  git commit -m "Initial commit"

3) Create a GitHub repo
- Option A — GitHub website:
  - Create a new repository on github.com and note the repo URL (e.g., git@github.com:you/real-estate-portal.git or https://github.com/you/real-estate-portal.git)

- Option B — GitHub CLI (faster):
  gh repo create your-username/real-estate-portal --public --source=. --remote=origin --push

4) Add remote and push (if created on website)
  git remote add origin <your-repo-url>
  git branch -M main
  git push -u origin main

5) If you accidentally committed .env or secrets
- Remove file from git and history before pushing:
  git rm --cached .env
  echo ".env" >> .gitignore
  git add .gitignore
  git commit -m "Remove env from repo and add to .gitignore"
- If already pushed and you need to purge history:
  # BE CAREFUL — this rewrites history
  git filter-repo --path .env --invert-paths
  git push --force origin main

6) Verify
- Open your GitHub repo URL in browser to confirm files are uploaded.

Notes
- Do not push secrets to GitHub. Use Render/GitHub Secrets or environment variables in deployment.
- For subsequent changes:
  git add .
  git commit -m "Short message"
  git push

If you want, tell me whether you prefer GitHub website or gh CLI and I will give exact commands tailored for your choice.