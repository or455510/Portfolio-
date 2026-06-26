# Omar Ramadan — Developer Portfolio

A responsive Full Stack Developer portfolio built with React, Tailwind CSS, and
Framer Motion. It includes filterable project case studies, a lightweight
CSS-based 3D hero visual, grouped technical skills, and an EmailJS contact form.

## Run locally

```bash
npm install
npm start
```

Create a production build with:

```bash
npm run build
```

## Contact form

Copy `.env.example` to `.env.local` and provide the EmailJS service, template,
and public key:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

The EmailJS template should use these form variables:

- `{{from_name}}`
- `{{from_email}}`
- `{{from_subject}}`
- `{{message}}`
- `{{to_email}}`

Set the template recipient to `or455510@gmail.com`. EmailJS public keys are safe
to use in frontend applications; never add an email account password or private
service credential to this repository.

## Add or edit projects

Project content lives in `src/constants/myprojects.js`. Add a new object to the
`webprojects` array and import its screenshots at the top of that file.

Each project supports:

- `name`, `summary`, and full case-study copy
- `images`
- `stack`
- one or more filter `categories`
- optional `github` link
- optional `featured: true`

Use an existing project object as the template. Keep screenshots compressed and
prefer WebP or AVIF for new assets.

## CV download

Place the real PDF at:

```text
public/cv/Omar-Ramadan-CV.pdf
```

Until that exact file exists, the portfolio shows a disabled “CV coming soon”
control rather than a broken link. No code change is required after adding the
PDF.

## Animation

GSAP and ScrollTrigger power the page-load, section reveal, stagger, navbar,
and subtle hero parallax animations. Framer Motion remains responsible for
interactive layout transitions such as project filtering and the project modal.
Animations are scoped and cleaned up per component and respect the user’s
reduced-motion preference.

## Automated portfolio demo

Run `npm run demo:record` to create a Playwright-recorded 1080p walkthrough,
section screenshots, an HTML report, and a trace. The walkthrough fills the
contact form with demo data but never submits it.

Run `npm run demo:headed` to watch the same automated presentation in a visible
Chromium window while OBS Studio records it.

See `DEMO_RECORDING.md` for OBS Studio, Microsoft Clipchamp, LinkedIn duration,
caption, and text-overlay recommendations.
