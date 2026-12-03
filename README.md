# qatechlabs.com

Marketing and learning site for QA Tech Labs. Built with [Astro](https://astro.build) and Tailwind CSS, deployed as a static site.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where to edit things

| What | Where |
| --- | --- |
| Business details, social links, form endpoint, WhatsApp number, recordings playlist | `src/config/site.ts` |
| Upcoming batches | `batches` array in `src/config/site.ts` (past dates hide automatically) |
| Testimonials | `testimonials` array in `src/config/site.ts` |
| Courses (price in INR, syllabus) | `src/content/courses/*.md` |
| Blog posts | `src/content/blog/*.md` |
| Downloads / resources | `src/content/resources/*.md` (`access: free` or `paid`, `link` to file or payment page) |
| Colours and fonts | `src/styles/global.css` (`@theme` block) |
| Logo | `src/components/Logo.astro` and `public/favicon.svg` |

### Taking payments

Course enrolment uses Razorpay Checkout. The price always comes from the course file (`price`, in INR), and the server creates the Razorpay order and verifies the payment signature (`src/pages/api/razorpay/`).

1. In the Razorpay Dashboard, go to Account & Settings, API Keys, and generate a key (use Test mode first).
2. In Vercel, Settings, Environment Variables, add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` for Production, then redeploy.
3. Test with a Test mode key and Razorpay's test UPI/cards, then swap in the Live keys.

Until the keys are set, "Enrol now" shows a message pointing people to the contact page. Every payment appears in the Razorpay Dashboard with the student's name, email, phone and course in its notes.

### Contact form

Create a free form at https://formspree.io, copy the endpoint into `site.formEndpoint`. Until then the form opens the visitor's email app.

### WhatsApp AI lead assistant

Answers student enquiries on WhatsApp when you are busy, tracks each lead's status, and sends a daily summary at 9 PM IST. Private leads page: `/admin/leads`. Setup steps: [docs/whatsapp-assistant.md](docs/whatsapp-assistant.md).

### AI assistant (chat widget)

The floating "Ask QA Tech Labs AI" widget calls `/api/chat`, a serverless function that uses the Claude API with the site's own course, batch, resource and FAQ content as context. It hands off to the contact page or WhatsApp for anything it cannot answer.

1. Create an API key at https://console.anthropic.com.
2. In Vercel → Settings → Environment Variables add `ANTHROPIC_API_KEY`. Locally, copy `.env.example` to `.env`.
3. Model and limits live at the top of `src/pages/api/chat.ts`.

Until the key is set, the widget shows "The assistant is not configured yet" and points to the contact page.

## Deploy (Vercel)

1. Import this repo at https://vercel.com/new (framework is detected automatically).
2. Add the domain `qatechlabs.com` and `www.qatechlabs.com` in Vercel → Settings → Domains.
3. In GoDaddy DNS add: `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`.
4. Every push to `main` deploys automatically.
