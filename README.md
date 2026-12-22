# sandesh-subedi.github.io

My portfolio. The name on the home page breaks into dots and rebuilds itself, and the main projects
are working demos: crash a TypeScript port of [TickVane](https://github.com/Sandesh-Subedi/TickVane)'s
aggregation core, cut the signal of a simulated truck, or try to fake a payment.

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
| `lib/fleet.ts`, `lib/map.ts` | The freight simulation and its map of the United States. |
| `lib/letters.ts` | The dots that spell the name, and how they find their way back. |
| `components/Ladder.tsx` | Work history as a staircase, or a ladder on small screens. |
| `components/Challenge.tsx` | The three systems visitors can try to break. |
| `app/work/` | One page per case study. |
| `tests/` | Includes 400 simulated runs with crashes at random moments. |

To replace the resume, overwrite `public/Sandesh_Subedi_Resume.pdf` and `public/myResume.pdf`.
The second is the old address, kept so existing links still work.

## Choices

- **Static export.** GitHub Pages hosts it, so there is no server to run or secure.
- **Runtime dependencies are Next.js, React and one font.** Styles are plain CSS with custom
  properties, and motion uses CSS and one canvas.
- **No trackers.** The contact form posts to getform.io, and offers email if that fails.
- **Animated demos stop when they are off screen,** and don't autoplay for visitors who prefer reduced motion.

Pushing to `main` tests, builds and publishes to the `gh-pages` branch.
