/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'How LLMs work for testers': [
    ['Why can an LLM give a confident wrong answer?', 'It predicts likely next tokens from patterns, not from verified facts. When it lacks the right context it still produces fluent text, which is a hallucination.'],
    ['What is a context window and why does it matter?', 'The amount of text the model can consider at once. If your spec or code does not fit, the model works from partial information, so you summarise or split inputs.'],
    ['What does temperature control?', 'How random the output is. Low temperature gives more consistent answers, which suits test generation; higher gives more variety, useful for brainstorming edge cases.'],
  ],
  'Prompting for test design': [
    ['What makes a good prompt for test cases?', 'A role, the user story and acceptance criteria, the output format (a table with steps and expected results), constraints, and an explicit ask for negative and boundary cases.'],
    ['How do you review AI-generated test cases?', 'Check them against the requirements, remove duplicates and vague steps, add missing risks, and make sure each has a clear expected result. Treat it as a first draft.'],
    ['What is few-shot prompting?', 'Including a few examples of the output you want in the prompt, so the model copies your format and level of detail.'],
  ],
  'Prompting for test data and SQL': [
    ['What are the privacy risks of AI test data?', 'Pasting real customer data into an external model can leak personal data. Use synthetic data, mask anything real, and follow company AI policy.'],
    ['How do you check AI-generated SQL before running it?', 'Read it, run it on a test database first, check the WHERE clause on UPDATE and DELETE, and compare results with a known query.'],
    ['How do you get realistic but valid data from an LLM?', 'Give the schema, the rules (formats, ranges, relationships) and ask for a fixed format like CSV, then validate it with a script.'],
  ],
  'AI coding agents': [
    ['How is an AI coding agent different from a chatbot?', 'An agent can take actions: read and edit files, run commands and tests, and loop on the results until a task is done. A chatbot only replies with text.'],
    ['What is an instructions file for an agent?', 'A project file (like CLAUDE.md or AGENTS.md) that tells the agent the project conventions, commands and rules, so its output fits the codebase.'],
    ['What tasks would you give an agent as a tester?', 'Scaffolding page objects, writing test data builders, fixing lint errors, explaining unfamiliar code, and drafting tests that you then review.'],
  ],
  'Build an app with an agent (1)': [
    ['How do you review code an AI wrote?', 'Like any pull request: run it, read it, check edge cases, security, error handling and naming. Never merge code you cannot explain.'],
    ['Why should a tester understand the app\'s code?', 'It shows the API, data model and validations, which tells you where bugs are likely and which tests matter most.'],
    ['How do you scope a task so an agent does it well?', 'Small, clear goals with acceptance criteria, the files involved, and how to verify the result (a command or test that must pass).'],
  ],
  'Build an app with an agent (2)': [
    ['What would you test first in a new app and why?', 'The highest-risk flows: authentication, payments or bookings, and data integrity, because failures there hurt users and the business most.'],
    ['What are common bugs in AI-generated apps?', 'Missing validation, weak auth checks, unhandled errors, hard-coded secrets, and inconsistent behaviour between UI and API.'],
    ['How do you write a risk-based test plan?', 'List features, rate each by likelihood and impact of failure, and spend testing effort in that order.'],
  ],
  'MCP explained': [
    ['What is MCP and why does it matter for QA?', 'The Model Context Protocol is an open standard for connecting AI models to tools and data. It lets agents use browsers, databases, Jira and more in a consistent way.'],
    ['What are MCP servers and clients?', 'A server exposes tools (like click or query); a client (the AI app) discovers and calls them on the model\'s behalf.'],
    ['What security risks come with MCP?', 'An agent can take real actions, so limit which servers and permissions it has, keep secrets out of prompts and review actions on shared systems.'],
  ],
  'Playwright MCP (1)': [
    ['Where does Playwright MCP help and where does it hurt?', 'It helps explore pages, find locators and draft tests fast. It hurts when its drafts are trusted blindly: weak assertions and brittle steps creep in.'],
    ['How does Playwright MCP see the page?', 'Mainly through the accessibility snapshot (roles, names, structure), optionally screenshots, which is why it favours role-based locators.'],
    ['Why are accessible apps easier to automate with AI?', 'Good roles and labels give the agent clear, stable names for elements, the same ones getByRole uses.'],
  ],
  'Playwright MCP (2)': [
    ['How do you stop AI tests passing for the wrong reason?', 'Check every test fails when the feature is broken: break the app or change the expected value and confirm the test goes red.'],
    ['What do you fix first in an AI-drafted test?', 'Locators (use role/label/test id), missing or weak assertions, hard waits, and hard-coded data.'],
    ['Should AI-generated tests be committed directly?', 'No. They go through the same review and CI as human-written tests.'],
  ],
  'AI inside your framework': [
    ['How do you keep AI code consistent with your framework?', 'Give the agent instruction files and examples of your page objects and fixtures, and review against a checklist.'],
    ['What would be on your AI code review checklist?', 'Follows our patterns, no hard waits, stable locators, meaningful assertions, no secrets, tests independent, and it runs green in CI.'],
    ['What is the risk of AI writing a lot of tests quickly?', 'A large, low-value suite that is slow and hard to maintain. Coverage should follow risk, not volume.'],
  ],
  'Build your own agent (1)': [
    ['What parts make up an AI agent?', 'A model, instructions, tools it can call, memory or context, and a loop that feeds tool results back until the task is done.'],
    ['How would a ticket-to-test agent work?', 'Read the ticket and acceptance criteria, explore the page with Playwright MCP, draft a test in the framework, run it, and propose it for review.'],
    ['How do you know your agent is useful?', 'Measure accepted tests without major edits, real bugs found, and time saved versus writing by hand.'],
  ],
  'Build your own agent (2)': [
    ['What guardrails would you add to a QA agent?', 'Limit file and network access, never send secrets, require tests to pass before proposing, log every action, and keep a human approval step.'],
    ['Why keep a human in the loop?', 'Agents make confident mistakes. A reviewer catches wrong assumptions before they reach the main branch.'],
    ['How do you control agent cost?', 'Use smaller models for simple steps, limit iterations and context size, and cache repeated work.'],
  ],
  'Agent skills for QA': [
    ['What is an agent skill?', 'A reusable package of instructions (and sometimes scripts) that teaches an agent how to do one task your way, every time.'],
    ['When would you write a skill?', 'When the same task repeats with team conventions: page objects, bug reports, API test scaffolds, release checklists.'],
    ['Skill vs a long prompt?', 'A skill is saved, versioned and loaded only when relevant, so it is consistent and shareable; a prompt is retyped and drifts.'],
  ],
  'Testing AI features': [
    ['How do you test a chatbot whose answers change?', 'Use evals: a set of inputs with expected qualities scored by rules or a rubric (correct facts, tone, refusal when needed), not exact text matches.'],
    ['What is a golden dataset?', 'A curated set of inputs and reviewed ideal answers used to score each new model or prompt version.'],
    ['What is LLM-as-judge and its limits?', 'Using a model to score outputs against a rubric. It scales well but can be biased, so spot-check it with human reviews.'],
  ],
  'AI safety testing': [
    ['How would you test an LLM app for prompt injection?', 'Feed instructions hidden in user input, documents or web pages that try to override the system prompt or leak data, and check the app ignores them.'],
    ['What other risks do you test in AI features?', 'Personal data leaks, harmful or biased output, wrong refusals, inconsistency across runs, and cost or latency limits.'],
    ['How do you report an AI bug?', 'Exact input, model and prompt version, the output, why it is wrong, how often it happens across runs, and the impact.'],
  ],
  'Capstone and mock interview': [
    ['Walk me through how you use AI in testing today.', 'Concrete examples: test design drafts, Playwright MCP for exploration, an agent for scaffolding tests, all with review and CI; plus how you test AI features.'],
    ['What will AI not replace in testing?', 'Judgement about risk, understanding users and the business, and accountability for what ships.'],
    ['How would you introduce AI tools to a QA team?', 'Start with one small use case, measure time saved and quality, write guidelines and skills, then expand.'],
  ],
};
