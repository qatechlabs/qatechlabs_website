---
title: "How to Test an API with AI: Clear Failures, Fake Outages and Speed"
description: "Use Claude Code and Postman to find three bugs in a small practice API: a wrong total, an order marked paid when it wasn't, and a slow reply."
pubDate: 2027-01-02T06:00:00Z
topic: "AI for QA"
readingTime: "11 min read"
guide:
  thumb: "/images/guides/ai-api-testing.webp"
  clip: "/videos/ai-api-testing-clip.mp4"
  videoLength: "2:54"
---

## 1. Summary

An API is how programs talk to each other. When you press "Buy" in an app, the app sends a request to an API and gets a reply. Testers check that the reply is right.

Postman is a popular tool for that job, and it now has a free plugin for Claude Code. Postman has shared three videos about using AI to test APIs. This guide puts their ideas together and tries them on one small practice API.

- **Clear failures.** A failed test should tell you what broke. [Postman's first video](https://www.youtube.com/watch?v=Oskn99zyXhY) says to name the request, the field and the file that has the final say. AI helpers read that message first, so a clear one helps them too.
- **Fake outages.** Most apps depend on other companies, such as a payment service. In [the second video](https://www.youtube.com/watch?v=pKOOjRoWprc), Postman stands in for those services and pretends they're down, so you can see how your app copes.
- **Speed.** An API can be quick for one person and slow for twenty. [The third video](https://www.youtube.com/watch?v=izAqLgcbOHc) uses the plugin to send lots of requests at once and find what slows things down.

The lesson that ties them together: passing tests only cover the situations you tried. Ours all passed while the shop was still telling customers they had paid when they hadn't.

## 2. Step-by-step: try it yourself

Our practice API belongs to a small shop called Blue Kettle. It has three bugs in it, put there on purpose. You'll find each one with a different kind of test.

You don't need to write code, but you will copy and paste some commands. Watch the main steps first, if you like:

<figure>
  <video controls playsinline preload="metadata" width="3840" height="2160" poster="/images/guides/ai-api-testing-poster-2560.webp" aria-label="Demo of Steps 5 to 10: AI writes API tests, fixes a wrong total, tries a fake payment outage and fixes a slow reply">
    <source src="/videos/ai-api-testing-4k.mp4" type="video/mp4" media="(min-width: 1024px)" />
    <source src="/videos/ai-api-testing-1080p.mp4" type="video/mp4" />
    <track kind="captions" src="/videos/ai-api-testing.vtt" srclang="en" label="English" />
  </video>
  <figcaption>Steps 5 to 10 from a real run on 2 January 2027 (2:54, with sound and captions). We redrew the screens so they're easier to read, shortened long text and waiting time, and used an AI voice. We sent each message to Claude as a single command, so your screen will look different.</figcaption>
</figure>

### What you need

- A Mac or Windows computer. We ran the steps on a Mac.
- [Node.js](https://nodejs.org/), version 22 or later. Install the version marked LTS.
- Claude Code, with a paid Claude plan.

Everything we use from Postman here is free, and we didn't need a Postman account.

Allow about an hour if all of this is new to you.

### Step 1: Install Claude Code

Open a terminal, which is a window where you type commands.

- **Mac:** press Cmd + Space, type `Terminal` and press Enter.
- **Windows:** press Win + X and choose **Terminal** or **Windows PowerShell**.

Paste the line for your computer and press Enter.

Mac:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows:

```powershell
irm https://claude.ai/install.ps1 | iex
```

Type `claude`, press Enter and sign in when it asks. Then type `exit` to leave. If something goes wrong, [this beginner's guide](https://code.claude.com/docs/en/terminal-guide) covers the common errors.

### Step 2: Install Postman's command-line tool

```bash
npm install -g postman-cli
```

If a Mac says `EACCES`, which means it isn't allowed to write there, put `sudo` and a space in front and enter your Mac password.

Check that it worked:

```bash
postman --version
```

We used version 1.104.0. If yours is older, run the install line again.

### Step 3: Get the practice API and the plugin

[Download my-shop-api.zip](/downloads/my-shop-api.zip), unzip it and put the `my-shop-api` folder on your Desktop. Then go to it in the terminal:

```bash
cd ~/Desktop/my-shop-api
```

If Windows can't find it, your Desktop may be in OneDrive. Type `cd`, a space, then drag the folder into the window and press Enter.

Now add Postman's plugin, which teaches Claude how to use Postman. Run these one at a time:

```bash
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install postman@claude-plugins-official --scope project
```

The first line tells Claude where to find plugins. You may already have it, and that's fine. The second adds the plugin to this folder only.

### Step 4: Start the shop

```bash
npm start
```

Leave this window open, because closing it stops the shop. Then open `http://127.0.0.1:4000/products/1` in your browser. You should see something like this:

```json
{"id":1,"name":"Blue Kettle","price":35,"inStock":20}
```

That's an API reply. It has names, such as `price`, and values, such as `35`. Each name is called a field.

Now open `openapi.yaml` from the folder in a plain text editor. It lists the shop's rules. These three matter most:

- The total is the price of one, multiplied by the quantity.
- If the payment service is down, the shop must say so. It must not save the order or call it paid.
- With 20 people using the shop at once, 95 out of 100 replies should arrive in under 500 milliseconds, which is half a second.

If the code and this file disagree, the file is right. That one sentence saves a lot of arguing later.

### Step 5: Ask AI to write the tests

Open a **second** terminal window, go to the folder and start Claude:

```bash
cd ~/Desktop/my-shop-api
claude
```

If it asks whether you trust the folder, say yes. Then paste this:

```text
Read openapi.yaml, then use the Postman plugin to write a collection called "Shop API" that tests the rules in it. Leave out the payment service being down and the speed rule, because we'll test those next.

The shop is running at http://127.0.0.1:4000.

Write each failure message for someone who has never seen this API: name the endpoint and the field, say what we expected and what we got, and say that openapi.yaml is right if the two disagree.

Don't change server.js.
```

A collection is Postman's name for a group of saved requests and their tests. An endpoint is one address in the API, such as `/orders`.

Claude asks before it runs commands. Read each request, then approve it. It may also mention that you aren't signed in to Postman. You don't need to be.

Ours took just under two minutes and wrote 30 checks.

### Step 6: Run the tests and fix the first bug

Open a third terminal window, go to the folder and run the tests yourself:

```bash
cd ~/Desktop/my-shop-api
postman collection run "postman/collections/Shop API"
```

We got two failures. This is part of the first one:

```text
Endpoint POST /orders with {"productId": 1, "quantity": 2},
field "total": expected 70 (price of one, 35, multiplied by
the quantity, 2), but got 35 (number). [...] If the API and
openapi.yaml disagree, openapi.yaml is right and the API
needs fixing.
```

Without our instructions, a test might just say `expected 35 to equal 70`. This one tells you which request went wrong, which field, and who's right.

The second failure was the same bug, seen again when the test read the order back. One bug can fail more than one test, so read the messages before you count the bugs.

Go back to Claude and paste your own message where the brackets are:

```text
The order total test failed. Here is the message:
[paste the failure message here]
Fix the cause in server.js. Don't change the test.
```

It changed one line:

```diff
- total: product.price,
+ total: product.price * quantity,
```

The shop restarts by itself when the file changes. Run the tests again, and they should all pass.

It would be easy to stop here. All 30 checks are green, but two bugs are left.

### Step 7: Pretend the payment service is down

Our shop asks a payment service to take the money. The one in the folder is pretend, and it always says yes. Real ones sometimes break.

In Claude, type `/clear` so that it starts fresh. Then send this:

```text
Let's see what happens when payments go down. Use Postman to make a simulation called "Outage" where the payment service always replies 503, and run it on port 4010.

Then run npm run start:outage, which starts a second copy of the shop on port 4100 that uses it. Place one order there and tell me what the customer would see. Compare it with openapi.yaml.

Don't change server.js. Stop the simulation and the second shop when you finish.
```

A simulation is Postman standing in for another service. `503` is the code a service sends when it can't help right now.

Our customer saw this:

```json
{"id":1,"product":"Blue Kettle","quantity":2,"total":70,"status":"paid"}
```

Nobody took any money, but the shop said "paid" and saved the order. Here is how Claude put it:

> When payments are down, the customer is told their order went through and was paid. They're never charged, and the shop keeps the order as paid anyway.

### Step 8: Fix it and try the outage again

```text
Fix server.js so it follows openapi.yaml when payments are down. Then run the same outage again, and run the Shop API tests to check nothing else broke.
```

Now the same order gets this reply, and nothing is saved:

> The payment service is down. You have not been charged and no order was placed. Please try again later.

Trying the outage again matters. The 30 checks passed before this fix and after it, so they can't tell you whether it worked.

### Step 9: Test the speed

Ask Claude for a small collection:

```text
Make a Postman collection called "Speed" with one request, GET /products/1, and a test that it answers 200. Don't run it.
```

`200` means the request worked. Now run the speed test yourself, in the third window:

```bash
postman performance run "postman/collections/Speed" --peak-vu 20 --duration 1 --load-profile fixed --pass-if "less_than(p95, 500)"
```

It takes a minute. In plain words, the command says:

- `--peak-vu 20`: act like 20 people. Postman calls them virtual users.
- `--duration 1`: keep going for one minute.
- `--load-profile fixed`: use all 20 from start to finish.
- `--pass-if "less_than(p95, 500)"`: pass if 95 out of 100 replies arrive in under 500 milliseconds. That's what "p95" means.

Ours failed:

```text
Performance test failed
p95 < 500ms (actual: 1017.94ms)
```

Most replies took about a second. With one person, the same page took about 50 milliseconds.

**Only do this to a system you're allowed to test.** A speed test sends a lot of requests, and it could slow down or break a real website.

### Step 10: Find out why it's slow

Put your own number in this message if it's different:

```text
The speed test failed. With 20 people at once, 95 out of 100 replies took up to 1018 milliseconds, and openapi.yaml says under 500. Find out why in server.js, explain it in plain words and fix it.
```

Claude found that the shop checked stock for one customer at a time:

> It's like a shop with one till where each customer takes 50 ms. If 20 people arrive together, the first waits 50 ms, the second 100 ms, and the last waits 20 × 50 = 1000 ms.

It let the checks run side by side. Run the command from Step 9 again. Here are our two runs:

| | Before | After |
| --- | --- | --- |
| 95 out of 100 replies arrive within | 1,018 ms | 56 ms |
| Requests answered in a minute | 1,192 | 16,864 |

Last, run the Shop API tests once more, because a speed fix can break something else. All 30 of ours passed.

### Step 11: Try it on your own work

1. Find the rules for one API you test. Your developers may already have an `openapi.yaml`. If not, write down five rules in plain words.
2. Use the message from Step 5 with your rules and the address of a test system.
3. List the other services your API depends on. Pick one and ask, "What does the customer see when this is down?"
4. Agree on a speed target before you measure. Then you'll know whether the result is good or bad.

For more practice, go back to the shop. Ask Claude to add the outage check to your tests, so that you don't have to remember it.

### Three things to be careful about

- **Check what it says.** Run the tests yourself, as we did here. Don't rely on the AI's summary alone.
- **Your results will differ.** AI doesn't answer the same way twice. You may get more or fewer checks, and your computer may be faster or slower than ours.
- **Keep private data out.** Use made-up names and card numbers, and never paste passwords or secret keys into a message.

## Credits

This guide builds on three videos from Postman:

- [Stop Writing Useless API Test Failures](https://www.youtube.com/watch?v=Oskn99zyXhY), December 2026
- [Building & Testing API Changes Against Simulated Outages with Claude Code & Postman](https://www.youtube.com/watch?v=pKOOjRoWprc), November 2026
- [Run Performance Tests with the Postman Plugin](https://www.youtube.com/watch?v=izAqLgcbOHc), presented by Talia Kohan, November 2026

We worked from Postman's descriptions of the videos, and took the details from its written guides to [the Claude Code plugin](https://blog.postman.com/postman-plugin-for-claude-code-a-hands-on-guide/), [simulating failures](https://learning.postman.com/docs/postman-cli/workflows/postman-cli-workflow-simulate-failures) and [speed tests](https://learning.postman.com/docs/postman-cli/postman-cli-performance).

Blue Kettle, its API and the messages to Claude are our own.

© 2027 QA Tech Labs. We wrote this guide and made the demo video, so please don't republish them without asking us. The original videos belong to their makers. We aren't connected with Anthropic or Postman.
