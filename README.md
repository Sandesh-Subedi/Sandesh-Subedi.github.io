# sandesh-subedi.github.io

My portfolio. The home page runs a TypeScript port of the aggregation core of
[TickVane](https://github.com/Sandesh-Subedi/TickVane), and lets you crash it.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build    # static site in out/
```

Node 22 or newer.

## Where things are

| Path | What it holds |
|---|---|
| `lib/content.ts` | Jobs and skills. Edit this to update the resume sections. |
| `lib/site.ts` | Email, links, resume path and form endpoint. |
| `lib/aggregator.ts` | Event-time candle aggregation with a watermark and checkpoints. |
| `lib/pipeline.ts` | A durable log, a store, and a worker that can be killed. |
| `lib/settlement.ts` | The payment decision shown in the Manakamana case study. |
| `app/work/` | One page per case study. |
| `tests/` | Includes 400 simulated runs with crashes at random moments. |

To replace the resume, overwrite `public/Sandesh_Subedi_Resume.pdf` and `public/myResume.pdf`.
The second is the old address, kept so existing links still work.

## Choices

- **Static export.** GitHub Pages hosts it, so there is no server to run or secure.
- **Runtime dependencies are Next.js, React and one font.** Styles are plain CSS with custom
  properties, and motion uses CSS and one canvas.
- **No trackers.** The contact form posts to getform.io, and offers email if that fails.
- **The demo stops when it is off screen,** and doesn't autoplay for visitors who prefer reduced motion.

Pushing to `main` tests, builds and publishes to the `gh-pages` branch.
