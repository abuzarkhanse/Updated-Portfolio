# Abuzar Khan: portfolio

My personal site, live at [abuzarkhan.vercel.app](https://abuzarkhan.vercel.app/).

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion and Matter.js, and deployed on Vercel.

## What moves

- **Contour map:** the hero background rises into a peak under the mouse or finger, and ripples when tapped.
- **Name:** letters get heavier and wider near the pointer.
- **Projects:** cards tilt, and moving across one plays a small drawing of what the project does.
- **Skills:** tags you can push, drag and throw.
- **Journey:** slide along the ridge to walk through education and experience.
- **Theme:** dark and light, spreading out from the button.

Animations switch off for visitors who ask their device for reduced motion.

## Run it

```bash
npm install
npm run dev
```

## Edit it

All text, projects, skills and dates live in `src/lib/content.ts`. The CV is the PDF in `public/`.

## Contact form

`/api/contact` sends mail through Gmail and needs these environment variables:

| Name | Value |
| --- | --- |
| `EMAIL_USER` | Gmail address that sends the message |
| `EMAIL_PASS` | Gmail app password for that address |
| `EMAIL_TO` | Where messages arrive (defaults to `EMAIL_USER`) |
