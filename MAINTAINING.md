# Maintaining the list

Everything comes from two files:

- `data/tools.json`: every tool, its allowance, notes, status and the date it was checked
- `data/changelog.json`: what changed and when (newest first)

The website (`index.html`) reads them directly. The READMEs are rebuilt from them:

```bash
node scripts/build.mjs
```

## Daily check (about 10 minutes)

1. For each tool that has a `source` link, open it and compare the free allowance with `tools.json`.
2. For ⚠️ tools without a source, look for the company's own pricing or help page. If you find one, add it as `source` and switch `status` to `official`.
3. If something changed:
   - edit the tool in `tools.json` and set its `checked` date to today
   - add one line at the top of `changelog.json` (`date`, `en`, `ar`), e.g. "Kling: free credits now refresh daily (66 → 100)"
   - set the top-level `checked` date to today
4. If nothing changed, only update the top-level `checked` date.
5. Run `node scripts/build.mjs`, review the diff, commit and push.

## Rules

- Official page beats blogs. Blogs and Reddit only ever make a row ⚠️.
- Never add affiliate or referral links.
- A tool that removes its free option moves to the `gone` category with the date it happened. Don't delete it.
- Every changelog line also goes out as a one-line Instagram broadcast and a Story.
