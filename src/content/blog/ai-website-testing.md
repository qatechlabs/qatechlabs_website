---
title: "How to Let AI Test Your Website, Fix the Bug and Explain a Failed Test"
description: "Follow one small online shop from bug to fix. AI tests it, fixes what you point at in Chrome, repairs a broken test and explains a failed one."
pubDate: 2026-12-29T06:00:00Z
topic: "AI for QA"
readingTime: "12 min read"
guide:
  thumb: "/images/guides/ai-website-testing.webp"
  clip: "/videos/ai-website-testing-clip.mp4"
  videoLength: "2:43"
---

## 1. Summary

AI can now help with most of a tester's day: trying out a website, reporting a bug, updating old tests and working out why a test failed. We found four good videos, each about one of those jobs. This guide puts them together, using one small practice shop from start to finish.

- **Test.** Playwright is a free tool that controls a browser. Its command-line version lets an AI helper open your site, click, type and take screenshots. In [Playwright's demo](https://www.youtube.com/watch?v=Be0ceKN81S8), it used about a quarter of the AI's working memory that the older method (called MCP) needed for the same job.
- **Report.** In [Chrome's developer tools](https://www.youtube.com/watch?v=eMyPaU94KOM), you can now click part of a page, write a comment and send it to your AI helper. It fixes the code and replies under your comment.
- **Repair.** When a website changes on purpose, old tests break. [Playwright's healer](https://www.youtube.com/watch?v=PKZsdyAuuPc) runs the broken test, looks at the page, updates the test and runs it again.
- **Explain.** OpenAI has shared [the helpers its own engineers use](https://x.com/OpenAIDevs/status/2135824420178682339). One of them reads a failed test run and reports the likely cause, without changing any code. It needs a developer account, so we do a simpler version with Claude Code.

The lesson that ties them together: when a test fails, first ask whether the website is wrong or the test is wrong. You'll see both here.

## 2. Step-by-step: try it yourself

Our practice shop is called Blue Kettle. It sells one kettle, it has three tests, and all three pass. It also has a bug that none of them catch.

You don't need to write code, but you will copy and paste some commands. Watch the main steps first, if you like:

<figure>
  <video controls playsinline preload="metadata" width="3840" height="2160" poster="/images/guides/ai-website-testing-poster-2560.webp" aria-label="Demo of Steps 5 to 10: AI tests a practice shop, fixes a bug, repairs a test and explains a failed test">
    <source src="/videos/ai-website-testing-4k.mp4" type="video/mp4" media="(min-width: 1024px)" />
    <source src="/videos/ai-website-testing-1080p.mp4" type="video/mp4" />
    <track kind="captions" src="/videos/ai-website-testing.vtt" srclang="en" label="English" />
  </video>
  <figcaption>Steps 5 to 10 from a real run on 29 December 2026 (2:43, with sound and captions). We redrew the screens so they're easier to read, shortened long text and waiting time, and used an AI voice. A script typed the two Chrome comments. We sent each message to Claude as a single command, so your screen will look different.</figcaption>
</figure>

### What you need

- A Mac or Windows computer. We ran the steps on a Mac.
- [Google Chrome](https://www.google.com/chrome/), version 159 or later. To check, open the Chrome menu, then **Help** and **About Google Chrome**.
- [Node.js](https://nodejs.org/), version 20 or later. Playwright needs it. Install the version marked LTS.
- Claude Code, with a paid Claude plan. Playwright and the Chrome tools are free.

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

### Step 2: Download the practice shop

[Download my-shop-test.zip](/downloads/my-shop-test.zip), unzip it and put the `my-shop-test` folder on your Desktop.

### Step 3: Set it up

In the terminal, go to the folder:

```bash
cd ~/Desktop/my-shop-test
```

If Windows can't find it, your Desktop may be in OneDrive. Type `cd`, a space, then drag the folder into the window and press Enter.

Now run these three commands, one at a time:

```bash
npm install
npx playwright-cli install --skills=claude
npx playwright init-agents --loop=claude
```

The first installs Playwright. The second teaches Claude how to use it. The third adds the healer you'll need in Step 9.

Now run the tests:

```bash
npx playwright test
```

You should see `4 passed`. Three are the shop's tests. The fourth is an empty one that the setup added.

### Step 4: Open the shop

```bash
npx http-server . -p 8000 -c-1
```

Leave this window open, because closing it closes the shop. In Chrome, go to `http://localhost:8000`.

These are the shop's rules:

- A kettle costs $30.
- Delivery costs $6.
- Delivery is free when the kettles come to more than $50.

Play with it for a minute. Can you find the bug before the AI does?

### Step 5: Ask AI to test it

Open a **second** terminal window, go to the folder again and start Claude:

```bash
cd ~/Desktop/my-shop-test
claude
```

It may ask if you trust the folder, and if you want to use the Playwright tools it found there. Say yes to both. Then paste this:

```text
Test the shop at http://localhost:8000 with playwright-cli. Try different quantities and place an order.

The rules: a kettle costs $30, and delivery is $6, or free when the kettles come to more than $50.

Take a screenshot of anything that looks wrong.
Write what you find in report.md: what you did, what you expected and what happened.

Don't change the site or its tests.
```

Claude asks before it runs commands. Read each request, then approve it.

Ours took a little over two minutes. This is part of what it found:

| Order | Shop's total | Correct total |
| --- | --- | --- |
| 1 kettle | $36 | $36 |
| 2 kettles | $30 | $60 |
| 10 kettles | $30 | $300 |

The total ignores the quantity. It's right for one kettle, which is why the shop's tests missed it.

Claude also placed an order for zero kettles, and one with no email address. We'll leave those for you to fix at the end.

The rules in the message matter. Without them, the AI has to guess what "correct" means.

### Step 6: Connect Claude to Chrome

In Claude, send these two lines, one at a time. They add Google's free Chrome tools:

```text
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
```

```text
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
```

Type `exit`, then start `claude` again so that it picks them up.

Google collects usage statistics from this tool by default. Its page explains [how to turn that off](https://github.com/ChromeDevTools/chrome-devtools-mcp#usage-statistics).

### Step 7: Comment on the bug

Send this:

```text
/inspect-in-devtools Open http://localhost:8000 and let me review it.
I will leave two comments. Fix each one in the files in this folder and reply to it in DevTools.
Don't change the tests.
```

A new Chrome window opens with the developer tools beside the shop. In that window:

1. Change the quantity to 2, so that you can see the wrong total.
2. In the developer tools, click the comment button. It's a small speech bubble in the top row, and it only shows up while an AI helper is connected.
3. In the **Elements** list, click the line that contains `id="total"`.
4. Type `The total stays the same when I order 2 kettles. It should be $60.` and click **Send to agent**.
5. Click the line that contains `id="buy"`, type `Please change this button to say "Place order".` and send that too.

Claude fixes the files and replies under each comment. This was its reply to our first one:

> Fixed in shop.js: the total was computed as unit price + delivery, ignoring quantity. It now uses the line total (price × quantity) + delivery, so 2 kettles shows Total: $60 with free delivery.

Reload the shop and check it yourself. Two kettles should now cost $60.

If nothing happens after a comment, tell Claude `Check for new comments`. It only watches for a short while.

### Step 8: Run the tests again

Open a third terminal window, go to the folder and run the tests:

```bash
cd ~/Desktop/my-shop-test
npx playwright test
```

This time one fails:

```text
Error: locator.click: Test timeout of 30000ms exceeded.
waiting for getByRole('button', { name: 'Buy' })
```

The test is waiting for a button called "Buy". We renamed it to "Place order" on purpose. So the shop is right, and the test is out of date.

### Step 9: Let AI repair the test

Go back to Claude and send this:

```text
Use the playwright-test-healer agent to fix the failing test.
The button was renamed on purpose, so update the test and don't change the site.
```

In our run, it changed one line in just over a minute:

```diff
- await page.getByRole('button', { name: 'Buy' }).click();
+ await page.getByRole('button', { name: 'Place order'}).click();
```

Run `npx playwright test` again. You should be back to `4 passed`.

**Be careful with this step.** The healer's job is to get tests passing. If it decides that the website is broken, it can mark the test to be skipped. Only use it when you know the change was made on purpose, and always read what it changed.

### Step 10: Ask AI why a test failed

Now for a failure where the test is right. We'll pretend that a colleague made a typing mistake.

1. Open `shop.js` in a plain text editor.
2. Change `FREE_DELIVERY_OVER = 50` to `FREE_DELIVERY_OVER = 500` and save.
3. Run `npx playwright test`. The delivery test fails.

In the Claude window, type `/clear` so that it starts fresh. Then send this:

```text
A test run just failed. Find out why, but don't change any files. Run npx playwright test, read the results and the code, then tell me:
1. Which test failed, and the first error.
2. Is the site wrong or is the test wrong? Show your evidence.
3. What should I check next?
The shop's rule is free delivery when the kettles come to more than $50.
```

We got an answer in about half a minute:

> The site is wrong, not the test. The free-delivery limit in the site code is set to $500 instead of $50.

It named the line, `shop.js:3`, and said we should confirm that $50 really is the rule before changing it. A good tester would ask the same thing.

Change 500 back to 50, run the tests and check that they all pass.

### Step 11: Try it on your own work

1. Write down the rules of one page you test, just as we did for the shop.
2. Use the message from Step 5 with your page's address and rules. Use a test site, not the live one, because the AI may place orders or send forms.
3. The next time a test fails, start with the message from Step 10. Only use the healer if the answer is "the test is wrong".

For more practice, go back to the shop. Ask Claude to stop orders for zero kettles, then ask it to add a test for that and one for the two-kettle total.

### Three things to be careful about

- **Check what it says.** One of Claude's summaries told us the total had been stuck at $36 for two kettles. It was $30. The fix was right, but the summary wasn't.
- **Your results will differ.** AI doesn't answer the same way twice. We also used different Claude models for different steps, so your times may be longer or shorter.
- **Keep private data out.** Use made-up names, emails and card numbers. Don't point the AI at pages that show real customers.

## Credits

This guide builds on four videos:

- [Playwright CLI vs MCP](https://www.youtube.com/watch?v=Be0ceKN81S8), Playwright, February 2026
- [What's New: Chrome DevTools](https://www.youtube.com/watch?v=eMyPaU94KOM), Google Chrome, December 2026. See also [Google's written steps](https://developer.chrome.com/docs/devtools/agents/use-cases/agent-context-comments).
- [How to Heal Failing Playwright Tests Automatically](https://www.youtube.com/watch?v=PKZsdyAuuPc), Playwright, October 2025. See also [Playwright's own guide](https://playwright.dev/docs/test-agents).
- [How we use agents at OpenAI](https://x.com/OpenAIDevs/status/2135824420178682339), OpenAI Developers, December 2026. For Step 10 we worked from [OpenAI's written guide](https://developers.openai.com/api/docs/guides/agents-api/prebuilt-agents/ci-diagnosis).

Blue Kettle, its tests and the messages to Claude are our own.

© 2026 QA Tech Labs. We wrote this guide and made the demo video, so please don't republish them without asking us. The original videos belong to their makers. We aren't connected with Anthropic, Google, Microsoft or OpenAI.
