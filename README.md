# Industrial software portfolio

With Node.js 24 installed, run `npm ci` and `npm run dev`. Use `npm run lint`, `npm run typecheck` and `npm run build` before deployment. Preview the production build with `npm run preview`.

After review, create a public repository named after your verified GitHub login followed by .github.io. Select GitHub Actions under Settings → Pages. In this directory:

```sh
git add .
git commit -m "Add bilingual industrial software portfolio"
git remote add origin https://github.com/LOGIN/LOGIN.github.io.git
git push -u origin main
```

Replace LOGIN with your account name. Add the portfolio URL to the separate profile README after Pages deploys. The profile README belongs in a public repository named exactly like the account. No external fonts, analytics or real production data are required.
