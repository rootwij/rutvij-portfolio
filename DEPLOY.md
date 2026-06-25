# Deploy guide — rutvij-portfolio

## 1. Create the empty GitHub repo
Go to https://github.com/new
- Repository name: `rutvij-portfolio`
- Visibility: Public
- Do NOT add a README, .gitignore, or license (this project already has them)
- Click "Create repository"

## 2. Push the code (run in the project folder)
A leftover `.git` from setup must be removed first, then init fresh.

PowerShell:
```powershell
cd C:\Users\Rootwij\Desktop\Portfolio\My_Port
Remove-Item -Recurse -Force .git
git init
git add .
git commit -m "Deep-space archive portfolio"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/rutvij-portfolio.git
git push -u origin main
```
(Git Bash: replace the Remove-Item line with `rm -rf .git`. cmd: `rmdir /s /q .git`.)

Replace `<YOUR-USERNAME>` with your GitHub username. If git asks who you are:
```
git config --global user.name "Rutvij Upadhyay"
git config --global user.email "rutupadhyay2003@gmail.com"
```
The push will open a GitHub login in your browser. Approve it.

## 3. Deploy on Vercel
Go to https://vercel.com/new
1. Continue with GitHub, authorize Vercel if asked.
2. Import `rutvij-portfolio`.
3. Framework preset auto-detects **Vite** (Build `npm run build`, Output `dist`). Leave defaults.
4. Click **Deploy**. ~1 minute later you get a live `*.vercel.app` URL.

Every future `git push` to `main` auto-deploys.

## Notes
- `node_modules/` and `dist/` are gitignored, so the push stays small (~2 MB, mostly the gameplay clips).
- `CLAUDE.md` holds internal build notes. Add it to `.gitignore` before pushing if you'd rather keep it out of a public repo.
