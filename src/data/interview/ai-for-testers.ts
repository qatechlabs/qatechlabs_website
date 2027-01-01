/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'How LLMs work for testers': [
    ['Why can an LLM give a confident wrong answer?', 'It predicts likely next tokens from patterns, not from verified facts. When it lacks the right context it still produces fluent text, which is a hallucination.'],
    ['What is a context window and why does it matter?', 'The amount of text the model can consider at once. If your spec or code does not fit, the model works from partial information, so you summarise or split inputs.'],
    ['What does temperature control?', 'How random the output is. Low temperature gives more consistent answers, which suits test generation; higher gives more variety, useful for brainstorming edge cases.'],
  ],
  'Prompting for test cases, test data and SQL': [
    ['What makes a good prompt for test cases?', 'A role, the user story and acceptance criteria, the output format (a table with steps and expected results), constraints, and an explicit ask for negative and boundary cases.'],
    ['How do you review AI-generated test cases?', 'Check them against the requirements, remove duplicates and vague steps, add missing risks, and make sure each has a clear expected result. Treat it as a first draft.'],
    ['What are the privacy risks of AI test data?', 'Pasting real customer data into an external model can leak personal data. Use synthetic data, mask anything real, and follow company AI policy.'],
    ['How do you check AI-generated SQL before running it?', 'Read it, run it on a test database first, check the WHERE clause on UPDATE and DELETE, and compare results with a known query.'],
  ],
  'AI coding agents': [
    ['How is an AI coding agent different from a chatbot?', 'An agent can take actions: read and edit files, run commands and tests, and loop on the results until a task is done. A chatbot only replies with text.'],
    ['What is an instructions file for an agent?', 'A project file (like CLAUDE.md or AGENTS.md) that tells the agent the project conventions, commands and rules, so its output fits the codebase.'],
    ['What tasks would you give an agent as a tester?', 'Scaffolding page objects, writing test data builders, fixing lint errors, explaining unfamiliar code, and drafting tests that you then review.'],
  ],
  'Build and review an app with an agent': [
    ['How do you review code an AI wrote?', 'Like any pull request: run it, read it, check edge cases, security, error handling and naming. Never merge code you cannot explain.'],
    ['How do you scope a task so an agent does it well?', 'Small, clear goals with acceptance criteria, the files involved, and how to verify the result (a command or test that must pass).'],
    ['What are common bugs in AI-generated apps?', 'Missing validation, weak auth checks, unhandled errors, hard-coded secrets, and inconsistent behaviour between UI and API.'],
    ['What would you test first in a new app and why?', 'The highest-risk flows: authentication, payments or bookings, and data integrity, because failures there hurt users and the business most.'],
  ],
  'MCP explained': [
    ['What is MCP and why does it matter for QA?', 'The Model Context Protocol is an open standard for connecting AI models to tools and data. It lets agents use browsers, databases, Jira and more in a consistent way.'],
    ['What are MCP servers and clients?', 'A server exposes tools (like click or query); a client (the AI app) discovers and calls them on the model\'s behalf.'],
    ['What security risks come with MCP?', 'An agent can take real actions, so limit which servers and permissions it has, keep secrets out of prompts and review actions on shared systems.'],
  ],
  'Playwright MCP and Playwright CLI': [
    ['How does Playwright MCP see the page?', 'Mainly through the accessibility snapshot (roles, names, structure), optionally screenshots, which is why it favours role-based locators.'],
    ['Playwright MCP or Playwright CLI: which would you use?', 'The CLI suits coding agents that also work on your repo, because short commands use fewer tokens than large tool schemas and page trees. MCP suits long exploring sessions where the agent needs to keep browser state and reason about the page.'],
    ['Why are accessible apps easier to automate with AI?', 'Good roles and labels give the agent clear, stable names for elements, the same ones getByRole uses.'],
  ],
  'Playwright Test Agents: planner, generator, healer': [
    ['What are Playwright Test Agents?', 'Three agents that ship with Playwright. The planner explores the app and writes a Markdown test plan, the generator turns the plan into test files, and the healer runs failing tests and suggests repairs.'],
    ['What is a seed test?', 'A small test that sets up the environment, such as fixtures and login. The planner runs it to reach a ready page, and the generator copies its style.'],
    ['The healer made a failing test pass. Do you merge it?', 'Not before reading the change. Check whether the app changed on purpose or a real bug is now hidden. The healer can also skip a test when it believes the feature is broken, so review every skip.'],
  ],
  'AI drafts to reliable tests in your framework': [
    ['How do you stop AI tests passing for the wrong reason?', 'Check every test fails when the feature is broken: break the app or change the expected value and confirm the test goes red.'],
    ['What do you fix first in an AI-drafted test?', 'Locators (use role/label/test id), missing or weak assertions, hard waits, and hard-coded data.'],
    ['How do you keep AI code consistent with your framework?', 'Give the agent instruction files and examples of your page objects and fixtures, and review against a checklist.'],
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
  'Evals: golden datasets, rubrics and AI as judge': [
    ['How do you test a chatbot whose answers change?', 'Use evals: a set of inputs with expected qualities scored by rules or a rubric (correct facts, tone, refusal when needed), not exact text matches.'],
    ['What is a golden dataset?', 'A curated set of inputs and reviewed ideal answers used to score each new model or prompt version.'],
    ['What is LLM-as-judge and its limits?', 'Using a model to score outputs against a rubric. It scales well but can be biased, so spot-check it with human reviews.'],
  ],
  'Testing RAG apps': [
    ['A document chatbot gives a wrong answer. Where do you look first?', 'Check what it retrieved. If the right document is missing, the search step failed. If the right document is there and the answer is still wrong, the model used it badly. They are different bugs with different fixes.'],
    ['What is faithfulness in RAG testing?', 'Whether every claim in the answer is supported by the retrieved text. An answer can be true in general and still fail, because the source does not say it.'],
    ['promptfoo or DeepEval?', 'promptfoo installs through npm and keeps test cases in config files, which suits a TypeScript team. DeepEval is a Python library that works with pytest, which many AI teams use. The ideas are the same: dataset, metric, threshold.'],
  ],
  'Testing AI agents': [
    ['How do you test an AI agent that calls tools?', 'Record its trace and check that it chose the right tool, passed the right inputs and followed a sensible order. Then check the end result in the system itself, not only the final message.'],
    ['The agent says "booking cancelled". Is that enough to pass?', 'No. Call the API or check the database to confirm the booking is cancelled, and that no other booking changed.'],
    ['What can go wrong even when the agent reaches the goal?', 'Extra or repeated tool calls, actions it was not asked to take, private data sent to a tool, and high cost or slow runs. Set limits for steps and cost.'],
  ],
  'AI safety testing and evals in CI': [
    ['How would you test an LLM app for prompt injection?', 'Feed instructions hidden in user input, documents or web pages that try to override the system prompt or leak data, and check the app ignores them.'],
    ['How do you run evals in CI?', 'Keep the cases in the repo, run them with a tool such as promptfoo in a GitHub Actions job, and fail the job below an agreed pass rate. Keep the CI set small, because every run costs time and model usage.'],
    ['How do you report an AI bug?', 'Exact input, model and prompt version, the output, why it is wrong, how often it happens across runs, and the impact.'],
  ],
  'Capstone and mock interview': [
    ['Walk me through how you use AI in testing today.', 'Concrete examples: test design drafts, Playwright MCP for exploration, an agent for scaffolding tests, all with review and CI; plus how you test AI features.'],
    ['What will AI not replace in testing?', 'Judgement about risk, understanding users and the business, and accountability for what ships.'],
    ['How would you introduce AI tools to a QA team?', 'Start with one small use case, measure time saved and quality, write guidelines and skills, then expand.'],
  ],
};
