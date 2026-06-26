# Portfolio demo recording

## Automated Playwright recording

Install dependencies and the Chromium recorder once:

```bash
npm install
npx playwright install chromium
```

Record the complete guided demo:

```bash
npm run demo:record
```

The command starts the React site automatically, opens it at
`http://127.0.0.1:3000`, records a 1920×1080 walkthrough, and safely fills the
contact form without submitting it.

Outputs are written to:

- `artifacts/demo/omar-ramadan-portfolio-demo.webm`
- `artifacts/demo/01-hero.png` through `07-contact-demo.png`
- `artifacts/playwright-results/` for the Playwright trace
- `artifacts/playwright-report/` for the HTML report

To watch the browser while recording:

```bash
npm run demo:headed
```

To record an already-running deployment:

```powershell
$env:DEMO_URL="https://your-portfolio-domain.com"
npm run demo:record
```

Open the trace:

```bash
npm run demo:trace
```

## OBS Studio recording guide

1. Set the browser window to **1920×1080** and browser zoom to **100%**.
2. In OBS, set Canvas and Output Resolution to **1920×1080** at **30 FPS**.
3. Use Window Capture for Chrome or Edge. Disable the cursor unless you plan to
   use deliberate mouse movement.
4. Use the automated demo in headed mode as your presenter, or scroll manually
   at a steady pace.
5. Record in this order:
   - Hero and positioning statement: 5–7 seconds
   - About and value cards: 6–8 seconds
   - Skills and technology strip: 6–8 seconds
   - Projects grid and filters: 12–18 seconds
   - One project case study: 8–10 seconds
   - Contact form and final CTA: 6–8 seconds
6. Aim for **45–65 seconds** total for LinkedIn. Keep the final export under
   roughly 100 MB when possible.
7. Export as MP4/H.264 from OBS or import the WebM into Microsoft Clipchamp and
   export at 1080p.

For a LinkedIn feed post, keep the 16:9 master at 1920×1080. If you also want a
mobile-first version, create a separate 1080×1350 (4:5) Clipchamp project and
reframe the strongest moments rather than stretching the desktop recording.

Recommended OBS recording format:

- Recording format: MKV for crash safety, then `File → Remux Recordings` to MP4
- Encoder: Hardware H.264 when available
- Rate control: CQP
- CQ level: 18–22
- Audio: optional; use light background music only if you have usage rights

## Microsoft Clipchamp

1. Create a new 16:9 video.
2. Import `artifacts/demo/omar-ramadan-portfolio-demo.webm`.
3. Trim pauses and keep the strongest 45–65 seconds.
4. Add short text overlays, not paragraphs.
5. Export at 1080p.

Suggested overlays:

- `Omar Ramadan — Full Stack Developer`
- `Laravel + React`
- `E-commerce systems built for real business needs`
- `Responsive interfaces • REST APIs • MySQL`
- `Explore selected projects`
- `Open to opportunities and collaborations`

Suggested LinkedIn caption:

> A quick walkthrough of my redesigned Full Stack Developer portfolio.  
> Built with React, Laravel-focused project storytelling, GSAP animations, and
> responsive UX. I’m open to development opportunities and collaborations.
