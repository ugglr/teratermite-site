# teratermite-site

[![TeraTermite, a trillion weights, one bite at a time: the logo next to a mechanical termite with glowing eyes](src/assets/og.jpg)](https://ugglr.github.io/teratermite-site/)

The website of TeraTermite: benchmarks, progress and updates, built with [Eleventy](https://www.11ty.dev) into plain HTML and published on GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

```
npm ci
npm start       # http://localhost:8080
```

- **An update:** add `src/updates/YYYY-MM-DD-a-slug.md` with `title`, `date` and `summary`.
- **A point on a progress chart:** add it to `src/_data/progress.json`, with the time and the commit it was measured at.
- **The models on the front page:** edit `src/_data/models.json`. `rate` is the speed that the replay writes at.
- **A benchmark:** edit `src/_data/benchmarks.json`. A section is a `table` or `bars`. Its `conditions` say when, on what and with which version of the engine it was measured.
