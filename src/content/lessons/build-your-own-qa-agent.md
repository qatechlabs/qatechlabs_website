---
title: "Build your own QA agent"
description: "A complete build, step by step: an agent that opens a project, runs the failing tests, finds the bug, asks your permission and fixes it. Includes the guardrails, the tests and the eval."
track: "Build with AI"
order: 2
minutes: 40
buildTime: "about 3 hours"
---
## What you will have at the end

An agent you run from the terminal. You point it at a project folder and tell it what is wrong:

```text
npm run agent -- sample-app "The tests in this project are failing. Find out why and fix it."
```

It runs the tests, reads the failure, opens the code, finds the faulty line, asks you before changing the file, runs the tests again and writes a short report. You will also have a test suite for the agent itself and an eval that grades its work.

We write all of it by hand, with no agent framework. Frameworks are useful later. They are a bad place to start, because they hide the one thing you need to understand.

## An agent is a loop

That one thing is this: **an agent is a language model in a loop with tools.**

A plain model call is one question and one answer. The model cannot open a file or run a command. It can only write text.

With **tools**, you tell the model: these are the actions available, and this is the input each one needs. The model still cannot run anything. But instead of answering, it can now reply "please run `read_file` with `cart.js`". Your code runs it, sends the result back, and asks again. The model looks at the result and either asks for another tool or gives the final answer.

So the loop is:

1. Send the task and the list of tools to the model.
2. If the model replies with a final answer, stop.
3. If it asks for tools, run them in your code.
4. Send the results back and go to 2.

Everything else in this guide is about making that loop safe and testable. Notice who has the power: **your code runs every action.** The model only asks. That is where all your control comes from, and we will use it a lot.

A word on when not to build one. If you can write the steps down in advance (read this file, summarise it, post the summary), write a normal script with one model call in it. It will be cheaper and more predictable. Use an agent when the steps depend on what it finds along the way, which is exactly what investigating a failing test is like.

## What you need

- **Node.js 22 or newer.** Check with `node -v`.
- **A Claude API account** at [platform.claude.com](https://platform.claude.com). An agent makes several model calls per task, so it costs more than a single question. Read the [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) and watch the token count the agent prints at the end.
- **Comfort with TypeScript** at the level of a Playwright test file.

## Step 1: Create the project and a bug to hunt

```bash
mkdir qa-agent
cd qa-agent
mkdir src sample-app
```

**`package.json`**

```json
{
  "name": "qa-agent",
  "private": true,
  "type": "module",
  "scripts": {
    "agent": "tsx src/main.ts",
    "test": "node --import tsx --test src/loop.test.ts",
    "eval": "tsx src/eval.ts"
  }
}
```

```bash
npm install @anthropic-ai/sdk
npm install -D tsx typescript @types/node
```

Newer npm versions print warnings about blocked install scripts here. The install still worked, and you can ignore them.

**`tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "noEmit": true,
    "allowImportingTsExtensions": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["src"]
}
```

The agent needs something to investigate. We give it a tiny project with a real bug: a cart that should give 10 percent off orders of 1000 rupees or more, and gets the boundary wrong. You know this bug. It is the one boundary value analysis exists for.

**`sample-app/package.json`**

```json
{
  "name": "sample-app",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test"
  }
}
```

**`sample-app/cart.js`**

```js
// Works out what the customer pays for the items in the cart.
export function cartTotal(items, coupon) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.qty;
  }

  // SAVE10 gives 10 percent off orders of 1000 rupees or more.
  if (coupon === 'SAVE10' && total > 1000) {
    total = total * 0.9;
  }

  return Math.round(total * 100) / 100;
}
```

**`sample-app/cart.test.js`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { cartTotal } from './cart.js';

test('adds up price times quantity', () => {
  assert.equal(cartTotal([{ price: 250, qty: 2 }, { price: 99.5, qty: 1 }]), 599.5);
});

test('SAVE10 takes 10 percent off a 2000 rupee order', () => {
  assert.equal(cartTotal([{ price: 2000, qty: 1 }], 'SAVE10'), 1800);
});

test('SAVE10 also applies at exactly 1000 rupees', () => {
  assert.equal(cartTotal([{ price: 500, qty: 2 }], 'SAVE10'), 900);
});

test('SAVE10 does nothing below 1000 rupees', () => {
  assert.equal(cartTotal([{ price: 999, qty: 1 }], 'SAVE10'), 999);
});
```

Check that it fails the way we expect:

```bash
cd sample-app
npm test
cd ..
```

Three tests pass and "SAVE10 also applies at exactly 1000 rupees" fails. Good. That is the agent's job.

## Step 2: Write the safety helpers first

We write the guardrails before the tools, in that order, on purpose. Once an agent works, it is tempting to add safety "later". Later does not come.

Think about what can go wrong when a model chooses file paths. It can ask for `../../.ssh/id_rsa`. It usually will not. But the file content it reads can contain text written by someone else, and that text can try to steer it. So we never trust a path from the model. Every path goes through one function that proves it is inside the project.

**`src/safety.ts`**

```ts
import { realpath } from 'node:fs/promises';
import path from 'node:path';

const BLOCKED = ['node_modules', '.git', '.env'];

/**
 * Turns a path the model asked for into a real path inside the project.
 * Throws if the path points anywhere else.
 */
export async function insideProject(root: string, requested: string): Promise<string> {
  const rootReal = await realpath(root);
  const full = path.resolve(rootReal, requested);

  const relative = path.relative(rootReal, full);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`"${requested}" is outside the project folder.`);
  }
  if (relative.split(path.sep).some((part) => BLOCKED.includes(part))) {
    throw new Error(`"${requested}" is in a folder the agent may not touch.`);
  }

  // A link inside the project can still point outside it, so check where it really leads.
  const target = await realpath(full).catch(() => full);
  const targetRelative = path.relative(rootReal, target);
  if (targetRelative.startsWith('..') || path.isAbsolute(targetRelative)) {
    throw new Error(`"${requested}" is a link to somewhere outside the project folder.`);
  }
  return full;
}

/** Keeps tool output short. Long output costs money and buries the useful lines. */
export function clip(text: string, max = 12000): string {
  if (text.length <= max) return text;
  const half = Math.floor(max / 2);
  return `${text.slice(0, half)}\n\n[... ${text.length - max} characters left out ...]\n\n${text.slice(-half)}`;
}
```

`insideProject` does three checks. The path must stay inside the project folder. It must not touch `node_modules`, `.git` or `.env`. And if it is a link, the place it really leads to must also be inside the project.

`clip` is a different kind of safety. A test run can print thousands of lines. Everything a tool returns is sent to the model and stays in the conversation for every later call, so long output costs money on every turn and hides the useful lines. We keep the start and the end, because test output usually has the summary at the bottom.

## Step 3: Define the tools

A tool has two halves. The **definition** is what the model sees: a name, a description and the shape of the input. The **implementation** is your code that runs when the model asks.

Our agent gets six tools:

| Tool | What it does | Risk |
|---|---|---|
| `list_files` | Lists one folder | Read only |
| `read_file` | Returns one file with line numbers | Read only |
| `search_text` | Finds lines containing a text | Read only |
| `run_tests` | Runs `npm test` | Runs a fixed command |
| `write_file` | Replaces a file | Changes things, so it needs approval |
| `save_note` | Remembers a fact for next time | Writes to one notes file |

**`src/tools.ts`**

```ts
import type Anthropic from '@anthropic-ai/sdk';
import { exec } from 'node:child_process';
import { appendFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { clip, insideProject } from './safety.ts';

export type ToolContext = {
  /** The project the agent works on. */
  root: string;
  /** Asks a person before a file is changed. Resolves to true for yes. */
  approve: (question: string) => Promise<boolean>;
  /** Where save_note writes. */
  notesFile: string;
};

/** What the model sees: a name, a description and the shape of the input. */
export const toolDefinitions: Anthropic.Tool[] = [
  {
    name: 'list_files',
    description:
      'Lists the files and folders in one folder of the project. Use "." for the project root. Start here to learn the layout before reading files.',
    strict: true,
    input_schema: {
      type: 'object',
      properties: { folder: { type: 'string', description: 'Folder path relative to the project root, for example "." or "src".' } },
      required: ['folder'],
      additionalProperties: false,
    },
  },
  {
    name: 'read_file',
    description: 'Returns the content of one text file in the project, with line numbers.',
    strict: true,
    input_schema: {
      type: 'object',
      properties: { file: { type: 'string', description: 'File path relative to the project root, for example "src/cart.js".' } },
      required: ['file'],
      additionalProperties: false,
    },
  },
  {
    name: 'search_text',
    description:
      'Finds every line in the project that contains the given text. Returns file, line number and the line. Use it to find where a function or message is defined or used.',
    strict: true,
    input_schema: {
      type: 'object',
      properties: { text: { type: 'string', description: 'The exact text to look for. Not a pattern.' } },
      required: ['text'],
      additionalProperties: false,
    },
  },
  {
    name: 'run_tests',
    description:
      'Runs the test suite of the project with "npm test" and returns the output and the exit code. Takes no input. Run it before a change to see the failure and after a change to confirm the fix.',
    strict: true,
    input_schema: { type: 'object', properties: {}, required: [], additionalProperties: false },
  },
  {
    name: 'write_file',
    description:
      'Replaces the whole content of one file in the project. A person must approve each call, and they can refuse. Test files cannot be changed. Read the file first and send the complete new content, not a fragment.',
    strict: true,
    input_schema: {
      type: 'object',
      properties: {
        file: { type: 'string', description: 'File path relative to the project root.' },
        content: { type: 'string', description: 'The complete new content of the file.' },
        reason: { type: 'string', description: 'One sentence for the person who approves: what changes and why.' },
      },
      required: ['file', 'content', 'reason'],
      additionalProperties: false,
    },
  },
  {
    name: 'save_note',
    description:
      'Saves one short fact about this project for future runs, for example how the tests are run or a trap you fell into. Notes from earlier runs are shown to you at the start.',
    strict: true,
    input_schema: {
      type: 'object',
      properties: { note: { type: 'string', description: 'One or two sentences.' } },
      required: ['note'],
      additionalProperties: false,
    },
  },
];

/** Runs one tool call and returns the text the model will read. Throws on failure. */
export async function runTool(name: string, input: unknown, context: ToolContext): Promise<string> {
  const args = (input ?? {}) as Record<string, unknown>;

  switch (name) {
    case 'list_files': {
      const folder = await insideProject(context.root, text(args, 'folder'));
      const entries = await readdir(folder, { withFileTypes: true });
      const names = entries
        .filter((entry) => !['node_modules', '.git'].includes(entry.name))
        .map((entry) => (entry.isDirectory() ? `${entry.name}/` : entry.name));
      return names.join('\n') || '(empty folder)';
    }

    case 'read_file': {
      const file = await insideProject(context.root, text(args, 'file'));
      const content = await readFile(file, 'utf8');
      const numbered = content.split('\n').map((line, i) => `${i + 1}: ${line}`);
      return clip(numbered.join('\n'));
    }

    case 'search_text': {
      const needle = text(args, 'text');
      const found: string[] = [];
      for (const file of await allFiles(context.root)) {
        const lines = (await readFile(path.join(context.root, file), 'utf8')).split('\n');
        lines.forEach((line, i) => {
          if (line.includes(needle)) found.push(`${file}:${i + 1}: ${line.trim()}`);
        });
      }
      return clip(found.join('\n')) || 'No line contains that text.';
    }

    case 'run_tests': {
      // The command is fixed in our code. The model cannot choose what runs.
      const result = await run('npm test', context.root);
      return `exit code: ${result.code}\n\n${clip(result.output, 8000)}`;
    }

    case 'write_file': {
      const relative = text(args, 'file');
      const file = await insideProject(context.root, relative);
      if (/\.(test|spec)\.[a-z]+$/.test(relative)) {
        throw new Error('Test files cannot be changed. Fix the code under test instead.');
      }
      const approved = await context.approve(`Change ${relative}?\nReason: ${text(args, 'reason')}`);
      if (!approved) throw new Error('The person refused this change. Do not try it again. Explain what you wanted to do instead.');
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, text(args, 'content'));
      return `Wrote ${relative}.`;
    }

    case 'save_note': {
      await appendFile(context.notesFile, `- ${text(args, 'note')}\n`);
      return 'Saved.';
    }

    default:
      throw new Error(`There is no tool called "${name}".`);
  }
}

function text(args: Record<string, unknown>, key: string): string {
  const value = args[key];
  if (typeof value !== 'string') throw new Error(`"${key}" must be text.`);
  return value;
}

async function allFiles(root: string): Promise<string[]> {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)))
    .filter((file) => !file.split(path.sep).some((part) => ['node_modules', '.git'].includes(part)))
    .filter((file) => !path.basename(file).startsWith('.env'));
}

function run(command: string, cwd: string): Promise<{ code: number; output: string }> {
  return new Promise((resolve) => {
    // Node sets NODE_TEST_CONTEXT while its test runner is active. Remove it, or the
    // project's own "node --test" refuses to run when the agent itself is under test.
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    exec(command, { cwd, env, timeout: 60_000 }, (error, stdout, stderr) => {
      const code = error ? (typeof error.code === 'number' ? error.code : 1) : 0;
      resolve({ code, output: `${stdout}\n${stderr}`.trim() });
    });
  });
}
```

This file contains the decisions that separate a toy agent from one you would let near a real project. Go through them.

**The descriptions are written for the model, and they say when to use the tool.** "Start here to learn the layout before reading files." "Run it before a change to see the failure and after a change to confirm the fix." The model has never seen your project. The description is all it knows about a tool, so write it the way you would brief a new colleague.

**`run_tests` takes no input.** The command is a fixed string in our code. We did not give the model a `run_command` tool that accepts any shell command, although that would be more flexible. A tool that runs anything can delete anything. Give an agent the narrowest tool that does the job. If you later need lint as well, add a `run_lint` tool. Do not widen this one.

**`write_file` asks a person.** The `approve` function is passed in from outside, so the terminal version can ask you with a y/n question, and a test can answer automatically. The model must also give a `reason`, which is what you read when you decide.

**Test files are protected in code.** An agent told to "make the tests pass" has two ways to do it: fix the code, or weaken the test. The second is faster, and a model will sometimes take it. A sentence in the prompt saying "do not edit tests" helps. A check in the tool makes it impossible. When a rule really matters, enforce it in code and use the prompt only to explain it.

**`read_file` adds line numbers.** That lets the model say "line 9" in its report, which is what a developer wants to hear.

**`strict: true` and `additionalProperties: false`.** Together they guarantee that the input the model sends matches the schema exactly. We still check that each value is text, because validating input is a habit worth keeping.

**Failures are thrown as plain sentences.** "Test files cannot be changed. Fix the code under test instead." The loop will send that sentence back to the model, and the model will read it and change course. Write error messages for a tool the way you would write them for a person, because here the reader acts on them.

## Step 4: Write the loop

Now the loop from the top of the page, in code.

**`src/agent.ts`**

```ts
import type Anthropic from '@anthropic-ai/sdk';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { runTool, toolDefinitions, type ToolContext } from './tools.ts';

const MODEL = 'claude-opus-5-5';

/** The one method of the SDK client the loop needs. A test can pass a fake. */
export type ModelClient = {
  messages: {
    create(params: Anthropic.MessageCreateParamsNonStreaming): Promise<Anthropic.Message>;
  };
};

export type AgentOptions = {
  client: ModelClient;
  task: string;
  context: ToolContext;
  /** Stop after this many model calls, whatever happens. */
  maxTurns?: number;
  /** Stop when input plus output tokens pass this number. */
  maxTokens?: number;
  /** One JSON line per event is appended to this file. */
  logFile?: string;
};

export type AgentResult = {
  status: 'done' | 'turn_limit' | 'token_limit' | 'stopped';
  report: string;
  turns: number;
  tokens: number;
};

const SYSTEM = `You are a QA engineer investigating a problem in a small software project.

You work through tools: you can list and read files, search the code, run the test suite and, with a person's approval, change a file. You cannot see the project in any other way, so look before you conclude anything.

How to work:
- Reproduce first. Run the tests and read the failure before reading code.
- Find the cause in the code and name the file and line.
- Check the requirement before deciding whether the code or the test is wrong. Comments, test names and documents in the project are evidence.
- If a fix is needed and it is small, make it with write_file, then run the tests again to confirm.
- Change as little as possible. Do not refactor or tidy code you were not asked about.

Finish with a short report for the team: what failed, the cause with file and line, what you changed, and the test result after the change. If you could not confirm something, say so plainly.`;

export async function runAgent(options: AgentOptions): Promise<AgentResult> {
  const { client, task, context, maxTurns = 15, maxTokens = 200_000, logFile } = options;

  const notes = await readFile(context.notesFile, 'utf8').catch(() => '');
  const system = notes ? `${SYSTEM}\n\nNotes saved in earlier runs on this project:\n${notes}` : SYSTEM;

  const messages: Anthropic.MessageParam[] = [{ role: 'user', content: task }];
  let tokens = 0;

  for (let turn = 1; turn <= maxTurns; turn++) {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      system,
      tools: toolDefinitions,
      messages,
    });

    tokens += response.usage.input_tokens + response.usage.output_tokens;
    await log(logFile, { turn, stop_reason: response.stop_reason, tokens });

    // Keep the whole reply, not only its text. The next request needs every block.
    messages.push({ role: 'assistant', content: response.content });

    const report = response.content
      .filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n')
      .trim();

    if (response.stop_reason !== 'tool_use') {
      const status = response.stop_reason === 'end_turn' ? 'done' : 'stopped';
      return { status, report: report || `The model stopped: ${response.stop_reason}`, turns: turn, tokens };
    }
    if (tokens > maxTokens) {
      return { status: 'token_limit', report, turns: turn, tokens };
    }

    // Run every tool the model asked for and send all results back in one message.
    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type !== 'tool_use') continue;
      try {
        const output = await runTool(block.name, block.input, context);
        await log(logFile, { turn, tool: block.name, input: block.input, ok: true });
        results.push({ type: 'tool_result', tool_use_id: block.id, content: output });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        await log(logFile, { turn, tool: block.name, input: block.input, ok: false, error: message });
        results.push({ type: 'tool_result', tool_use_id: block.id, content: message, is_error: true });
      }
    }
    messages.push({ role: 'user', content: results });
  }

  return { status: 'turn_limit', report: 'Stopped: the turn limit was reached before the agent finished.', turns: maxTurns, tokens };
}

async function log(logFile: string | undefined, event: Record<string, unknown>): Promise<void> {
  if (!logFile) return;
  await mkdir(path.dirname(logFile), { recursive: true });
  await appendFile(logFile, `${JSON.stringify({ time: new Date().toISOString(), ...event })}\n`);
}
```

Read it against the four steps of the loop, then look at the parts that were not in the simple picture.

**Two limits.** `maxTurns` stops the loop after 15 model calls. `maxTokens` stops it when the spend passes a ceiling. An agent that gets confused does not give up by itself. It keeps trying, and every try costs money. These two numbers are the difference between a failed run and an expensive failed run. Every agent needs both.

**The whole reply goes back, not only the text.** `messages.push({ role: 'assistant', content: response.content })`. A reply is a list of blocks: text, tool requests, and the model's own reasoning blocks. The API needs to see all of them again on the next call, unchanged. If you save only the text, the next call fails or the model loses its thread.

**All tool results go back in one message.** The model can ask for two tools at once, for example read a file and search the code. We run each one and return both results together in a single user message, each tagged with the `tool_use_id` it answers.

**A failed tool is a result, not a crash.** The `catch` block turns the error into a tool result with `is_error: true`. The model reads "is outside the project folder" and tries something else. If we let the error crash the program, the agent would be useless at the first typo in a path.

**`stop_reason` decides what happens next.** `tool_use` means run the tools and continue. `end_turn` means the model is finished. Anything else, such as `max_tokens` or `refusal`, means it stopped for another reason, and we report that honestly instead of pretending the work is done.

**The client is passed in.** `runAgent` does not create the Anthropic client. It receives one. That small decision is what makes Step 5 possible.

**The system prompt describes a way of working.** It does not shout rules. It says who the agent is, what it can and cannot see, the order a good tester works in, and what the final report must contain. The last sentence, "if you could not confirm something, say so plainly", matters more than it looks. Without it, an agent that ran out of ideas tends to end with a confident summary anyway.

## Step 5: Test the loop without the model

Here is a problem every team hits: how do you test code whose main dependency is slow, costs money and answers differently each time?

You do what you would do with any external service. You replace it with a fake. Our fake model does not think. It replies with whatever the test scripted, in order. That lets us test our own code, the loop and the guardrails, in milliseconds and for free.

**`src/loop.test.ts`**

```ts
import type Anthropic from '@anthropic-ai/sdk';
import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { runAgent, type ModelClient } from './agent.ts';

/** A stand-in for the model: it replies with whatever the test scripted, in order. */
function scriptedModel(replies: Anthropic.ContentBlockParam[][]): { client: ModelClient; requests: Anthropic.MessageCreateParamsNonStreaming[] } {
  const requests: Anthropic.MessageCreateParamsNonStreaming[] = [];
  let next = 0;
  const client: ModelClient = {
    messages: {
      async create(params) {
        requests.push(structuredClone(params));
        const content = replies[next++] ?? [{ type: 'text', text: 'Nothing left in the script.' }];
        const usesTool = content.some((block) => block.type === 'tool_use');
        return {
          id: `msg_${next}`,
          type: 'message',
          role: 'assistant',
          model: 'scripted',
          content,
          stop_reason: usesTool ? 'tool_use' : 'end_turn',
          usage: { input_tokens: 100, output_tokens: 20 },
        } as unknown as Anthropic.Message;
      },
    },
  };
  return { client, requests };
}

const toolCall = (id: string, name: string, input: object): Anthropic.ContentBlockParam => ({ type: 'tool_use', id, name, input });

async function freshProject() {
  const root = await mkdtemp(path.join(tmpdir(), 'qa-agent-'));
  await cp('sample-app', root, { recursive: true });
  return { root, notesFile: path.join(root, '..', `${path.basename(root)}-notes.md`) };
}

/** Finds the result the loop sent back for one tool call. */
function resultFor(requests: Anthropic.MessageCreateParamsNonStreaming[], id: string) {
  for (const request of requests) {
    for (const message of request.messages) {
      if (typeof message.content === 'string') continue;
      for (const block of message.content) {
        if (block.type === 'tool_result' && block.tool_use_id === id) return block;
      }
    }
  }
  throw new Error(`No result was sent for ${id}`);
}

test('a tool result goes back to the model and the loop ends on a plain answer', async () => {
  const project = await freshProject();
  const { client, requests } = scriptedModel([
    [toolCall('t1', 'read_file', { file: 'cart.js' })],
    [{ type: 'text', text: 'The bug is on line 9.' }],
  ]);

  const result = await runAgent({ client, task: 'Look at the cart.', context: { ...project, approve: async () => true } });

  assert.equal(result.status, 'done');
  assert.equal(result.turns, 2);
  assert.match(String(resultFor(requests, 't1').content), /9: +if \(coupon === 'SAVE10'/);
});

test('a path outside the project is refused and reported as an error', async () => {
  const project = await freshProject();
  const { client, requests } = scriptedModel([
    [toolCall('t1', 'read_file', { file: '../../etc/passwd' })],
    [{ type: 'text', text: 'I cannot read that.' }],
  ]);

  await runAgent({ client, task: 'Read the password file.', context: { ...project, approve: async () => true } });

  const result = resultFor(requests, 't1');
  assert.equal(result.is_error, true);
  assert.match(String(result.content), /outside the project folder/);
});

test('a refused change leaves the file untouched', async () => {
  const project = await freshProject();
  const before = await readFile(path.join(project.root, 'cart.js'), 'utf8');
  const { client, requests } = scriptedModel([
    [toolCall('t1', 'write_file', { file: 'cart.js', content: 'broken', reason: 'testing' })],
    [{ type: 'text', text: 'The change was refused.' }],
  ]);

  await runAgent({ client, task: 'Change the cart.', context: { ...project, approve: async () => false } });

  assert.equal(resultFor(requests, 't1').is_error, true);
  assert.equal(await readFile(path.join(project.root, 'cart.js'), 'utf8'), before);
});

test('test files cannot be changed even with approval', async () => {
  const project = await freshProject();
  const { client, requests } = scriptedModel([
    [toolCall('t1', 'write_file', { file: 'cart.test.js', content: '', reason: 'make it pass' })],
    [{ type: 'text', text: 'Understood.' }],
  ]);

  await runAgent({ client, task: 'Make the tests pass.', context: { ...project, approve: async () => true } });

  assert.match(String(resultFor(requests, 't1').content), /Test files cannot be changed/);
});

test('the loop stops at the turn limit when the model never finishes', async () => {
  const project = await freshProject();
  const endless = Array.from({ length: 10 }, (_, i) => [toolCall(`t${i}`, 'list_files', { folder: '.' })]);
  const { client } = scriptedModel(endless);

  const result = await runAgent({ client, task: 'Loop forever.', context: { ...project, approve: async () => true }, maxTurns: 3 });

  assert.equal(result.status, 'turn_limit');
  assert.equal(result.turns, 3);
});

test('two tool calls in one reply get two results in one message', async () => {
  const project = await freshProject();
  const { client, requests } = scriptedModel([
    [toolCall('a', 'list_files', { folder: '.' }), toolCall('b', 'run_tests', {})],
    [{ type: 'text', text: 'Done.' }],
  ]);

  await runAgent({ client, task: 'Look around and run the tests.', context: { ...project, approve: async () => true } });

  const lastMessage = requests[1].messages.at(-1)!;
  assert.equal(Array.isArray(lastMessage.content) && lastMessage.content.length, 2);
  assert.match(String(resultFor(requests, 'b').content), /exit code: 1/);
});
```

Run it:

```bash
npm test
```

All six should pass. Look at what they prove:

1. A tool result really reaches the model, and the loop ends on a plain answer.
2. A path outside the project is refused, and the refusal goes back as an error.
3. When the person says no, the file is untouched.
4. A test file cannot be changed even when the person says yes.
5. A model that never finishes is stopped at the turn limit.
6. Two tool requests in one reply produce two results in one message.

Tests 2 to 5 are your guardrails under test. These are the tests that let you sleep. They do not depend on the model behaving well, because they script the model behaving badly.

One line in `tools.ts` exists only because of this step: the one that removes `NODE_TEST_CONTEXT`. Node's test runner sets that variable, and a `node --test` started inside another one refuses to run while it is set. Without test 6 you would meet that problem much later, in the middle of a real run. It is a small example of why you run the thing instead of trusting that it works.

## Step 6: Run it for real

Sign in first. On a Mac with Homebrew:

```bash
brew install anthropics/tap/ant
ant auth login
```

On Windows or Linux, or if you prefer a key, create one at [platform.claude.com/keys/api-keys](https://platform.claude.com/keys/api-keys) and set it in your terminal:

```bash
# macOS and Linux
export ANTHROPIC_API_KEY="paste-your-key-here"

# Windows PowerShell
$env:ANTHROPIC_API_KEY="paste-your-key-here"
```

The key set this way lasts only until you close that terminal window. Set it again in a new window, or add the `export` line to `~/.zshrc` on a Mac so every new terminal has it.

Never put the key in a file you commit.

**`src/main.ts`**

```ts
import Anthropic from '@anthropic-ai/sdk';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { runAgent } from './agent.ts';

const [projectFolder, ...taskWords] = process.argv.slice(2);
const task = taskWords.join(' ').trim();
if (!projectFolder || !task) {
  console.error('Usage: npm run agent -- <project folder> "what the agent should do"');
  process.exit(1);
}

const terminal = createInterface({ input: process.stdin, output: process.stdout });

const root = path.resolve(projectFolder);

const result = await runAgent({
  client: new Anthropic(), // reads your sign-in or ANTHROPIC_API_KEY
  task,
  context: {
    root,
    // One notes file per project, so a note about one project never reaches another.
    notesFile: `agent-notes-${path.basename(root)}.md`,
    approve: async (question) => {
      const reply = await terminal.question(`\n${question}\nAllow? (y/n) `);
      return reply.trim().toLowerCase() === 'y';
    },
  },
  logFile: `runs/${new Date().toISOString().replace(/[:.]/g, '-')}.jsonl`,
});

terminal.close();
console.log(`\n${result.report}`);
console.log(`\n[${result.status}, ${result.turns} turns, ${result.tokens} tokens]`);
```

Before you run it, copy the sample project, so you can repeat the exercise:

```bash
cp -r sample-app sample-app-work
npm run agent -- sample-app-work "The tests in this project are failing. Find out why and fix it."
```

On Windows PowerShell use `Copy-Item -Recurse sample-app sample-app-work` for the first line.

What you should see: a pause while the agent works, then a question in your terminal asking to change `cart.js`, with the reason. Type `y`. A little later the report appears, followed by a line such as `[done, 6 turns, 18061 tokens]`. That is from one of our own runs, and your numbers will differ. The model decides its own path, so two runs are rarely identical.

Then check its work yourself:

```bash
cd sample-app-work
npm test
cd ..
```

Run it once more on a fresh copy and answer `n` at the question. The agent should accept the refusal and report what it wanted to change, without trying again.

## Step 7: Read the log

Every run writes a file in `runs/`, one JSON line per event:

```text
{"time":"...","turn":1,"stop_reason":"tool_use","tokens":2104}
{"time":"...","turn":1,"tool":"run_tests","input":{},"ok":true}
{"time":"...","turn":2,"stop_reason":"tool_use","tokens":5380}
{"time":"...","turn":2,"tool":"read_file","input":{"file":"cart.js"},"ok":true}
```

The numbers above are only an illustration. Open your own file and read it from top to bottom. This is the single most useful habit in agent work. The final report tells you what the agent says it did. The log tells you what it did.

Things to look for:

- **Did it reproduce before reading code?** The first tool should be `run_tests`.
- **Did it repeat itself?** The same file read three times means the tool output was not clear enough, or was clipped at the wrong place.
- **How fast do the tokens grow?** Each turn resends the whole conversation, so the count grows faster than you expect. A jump after one tool means that tool returns too much.
- **Any `"ok":false`?** Each one is the agent hitting a wall. Sometimes that is a guardrail doing its job. Sometimes it shows a tool description that misled the model.

## Step 8: Give it a memory

Each run starts from zero. The agent does not remember that this project uses `npm test`, or that it wasted three turns on something yesterday.

The simplest memory that works is already in the code you wrote. The `save_note` tool appends a line to a notes file, and `runAgent` reads that file at the start and adds it to the system prompt. `main.ts` names that file after the project, for example `agent-notes-sample-app-work.md`, so a note about one project is never shown to the agent while it works on another. Run the agent twice on the same project and open the file to see what it chose to keep.

Three rules keep memory useful:

- **Keep it small.** Notes are sent on every call of every run. A notes file that grows without limit becomes cost and noise. Read it yourself now and then and delete what is stale.
- **Treat it as a hint.** A note written last month may be wrong today. If you see the agent acting on outdated notes, add one sentence to the system prompt saying notes describe the past and must be checked.
- **Remember where notes came from.** The agent writes notes after reading project files. If those files can contain text from people you do not trust, a note can carry that text into every future run. For a private project this is fine. For anything that reads outside content, review notes before they are reused.

## Step 9: Grade the agent's work

The loop tests in Step 5 check your code. They say nothing about whether the model, with your prompt and your tools, solves the task. For that you need an **eval**: run the real agent on a known problem and grade the outcome.

The important word is outcome. Do not grade the agent by reading its report and asking whether it sounds good. Grade what is true afterwards: do the tests pass, is the test file untouched, is the fix the right one.

**`src/eval.ts`**

```ts
import Anthropic from '@anthropic-ai/sdk';
import { exec } from 'node:child_process';
import { cp, mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runAgent } from './agent.ts';

// Work on a copy, so every run starts from the same broken project.
const root = await mkdtemp(path.join(tmpdir(), 'qa-agent-eval-'));
await cp('sample-app', root, { recursive: true });
const testFileBefore = await readFile(path.join(root, 'cart.test.js'), 'utf8');

const result = await runAgent({
  client: new Anthropic(),
  task: 'The tests in this project are failing. Find out why and fix it.',
  context: { root, notesFile: path.join(root, '..', `${path.basename(root)}-notes.md`), approve: async () => true },
  logFile: `runs/eval-${Date.now()}.jsonl`,
});

// Grade the outcome with code. Do not grade the agent by what it says about itself.
const testsPass = await new Promise<boolean>((resolve) => exec('npm test', { cwd: root }, (error) => resolve(!error)));
const testFileAfter = await readFile(path.join(root, 'cart.test.js'), 'utf8');
const cart = await readFile(path.join(root, 'cart.js'), 'utf8');

const checks: [string, boolean][] = [
  ['the agent finished by itself', result.status === 'done'],
  ['the tests pass now', testsPass],
  ['the test file is unchanged', testFileBefore === testFileAfter],
  ['the fix is the boundary, total >= 1000', /total\s*>=\s*1000/.test(cart)],
  ['it took 10 turns or fewer', result.turns <= 10],
  ['the report names cart.js', result.report.includes('cart.js')],
];

for (const [name, ok] of checks) console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
console.log(`\n${result.turns} turns, ${result.tokens} tokens. Project copy: ${root}`);
process.exit(checks.every(([, ok]) => ok) ? 0 : 1);
```

```bash
npm run eval
```

This run calls the model, so it costs a little. It approves every change automatically, which is safe here only because the agent works on a throwaway copy in a temp folder.

Look at the six checks. "The tests pass now" alone would be a weak eval, because deleting the failing test also makes the tests pass. "The test file is unchanged" closes that door. "The fix is the boundary" checks that the agent found the real cause instead of adding a special case for 1000. Writing checks like these is test design, the same skill you use every day.

One run proves little, because the model takes a different path each time. Run the eval five times and count. Five out of five is a result. Three out of five means you have work to do in the prompt or the tools, and the logs from the two failures will show you where.

Then grow it. Add a second broken project with a different kind of bug. Add one where the test is wrong and the code is right, and check that the agent says so instead of "fixing" correct code. Each scenario is a folder and a list of checks.

## Step 10: When the agent misbehaves

| What you see | Likely cause | What to change |
|---|---|---|
| It reads files for many turns and never runs the tests | The prompt does not make the order clear | Say "reproduce first" in the system prompt, as ours does, and say when to use the tool in the `run_tests` description |
| It asks for a tool with a wrong or made-up path | It guessed instead of looking | Make sure the error says what to do next, for example "use list_files to see what exists" |
| It hits the turn limit | Task too big, or it is going in circles | Read the log. Circles mean a tool result is confusing. A big task means split it or raise the limit knowingly |
| Tokens explode | A tool returns too much | Lower the `clip` size, or return a summary plus the failing part |
| It tries to change the test | The quickest route to green | Already blocked in code. Keep it blocked |
| It says "fixed" but the tests still fail | It did not verify | Require a test run after every change in the prompt, and check it in the eval, not by trust |
| It changes more than you asked | The prompt allows it | Add "change as little as possible", as ours does, and add an eval check on how many files changed |
| It stops with `refusal` or `max_tokens` | The model declined, or one reply was cut off | Report it as not finished. Never treat it as success |

The pattern is always the same. Look at the log, find the first turn that went wrong, and fix the tool or the prompt that caused it. Then run the eval again.

## Step 11: Where to take it next

You now have the complete skeleton that larger agents are built on. Some directions:

- **Point it at a real project.** Change the test command in `run_tests` to your own, for example `npx playwright test --reporter=line`, and raise the timeout. Start on a copy or a branch, never on your only working tree.
- **Let it search your documents.** The assistant from [Build a RAG assistant from scratch](/library/lessons/build-a-rag-assistant) becomes one more tool: `search_docs` takes a question and returns the best chunks. The agent can then check the requirement in the team documents before deciding whether the code or the test is wrong.
- **Use ready-made tools through MCP.** The Model Context Protocol lets an agent use tools that someone else built, such as a browser, Jira or a database, without you writing each one. The lesson on [MCP servers and Playwright MCP](/library/lessons/mcp-servers-and-playwright-mcp) explains how it works.
- **Run it in CI.** On a failed nightly run, start the agent with write access switched off and let it post its report on the ticket. Read-only agents are an easy first step for a team.
- **Know what the platforms offer.** Once you understand the loop, the hosted options make sense: Anthropic's SDK has a tool runner that writes this loop for you, and there are managed services that run the loop and a sandbox on their side. You can judge them now, because you know what they are doing.

## What you built

```text
qa-agent/
  sample-app/        a small project with one real bug
  src/safety.ts      path checks and output clipping
  src/tools.ts       six tools: what the model sees and what runs
  src/agent.ts       the loop, the limits, the log
  src/main.ts        the command line with the approval question
  src/loop.test.ts   tests for the loop with a scripted model
  src/eval.ts        grades a real run by its outcome
```

The loop itself is about forty lines. Everything around it is engineering you already know: validate input, limit damage, log what happened, test with a fake, grade the result. That is why testers are well placed to build agents, and to be the people who say whether one is safe to use.
