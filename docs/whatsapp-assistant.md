# WhatsApp AI lead assistant: setup guide

When a student messages you on WhatsApp, the assistant (Claude) replies for you if you have not replied within a few minutes. It answers questions about courses, fees and batches, asks a short questionnaire, keeps a record of every lead with a status, and sends you a summary every evening at 9 PM IST.

## What it does

- **Replies when you are busy.** Three modes, switched on the leads page or by WhatsApp command:
  - **Auto** (default): waits `WHATSAPP_AI_DELAY_SECONDS` (default 180 seconds). If you have not replied by then, the AI replies.
  - **Busy**: the AI replies straight away.
  - **Off**: the AI never replies, but still keeps the lead records up to date.
- **Steps back when you step in.** As soon as you write in a chat yourself, the AI stays quiet in that chat for `WHATSAPP_AI_PAUSE_HOURS` (default 12). This needs coexistence (option B below), because only then can the site see the messages you send from your phone.
- **Questionnaire**, one or two questions at a time: name, current role and experience, course, goal, preferred timing and city, and whether they want a free demo class. It never confirms a demo time itself. It tells the student that you will confirm the slot.
- **Hands over to you** (marked "Needs you") for discounts, refunds, complaints, corporate training, custom schedules, payment problems, or anything it cannot answer from the website's own content.
- **Statuses:** New, Answering questions, Looking for demo, Demo scheduled, Demo done, Enrolled (part paid), Enrolled (fully paid), Not interested. The AI only sets the first three and Not interested. You set Demo scheduled and Demo done. A Razorpay course payment from the same phone number sets Enrolled (part paid or fully paid) automatically. Mark Enrolled (fully paid) yourself when the 40% balance arrives by UPI.
- **Demo and regular-session timings.** Each lead keeps the demo date and time you committed to, and the regular batch (or a custom one-to-one timing) the student committed to. The AI fills these in when you confirm a time in the chat yourself, or when the student accepts a slot you offered. It never books a time on its own. You can also set them on the leads page or by WhatsApp command. Setting a demo time moves the lead to Demo scheduled.
- **Daily summary at 9 PM IST:** tomorrow's demos and regular classes, later demos this week, timings committed today, plus new leads, active chats, AI replies, payments, counts per status, who needs you, who is waiting for a demo slot, and who owes the balance.
- **Leads page** at `https://www.qatechlabs.com/admin/leads` (password protected): today's and tomorrow's schedule, upcoming demos, each batch with the students committed to it, custom timings, then every lead with its answers, status (change it from a dropdown), demo time and regular timing, notes, payments and the full chat, plus a box to reply to the student yourself.

Regular class days and times for each batch come from `days`, `startTime` and `endTime` in `batches` (`src/config/site.ts`), so fill those in when you add a batch.

Facts about courses, fees and batches come from the website itself (`src/content/courses/*.md` and `batches` in `src/config/site.ts`), so the AI's answers stay current when you update the site.

## Pick the number students will message

| | A. New dedicated number | B. Your current number (coexistence) |
| --- | --- | --- |
| Students message | A new number you promote | 99083 13169, as today |
| You keep chatting on your phone | No. Read chats on the leads page. | Yes, in the WhatsApp Business app |
| How you reply yourself | From the chat box on the leads page (the AI then pauses in that chat) | From your phone, and the AI pauses automatically |
| Meta setup | Directly in your own Meta app (free) | Through a WhatsApp partner (BSP) such as 360dialog, which charges a monthly fee |
| Needs | A SIM that is not on WhatsApp | 99083 13169 on the **WhatsApp Business** app (not normal WhatsApp) for at least 7 days |

Why a partner for B: Meta's coexistence sign-up is part of "Embedded Signup", which is built for partners. A business that owns its own developer app gets "This Meta Business Account owns the app" and cannot pick itself.

WhatsApp charges for both options: since 1 October 2026 each number gets 1,000 free service replies a month, then a small fee per message (about ₹0.15 in India). Add a payment method in WhatsApp Manager, or replies can stop.

## Common setup (both options)

1. **Lead storage.** In Vercel, open the `qatechlabs-website` project, then **Storage**, **Marketplace**, **Upstash Redis**, free plan, connect it to the project. It adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.
2. **Environment variables** in Vercel (Settings, Environment Variables, Production):

   | Name | Value |
   | --- | --- |
   | `ANTHROPIC_API_KEY` | Your Claude API key from console.anthropic.com (the same key the website chat uses) |
   | `ADMIN_PASSWORD` | A long password for the leads page |
   | `CRON_SECRET` | Any random text of 16+ characters. Vercel uses it to call the daily summary. |
   | `WHATSAPP_VERIFY_TOKEN` | Any random text. You paste the same text into Meta or 360dialog. |
   | `WHATSAPP_ADMIN_NUMBERS` | Optional. Another number of yours (for example `919876500000`) that can send commands to the business number. |
   | `WHATSAPP_AI_DELAY_SECONDS` | Optional. Default 180, maximum 240. |
   | `WHATSAPP_AI_PAUSE_HOURS` | Optional. Default 12. |

3. **Daily summary delivery.** It goes to `WHATSAPP_NOTIFY_TO` (your 99083 13169) through the existing alerts sender (`WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`). WhatsApp only delivers plain text if you messaged that sender in the last 24 hours. To make it arrive every day, create a **Utility** message template in WhatsApp Manager:
   - Name: `daily_lead_summary`, language English
   - Body: `Your QA Tech Labs lead summary for today: {{1}}. Open the leads page for details.`
   - After approval, set `WHATSAPP_SUMMARY_TEMPLATE=daily_lead_summary`. The summary then arrives on one line, with " | " between items, because WhatsApp templates cannot contain line breaks.
   - Note: Meta's free test sender can only message the numbers you verified on it. Your number is already verified there.

## Option A: new dedicated number, your own Meta app

1. developers.facebook.com, **My Apps**, open **QA Tech Labs Alerts**, **WhatsApp**, **API Setup**, **Add phone number**. Enter the new number, a display name ("QA Tech Labs"), and verify it by SMS.
2. WhatsApp Manager, **Payment settings**: add a card.
3. A permanent token: business.facebook.com, **Settings**, **System users**, add an admin system user, **Assign assets** (the app and the WhatsApp account, full control), **Generate token** with `whatsapp_business_messaging` and `whatsapp_business_management`, never expires.
4. App secret: in the app, **App settings**, **Basic**, **App secret**, **Show**.
5. Vercel variables:
   - `WHATSAPP_LEADS_TOKEN` = the system user token
   - `WHATSAPP_LEADS_PHONE_ID` = "Phone number ID" of the new number (API Setup page)
   - `WHATSAPP_APP_SECRET` = the app secret
6. Deploy (see below). Then in the app: **WhatsApp**, **Configuration**, **Webhook**, **Edit**:
   - Callback URL: `https://www.qatechlabs.com/api/whatsapp/webhook`
   - Verify token: your `WHATSAPP_VERIFY_TOKEN`
   - **Verify and save**, then **Manage**, and subscribe to **messages**.
7. Switch the app to **Live** mode (App Mode toggle at the top) so messages from real students reach the webhook.
8. Test: message the new number from another phone.

## Option B: keep 99083 13169 with coexistence (via 360dialog)

1. Make sure 99083 13169 runs on the **WhatsApp Business** app, updated to the latest version. Back up your chats first.
2. Sign up at 360dialog, choose **Connect existing WhatsApp Business App** (coexistence), log in with Facebook, pick your business portfolio, and scan the QR code shown in the WhatsApp Business app. Choose to share chat history if you want it.
3. In the 360dialog hub, create an API key for the number.
4. Vercel variables:
   - `WHATSAPP_LEADS_PROVIDER` = `360dialog`
   - `WHATSAPP_LEADS_TOKEN` = the 360dialog API key
5. Deploy, then point 360dialog's webhook at the site (run this once in Terminal):

   ```bash
   curl -X POST https://waba-v2.360dialog.io/v1/configs/webhook \
     -H "D360-API-KEY: <your key>" -H "content-type: application/json" \
     -d '{"url":"https://www.qatechlabs.com/api/whatsapp/webhook?key=<WHATSAPP_VERIFY_TOKEN>"}'
   ```

6. Keep using the WhatsApp Business app as normal. Open it at least once every two weeks, and do not uninstall it, or the connection drops.
7. Limits in coexistence: no blue tick, broadcast lists become read-only, disappearing and view-once messages are not supported, and linked devices (WhatsApp Web, desktop) are logged out once during setup.

## Commands (from a number in `WHATSAPP_ADMIN_NUMBERS`, sent to the business number)

| Command | What it does |
| --- | --- |
| `summary` | Sends today's summary now |
| `schedule` | Today's and tomorrow's demos and classes, demos in the next 7 days, custom timings |
| `demo 9876543210 2026-12-05 19:00` | Records a committed demo time (India time). `demo 9876543210 clear` removes it. |
| `batch` | Numbered list of current batches |
| `batch 9876543210 1` | The student committed to batch 1 from that list |
| `timing 9876543210 One-to-one Tue and Fri 8 PM` | A custom regular timing instead of a batch |
| `leads` | The 25 most recent leads with status |
| `demo` | Who is waiting for a demo or has one scheduled |
| `mode auto` / `mode busy` / `mode off` | Changes when the AI replies |
| `status 9876543210 demo_done` | Sets a lead's status. Statuses: `new`, `qualifying`, `looking_for_demo`, `demo_scheduled`, `demo_done`, `enrolled_partial`, `enrolled_full`, `not_interested` |
| `note 9876543210 demo Sat 11 AM` | Adds a note the AI can see |

## Deploy

Production deploys run from the Mac (see project notes): pull `main` into the deploy folder, keep `private/`, run `npx vercel@latest deploy --prod`. The daily summary is a Vercel cron in `vercel.json` (15:30 UTC = 9 PM IST). On the Hobby plan Vercel may run it any time within that hour.

## Check it is working

- `https://www.qatechlabs.com/admin/leads` shows leads as students write.
- Preview the summary: `curl -H "Authorization: Bearer <CRON_SECRET>" "https://www.qatechlabs.com/api/whatsapp/daily-summary?preview=1"`
- Vercel, project, **Logs**: filter by `/api/whatsapp/webhook` for errors.
