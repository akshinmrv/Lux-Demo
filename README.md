# Lux-Demo — a 3D / WebGL real-estate experience

An immersive property showcase built as a real-time 3D scene in the browser: navigable space,
smooth camera motion, and a performance budget tight enough that the 3D never costs you the
visitor. Built as a Servoogle reference piece for high-end real-estate.

**Live:** [lux-demo-ten.vercel.app](https://lux-demo-ten.vercel.app)

<!-- Add 1–2 screenshots or a short screen capture here — it's the single biggest upgrade to this README.
<p align="center"><img src="./docs/preview.png" alt="Lux-Demo" width="100%"></p>
-->

## Why it exists

Most property sites are flat galleries. This explores the alternative: a single 3D environment
the visitor moves through, engineered so the experience stays fast on ordinary hardware. It's a
demonstration of the "performance-first 3D" approach behind Servoogle's enterprise web work.

## Stack

- **Framework** — Next.js, TypeScript
- **3D** — Three.js via React Three Fiber, WebGL
- **Styling** — Tailwind CSS
- **Quality** — Playwright (end-to-end) and Vitest (unit); ESLint + Prettier
- **Deploy** — Vercel

## Architecture

The scene, interaction, and UI layers are kept separate so the 3D can be tuned without touching
application logic. See [`architecture.md`](./architecture.md) and [`design.md`](./design.md) for
the structure and the visual system.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run test       # unit (Vitest)
npm run test:e2e   # end-to-end (Playwright)
```

## License

© 2026 Akshin Miranov (Servoogle). All rights reserved. Published publicly as a **portfolio
reference only** — not licensed for reuse. See [`LICENSE`](./LICENSE).

---
Built by [Akshin Miranov](https://github.com/akshinmrv) under the Servoogle name — [servoogle.com](https://servoogle.com).
