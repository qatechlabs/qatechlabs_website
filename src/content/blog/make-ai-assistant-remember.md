---
title: "How to Make Your AI Assistant Remember What You Teach It"
description: "Teach Claude a rule once and have it remember in the next chat. A beginner's guide for testers, with no coding."
pubDate: 2026-12-23
topic: "AI for QA"
readingTime: "7 min read"
guide:
  thumb: "/images/guides/make-ai-assistant-remember.webp"
  clip: "/videos/ai-assistant-memory-clip.mp4"
  videoLength: "2:23"
---

## 1. Summary

You tell an AI assistant how your team writes test cases. It does a good job. The next day you open a new chat and have to explain it all over again.

Lamis Mukta, who works at Anthropic, gave a talk about fixing this. You can [watch it on YouTube](https://www.youtube.com/watch?v=tTcxVv8HHNw) (32 minutes). These are the main points:

- **A smart AI still doesn’t know your work.** It has no idea how your team names things or what went wrong last week. Someone has to tell it.
- **A plain text file is enough to start.** Write your instructions in a file the AI reads each time. Anthropic began this way and found it worked surprisingly well.
- **Let the AI take its own notes.** When it learns something useful, it writes it down for next time.
- **Don’t make it read everything.** Long notes get in the way. Keep them short and let it look up the rest when needed.
- **Notes go bad.** Some become outdated and some were wrong from the start. Keep old versions so you can undo a mistake, and be careful about who can change notes that everyone shares.
- **Clean up the notes regularly.** Mukta calls this “dreaming”. The AI looks back over past work, spots mistakes that keep happening and suggests better notes. A person can then accept or reject each suggestion.

Mukta says this makes the AI more accurate, and also faster and cheaper to run. The talk doesn’t give any numbers, so try it on your own work and see.

## 2. Step-by-step: try it yourself

The talk doesn’t include a demo. The steps below are a small exercise we put together from its ideas. You’ll teach Claude one rule, close the chat, and see if it still knows the rule in a new one.

You don’t need to write any code. Watch the steps being done first, if you like:

<figure>
  <video controls playsinline preload="metadata" width="3840" height="2160" poster="/images/guides/make-ai-assistant-remember-poster-2560.webp" aria-label="Demo of Steps 4 to 7: teaching Claude a rule and checking it in a new chat">
    <source src="/videos/ai-assistant-memory-4k.mp4" type="video/mp4" media="(min-width: 1024px)" />
    <source src="/videos/ai-assistant-memory-1080p.mp4" type="video/mp4" />
    <track kind="captions" src="/videos/ai-assistant-memory.vtt" srclang="en" label="English" />
  </video>
  <figcaption>Steps 4 to 7 from a real run on 23 December 2026 (2:23, with sound and captions). We redrew the screens so they’re easier to read, cut the waiting time and used an AI voice for the narration. We ran it in the command-line version of Claude Code, so your screen will look different.</figcaption>
</figure>

### What you need

- A Windows or Mac computer.
- The Claude desktop app.
- A paid Claude plan. The part of the app used here, called Claude Code, [isn’t in the free plan](https://code.claude.com/docs/en/desktop-quickstart).

### Step 1: Install the app

Download Claude for [Mac](https://claude.ai/claude-code/desktop-download?platform=mac) or [Windows](https://claude.ai/claude-code/desktop-download?platform=win). Install it, open it and sign in.

### Step 2: Make a practice folder

Create a new, empty folder on your computer and name it `my-test-helper`. Your Documents folder is a good place for it. Don’t use a real work project yet.

### Step 3: Open the folder in Claude

1. In the Claude app, click **Code** at the top of the sidebar.
2. Look at the row of options near the message box. Click the first one and choose the top entry under **Local**. This means Claude will work on your own computer.
3. Click the folder option next to it, choose **Open folder…** and pick `my-test-helper`.
4. In the same row, set the permission mode to **Manual**. Claude will now ask you before it changes any file.

### Step 4: Create the memory files

Copy this whole message, paste it into Claude and send it:

```text
Create three files in this folder.

File 1: CLAUDE.md, with exactly this text:

# How to work in this folder

Before you start a task:
- Read memory.md.

When you finish a task:
- If I taught you a rule or you learned something useful, add it to memory.md with today's date.
- If it is already there, update it. Do not write it twice.
- Add a short entry to session-notes.md: the task, what went wrong, and what fixed it.

Always:
- Keep each note to one or two lines.
- Never save passwords, private keys or customer details.

File 2: memory.md, with exactly this text:

# Things to remember

- Write test cases as a table with these columns: ID, Steps, Expected result.

File 3: session-notes.md, with exactly this text:

# Session notes
```

Claude will show you each file and ask for permission. Approve all three.

Here is what each file is for:

| File | What it’s for |
| --- | --- |
| `CLAUDE.md` | Your instructions. Claude Code reads this file by itself at the start of every chat. |
| `memory.md` | Facts and rules worth keeping. |
| `session-notes.md` | A short diary of what happened in each chat. |

### Step 5: Teach it something

Start a **new session** in the same folder, so that Claude picks up the new instructions. A session is just a chat. Click **+ New** in the sidebar and check that `my-test-helper` is still the chosen folder. Then send this:

```text
Write 5 test cases for a login page and save them in login-tests.md.

Our team has one more rule: every test case needs a priority of High, Medium or Low.
```

Approve the changes when Claude asks.

### Step 6: Check that it took notes

Open `memory.md` by clicking its name in the chat, or open it from the folder on your computer. You should see a new line about priorities. The wording will vary, but it should look something like this:

```text
- Every test case needs a priority: High, Medium or Low. (23 Dec 2026)
```

Nothing there? Send this:

```text
You didn't update the notes. Follow the instructions in CLAUDE.md and do it now.
```

### Step 7: See if it remembers

Start another new session in the same folder. This time, don’t mention priorities:

```text
Write 5 test cases for a sign-up page and save them in signup-tests.md.
```

Open `signup-tests.md`. If every test case has a priority, it worked. Claude used a rule you taught it in a different chat.

If the priorities are missing, check that the rule is in `memory.md` and that you opened the right folder. Then try again in a new session.

### Step 8: Clean up the notes once a week

This is a simple version of the “dreaming” idea. Once you have used the folder for a week or so, start a new session and send this:

```text
Review your notes. Do not do any other work.

1. Copy memory.md to memory-backup.md.
2. Read memory.md and session-notes.md.
3. Look for mistakes that happened more than once, repeated notes, notes that disagree, and notes that look out of date.
4. Show me a list of changes you suggest for memory.md, with the reason for each one.
5. Do not change memory.md until I tell you which changes to make.
```

Read the list and reply in normal words, for example: “Make changes 1 and 3. Leave 2 as it is.”

Say no to anything you know is wrong. If the new notes cause trouble, ask Claude to put back `memory-backup.md`.

### Step 9: Use it for real work

Once the practice folder works, repeat Step 4 in a real project folder. If that folder already has a `CLAUDE.md`, ask Claude to add these instructions to it so your existing ones aren’t lost. Replace the sample rule in `memory.md` with two or three rules your team actually follows.

### Three things to be careful about

- **Private information.** Don’t put passwords or customer details in these files. Read them now and then to make sure none slipped in.
- **Wrong notes.** Claude will trust what’s in `memory.md`, even if it’s wrong. Fix mistakes as soon as you spot them. You can edit the file yourself.
- **Long files.** Delete what you no longer need. Anthropic suggests keeping `CLAUDE.md` [under 200 lines](https://code.claude.com/docs/en/memory).

## Credits

Based on [Learning while you sleep: Beyond memory to dreaming](https://www.youtube.com/watch?v=tTcxVv8HHNw), a talk by Lamis Mukta at AI Native DevCon, June 2026. We found it through [a post by @0xsylla on X](https://x.com/0xsylla/status/2135482018934780035).

© 2026 QA Tech Labs. We wrote this guide and made the demo video, so please don’t republish them without asking us. The original talk belongs to its speaker and publisher. We aren’t connected with Anthropic.
