### Changed

- Rebrand OpenBot to Zopb. Product name, npm scope (`@zopb/*`), deep-link scheme (`zopb://`), preload API (`window.zopb`), environment variables (`ZOPB_*`), database (`zopb.db` / `ZopbDatabase`), domains (`zopb.zeaz.dev`), and GitHub repository (`cvsz/zopb`) are renamed. History is not preserved; this repository starts from a single initial commit.
- npm configured: `.npmrc` maps `@zopb` scope to GitHub Packages (`npm.pkg.github.com/cvsz`); all 17 `@zopb/*` packages get `publishConfig` with restricted access. Set `NPM_TOKEN` env var to authenticate.
