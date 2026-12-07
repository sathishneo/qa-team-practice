# QA Team Practice Lab
A small local e-commerce training app and Playwright JavaScript starter framework. No external test website or real credentials required. Node.js 22 recommended.

## Setup (Windows PowerShell)
Extract the ZIP, open this folder in VS Code, then run:
```
npm install
npx playwright install chromium
npm test
npm run report
```
The first install generates package-lock.json; commit it with the baseline. Three starter tests are supplied. Browser execution has not been verified in the authoring environment (npm network unavailable). The dependency is pinned to a known release, not claimed to be the latest.

## Practice app
`npm start` then visit http://127.0.0.1:4173. Dummy login: qa_user / practice123. Stop the server with Ctrl+C. Playwright starts it automatically when needed.

## Training repo
Create an empty private GitHub repository named qa-team-practice (no README, license or gitignore). In this folder after setup:
```
git init -b main
git add .
git status
git commit -m "Initial Playwright practice framework"
git remote add origin https://github.com/YOUR-USERNAME/qa-team-practice.git
git push -u origin main
```
Authenticate using Git Credential Manager or your approved method. Do not commit any real secrets. Main is the shared branch in this exercise; use a feature branch per ticket. Workflow runs on pushes to main and PRs targeting main. GitHub Actions availability and quotas depend on account settings.

See PRACTICE.md for assignments. Do not solve all tickets at once.
