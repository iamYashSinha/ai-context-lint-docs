# ai-context-lint docs

[Visit the documentation](https://ai-context-lint-docs.vercel.app/) · [CLI repository](https://github.com/iamYashSinha/ai-context-lint) · [npm](https://www.npmjs.com/package/ai-context-lint)

An independent static site. No runtime packages, backend or access to the CLI checkout are required.

## Develop

Use Node 22 or later. Run `node build.mjs` after changing pages or navigation. Run `node terrain.mjs` to regenerate the illustrated landscape. Preview the existing site with `python3 -m http.server 4183 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:4183/.

The page templates and search content live in build.mjs. Styles, browser interactions, fonts, vector art and the demo live in dist alongside generated HTML. Keep dist under version control. The demo was recorded on v0.4.0. The sample report is a local illustration based on a three-file dependency chain, not a repository upload.

## Release checklist

1. Check the npm latest tag against the CLI version. Update version labels, flags, release notes and examples in build.mjs. Mark changes that are only on main as unreleased.
2. Run `node build.mjs && node check.mjs`. Review the homepage and docs at desktop and mobile sizes.
3. Commit the source and the generated site. Vercel can use the included vercel.json with Node and the dist output folder. No credentials or environment variables are required by the pages.

The site stores only a theme preference in local storage. No newsletter, analytics or tracking scripts are enabled.

## Deployment

Vercel builds the [production site](https://ai-context-lint-docs.vercel.app/) from the `main` branch of this repository. Run `node build.mjs && node check.mjs` before pushing. Changes to the separate CLI repository do not trigger a docs deployment.
