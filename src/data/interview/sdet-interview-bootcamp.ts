/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'How SDET hiring works': [
    ['Tell me about yourself (SDET version).', 'About two minutes: current role and domain, your stack, the framework you built or improved, one measurable result, and why this role fits.'],
    ['What rounds should you expect?', 'Usually a screening call, a coding round, a tool and framework round, an API/SQL round, a design or strategy round, and a managerial/HR round.'],
    ['What makes an SDET resume stand out?', 'Specific stack, framework work, numbers (tests automated, time saved, bugs caught), a GitHub link, and no long lists of every tool ever touched.'],
    ['How do you show AI skills on a resume without sounding vague?', 'Name the tool, the task and the check. For example: "Used Playwright MCP to draft 30 tests, rejected 8 in review, and added the rest to CI." Only write what you can explain and show.'],
  ],
  'Coding round: strings and arrays': [
    ['First non-repeating character in a string.', 'Count characters in a LinkedHashMap (or Map plus a second pass), then return the first with count 1. O(n) time.'],
    ['Check if a string is a palindrome.', 'Two pointers from both ends comparing characters, ignoring case and non-letters if required. O(n) time, O(1) space.'],
    ['Find duplicates in an array.', 'Add elements to a Set; any element already present is a duplicate. O(n) time and space.'],
  ],
  'Coding round: collections and maps': [
    ['Group words that are anagrams of each other.', 'Use a Map whose key is each word\'s sorted letters and whose value is the list of words. O(n·k log k).'],
    ['Count word frequency in a sentence.', 'Split on spaces, normalise case, and count in a HashMap with getOrDefault.'],
    ['What is Big-O and why does it matter?', 'How time or memory grows with input size. Interviewers want you to pick an efficient approach and explain the trade-off.'],
  ],
  'Coding round: problem solving and code reading': [
    ['Longest substring without repeating characters.', 'Sliding window with a Set or last-seen Map: move the right pointer, shrink from the left on a repeat, track the max length. O(n).'],
    ['Two-sum: find two numbers that add to a target.', 'One pass with a Map of value to index: for each number check if target minus it is already in the Map. O(n).'],
    ['What do you do when you are stuck?', 'Say your thinking aloud, try a brute force first, test small examples, and ask a clarifying question. Silence is worse than a slow start.'],
    ['You are given a test that always passes. How do you find the fault?', 'Say what the test should prove, then look for a missing await, a missing assertion, or an assertion on a value the test set itself. Break the feature and confirm the fixed test fails.'],
  ],
  'OOP and language deep dive': [
    ['Explain the OOP pillars with your framework.', 'Encapsulation: private locators in page classes. Inheritance: tests extend BaseTest. Polymorphism: driver interface with different browsers. Abstraction: tests call login() not the steps.'],
    ['Why is String immutable in Java?', 'For security, thread safety and string pooling; any change creates a new object.'],
    ['HashMap internal working in one minute.', 'Keys are hashed to buckets; collisions are stored in a list or tree in the bucket; equals() finds the right entry. It resizes as it fills.'],
  ],
  'Automation tool round': [
    ['How do you handle a flaky test?', 'Reproduce it, read logs, screenshots or traces, find the cause (timing, data, environment), fix it, and only use retries as a temporary net.'],
    ['Selenium vs Playwright?', 'Playwright has auto-waiting, built-in runner, tracing and network control. Selenium has wider language and grid support and a long history in enterprises.'],
    ['How do you choose locators?', 'User-facing or test ids first (role, label, data-test), then CSS, XPath only when needed. Avoid absolute paths and changing classes.'],
    ['Playwright MCP or Playwright CLI: which would you use?', 'The CLI suits coding agents that also work on your repo, because short commands use fewer tokens than large tool schemas and page trees. MCP suits long exploring sessions where the agent needs to keep browser state and reason about the page.'],
    ['The healer made a failing test pass. Do you merge it?', 'Not before reading the change. Check whether the app changed on purpose or a real bug is now hidden. The healer can also skip a test when it believes the feature is broken, so review every skip.'],
  ],
  'API round': [
    ['How would you test a payments API?', 'Valid payments, invalid cards, amounts at boundaries, currency, duplicate requests (idempotency), auth, timeouts, refunds, and reconciliation with the database.'],
    ['What do you validate in an API response?', 'Status code, schema, field values, headers, response time and side effects in other systems.'],
    ['401 vs 403?', '401 means not authenticated; 403 means authenticated but not allowed.'],
  ],
  'Framework design round': [
    ['Design a framework for a new e-commerce product.', 'Language and tool choice with reasons, layers (tests, pages/components, API clients, data builders, utils), config per env, reporting, parallel runs, CI, and how new tests get added.'],
    ['How do you make a framework scale with a growing team?', 'Clear conventions, code review, linting, reusable fixtures and helpers, documentation, and ownership of shared parts.'],
    ['What trade-offs would you mention?', 'UI vs API coverage, speed vs realism, maintenance cost, and build vs buy for reporting or device clouds.'],
  ],
  'Test design and strategy round': [
    ['How would you test WhatsApp\'s "last seen" feature?', 'Privacy settings (everyone, contacts, nobody), time zones, online vs last seen, multiple devices, network loss, blocked contacts, and performance at scale.'],
    ['What is the test pyramid?', 'Many unit tests, a good layer of API/integration tests and few UI end-to-end tests, because lower tests are faster and more stable.'],
    ['How do you estimate testing effort?', 'Break the feature into test areas, use past data, add time for environments and bug fixing, and state assumptions and risks.'],
    ['How would you test a chatbot?', 'Start with what it must get right and must never do. Build a set of questions with expected qualities, score accuracy and refusals over several runs, try prompt injection and private data requests, and check speed, cost and handover to a person.'],
  ],
  'CI/CD, Git and SQL round': [
    ['Tests pass locally but fail in CI. Why?', 'Different browser or OS, headless mode and screen size, environment config or secrets, timing on slower agents, and test data or order dependencies.'],
    ['git merge vs rebase?', 'Merge keeps history with a merge commit; rebase replays commits for a linear history. Do not rebase shared branches.'],
    ['Find the second highest salary in SQL.', 'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);'],
  ],
  'Behavioural and managerial round': [
    ['Tell me about a conflict with a developer.', 'STAR: the bug they disputed, how you shared evidence calmly, agreed on impact with the product owner, and the outcome and relationship after.'],
    ['Tell me about a time you missed a bug.', 'Own it, explain why it was missed, what you changed (new test, checklist, process) and what happened since.'],
    ['What are your salary expectations?', 'Give a researched range based on role, location and skills, say you are flexible for the right role, and ask about the full package.'],
  ],
  'Full mock interview': [
    ['Why should we hire you?', 'Match your skills and results to their job description, give one concrete example, and show you learn new stacks quickly.'],
    ['Where do you see yourself in three years?', 'Growing into a senior SDET or lead role, owning frameworks and quality strategy, and mentoring others.'],
    ['What questions do you have for us?', 'Ask about their test strategy, CI setup, how QA and developers work together, and what success looks like in the first 90 days.'],
  ],
};
