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

## Contact

The number is `whatsapp` in `src/lib/content.ts`. The chat button opens WhatsApp with the message already written, and so does the form until the keys below are set.

With the keys, the form asks for the visitor's WhatsApp number and delivers the message to mine in one press, through Meta's WhatsApp Cloud API:

1. In [Meta for Developers](https://developers.facebook.com/apps), create an app with the WhatsApp use case. It comes with a free test number.
2. In API Setup, add your own number as a recipient and confirm the code.
3. In [WhatsApp Manager](https://business.facebook.com/wa/manage/message-templates/), create a Utility template named `portfolio_message` in English (`en`) with this body, and wait for approval:

   ```
   New message from your portfolio website.

   Name: {{1}}
   WhatsApp: {{2}}
   Message: {{3}}

   Reply to the number above to answer.
   ```

4. In Business Settings, create a system user with full control of the app and the WhatsApp account, and generate a token that does not expire, with the `whatsapp_business_messaging` permission.
5. In Vercel, add the environment variables below and redeploy.

| Name | Value |
| --- | --- |
| `WHATSAPP_TOKEN` | The system user token |
| `WHATSAPP_PHONE_ID` | Phone number ID of the test number, from API Setup |
