/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'What testing is and why it matters': [
    ['What is software testing?', 'Checking a product against requirements and user expectations to find defects and give the team information about quality and risk before release.'],
    ['Error vs defect vs failure?', 'An error is a human mistake. It can introduce a defect (bug) in the code. When that defect is executed and the product behaves wrongly, that is a failure.'],
    ['Why is testing needed if developers write good code?', 'Requirements get misunderstood, systems integrate in unexpected ways and users behave differently. Testing finds these issues before customers do, when they are cheaper to fix.'],
  ],
  'Seven testing principles and QA vs QC': [
    ['Name the seven testing principles.', 'Testing shows presence of defects, exhaustive testing is impossible, early testing saves cost, defects cluster together, pesticide paradox, testing is context dependent, absence-of-errors fallacy.'],
    ['QA vs QC?', 'QA is process-focused and preventive: improving how software is built. QC is product-focused and detective: testing the product to find defects.'],
    ['Verification vs validation?', 'Verification: are we building the product right (reviews, walkthroughs against specs)? Validation: are we building the right product (testing it meets user needs)?'],
  ],
  'Roles and careers in QA': [
    ['Why do you want to be a tester?', 'Give a genuine reason: you enjoy finding problems, thinking like a user and protecting customers, plus a plan to grow into automation.'],
    ['What skills does a good tester need?', 'Attention to detail, curiosity, clear communication, understanding of the business, test design techniques and basic technical skills (SQL, APIs, DevTools).'],
    ['Manual vs automation testing?', 'Manual is best for exploratory, usability and changing features. Automation is best for stable, repetitive regression. Strong teams use both.'],
  ],
  'Development models': [
    ['Waterfall vs Agile?', 'Waterfall runs phases in sequence with testing at the end. Agile delivers in short iterations with testing every sprint, so feedback comes early.'],
    ['What is the V-model?', 'Each development phase has a matching test level: requirements with acceptance testing, design with system and integration testing, code with unit testing. Test planning starts early.'],
    ['Where does a tester add value in Agile?', 'In refinement (questioning stories, writing acceptance criteria), testing during the sprint, automation and keeping regression under control.'],
  ],
  'STLC phases': [
    ['What are the phases of STLC?', 'Requirement analysis, test planning, test case design, environment setup, test execution and test closure.'],
    ['What are entry and exit criteria?', 'Entry: conditions to start a phase (build deployed, test cases approved). Exit: conditions to finish (all critical cases run, no open blockers, report shared).'],
    ['SDLC vs STLC?', 'SDLC covers the whole software life cycle. STLC is the testing part inside it.'],
  ],
  'Test levels': [
    ['What are the levels of testing?', 'Unit, integration, system and acceptance testing.'],
    ['Alpha vs beta testing?', 'Alpha is done in-house by internal users before release. Beta is done by real users in their own environment before general release.'],
    ['What is integration testing? Give an example.', 'Testing how modules work together, e.g. checking that placing an order updates stock and triggers the payment service correctly.'],
  ],
  'Functional and non-functional testing': [
    ['Smoke vs sanity testing?', 'Smoke: a quick broad check that the build is stable enough to test. Sanity: a narrow check that a specific fix or feature works after a change.'],
    ['Retesting vs regression testing?', 'Retesting verifies a fixed bug is fixed using the same steps. Regression checks that the change did not break other features.'],
    ['Give examples of non-functional testing.', 'Performance, load, security, usability, compatibility, accessibility and reliability testing.'],
  ],
  'Compatibility and accessibility basics': [
    ['How do you decide which browsers and devices to test?', 'Use analytics on what real users use, the business priorities, and cover the top browsers, OS versions and screen sizes.'],
    ['What is accessibility testing?', 'Checking that people with disabilities can use the product: keyboard navigation, screen reader labels, colour contrast, alt text and focus order (WCAG).'],
    ['What is localisation testing?', 'Checking the product in each language and region: translations, date and currency formats, text expansion and right-to-left layouts.'],
  ],
  'Equivalence partitioning': [
    ['What is equivalence partitioning?', 'Dividing inputs into groups that the system should treat the same way, then testing one value from each group, including invalid groups.'],
    ['Age field accepts 18 to 60. What are the partitions?', 'Below 18 (invalid), 18 to 60 (valid), above 60 (invalid), plus non-numeric or empty input (invalid).'],
    ['Why use it?', 'It cuts the number of test cases while still covering each type of behaviour.'],
  ],
  'Boundary value analysis': [
    ['What is boundary value analysis?', 'Testing at the edges of partitions, where defects are most common.'],
    ['Age 18 to 60: which boundary values do you test?', '17, 18, 19 and 59, 60, 61 (three-value BVA), or 17, 18, 60, 61 (two-value).'],
    ['BVA vs equivalence partitioning?', 'EP picks one value per group. BVA focuses on the edges of those groups. They are used together.'],
  ],
  'Decision tables and state transitions': [
    ['When do you use a decision table?', 'When the result depends on combinations of conditions, like loan approval based on income, credit score and employment.'],
    ['What is state transition testing?', 'Testing how a system moves between states on events, e.g. login: three wrong passwords lock the account, then reset unlocks it.'],
    ['How many test cases for 3 yes/no conditions?', 'Up to 2³ = 8 combinations, which you can reduce by merging columns with the same outcome.'],
  ],
  'Scenario-based testing and error guessing': [
    ['What is error guessing?', 'Using experience to guess where bugs hide: empty fields, special characters, very long input, double clicks, back button, slow network.'],
    ['How do you test a pen? (classic question)', 'Clarify requirements first, then cover functional (writes, ink flow), non-functional (grip, durability, temperature), boundary (ink running out) and safety cases.'],
    ['What is exploratory testing?', 'Simultaneous learning, test design and execution, guided by a charter and timebox, with notes of what was covered and found.'],
  ],
  'Test strategy and test plan': [
    ['Test strategy vs test plan?', 'A strategy is the high-level, usually organisation- or product-level, approach. A plan is project-specific: scope, schedule, resources, risks and deliverables.'],
    ['What goes in a test plan?', 'Scope in and out, approach, test levels and types, environments, entry and exit criteria, schedule, roles, risks and mitigation, deliverables.'],
    ['What do you do if there is no requirement document?', 'Use user stories, talk to the product owner and developers, look at similar products and existing app behaviour, and write down assumptions for sign-off.'],
  ],
  'Test scenarios and test cases': [
    ['Test scenario vs test case?', 'A scenario is what to test (one line, e.g. "Verify login"). A test case is how: preconditions, steps, data, expected result.'],
    ['What makes a good test case?', 'Clear title, preconditions, simple numbered steps, specific test data, one expected result per check, and traceability to a requirement.'],
    ['Write test cases for a login page.', 'Valid login, wrong password, unregistered email, empty fields, case sensitivity, password masking, forgot password, lockout after attempts, session timeout, SQL injection in fields.'],
  ],
  'Traceability and test data': [
    ['What is an RTM?', 'A requirement traceability matrix maps each requirement to its test cases (and defects), to prove every requirement is covered.'],
    ['Forward vs backward traceability?', 'Forward: requirements to test cases. Backward: test cases back to requirements, to avoid testing things nobody asked for.'],
    ['How do you prepare test data?', 'Identify valid, invalid and boundary data, create it in the database or via the app, keep it reusable and do not use real customer data.'],
  ],
  'Bug life cycle and severity vs priority': [
    ['Explain the bug life cycle.', 'New, assigned, open, fixed, ready for retest, retest, then closed or reopened. Side states: duplicate, rejected, deferred, not a bug.'],
    ['Severity vs priority?', 'Severity is the impact on the system. Priority is how soon it must be fixed for the business.'],
    ['Give an example of high severity, low priority.', 'The app crashes on a rarely used legacy report only a few internal users open once a year.'],
  ],
  'Writing bug reports developers act on': [
    ['What goes in a bug report?', 'Clear title, environment and build, steps to reproduce, test data, expected vs actual result, severity, priority, and evidence (screenshot, video, logs).'],
    ['A developer says "it works on my machine". What do you do?', 'Share exact steps, data, environment and evidence, check the build version, and reproduce it together if needed. Stay factual, not personal.'],
    ['What if a bug cannot be reproduced?', 'Note how often it happens, collect logs, record the session, try different data and environments, and still log it with what you know.'],
  ],
  'Jira for testers': [
    ['How do you use Jira as a tester?', 'Track stories and acceptance criteria, log bugs linked to stories, move tickets through the workflow, and use filters and dashboards for status.'],
    ['What is a JQL query you would use?', 'project = SHOP AND issuetype = Bug AND status != Closed AND priority in (Highest, High) ORDER BY created DESC.'],
    ['What is a bug triage meeting?', 'A meeting where the team reviews new bugs to agree severity, priority, owner and whether to fix now or later.'],
  ],
  'Scrum roles and ceremonies': [
    ['What are the Scrum ceremonies?', 'Sprint planning, daily stand-up, sprint review and retrospective, plus ongoing backlog refinement.'],
    ['What are acceptance criteria?', 'Conditions a story must meet to be accepted, written clearly enough to test, often as Given/When/Then.'],
    ['What do you say in a stand-up?', 'What I tested yesterday, what I will test today, and any blockers such as an environment down or a story not ready.'],
  ],
  'Testing inside a sprint': [
    ['What is the definition of done?', 'An agreed checklist a story must meet to be done, such as code reviewed, tests passed, no open critical bugs and documentation updated.'],
    ['What is shift-left testing?', 'Testing earlier: reviewing requirements, joining design talks, and testing during development instead of waiting for a finished build.'],
    ['How do you handle a story that arrives on the last day of the sprint?', 'Raise the risk early, test the most important paths first, agree with the team what is done, and move remaining work transparently.'],
  ],
  'Chrome DevTools for testers': [
    ['How does DevTools help a manual tester?', 'Console shows JS errors, Network shows API calls with status and payloads, Application shows cookies and storage, and device mode tests responsiveness.'],
    ['A button does nothing. How do you investigate?', 'Check the Console for errors and the Network tab for a failed or missing request, then attach both to the bug report.'],
    ['How do you check if the UI shows what the API returned?', 'Open the Network tab, find the request, read the response JSON and compare it with what is displayed.'],
  ],
  'SQL and mobile basics': [
    ['Write a query to find orders above ₹1000.', 'SELECT * FROM orders WHERE amount > 1000;'],
    ['What is a JOIN?', 'Combining rows from two tables on a related column, e.g. orders JOIN customers ON orders.customer_id = customers.id. INNER returns matches only; LEFT keeps all left rows.'],
    ['What is different about mobile testing?', 'Interruptions (calls, notifications), network changes, battery, permissions, gestures, screen sizes and OS versions.'],
  ],
  'Live project: sprint testing': [
    ['Describe your project.', 'Name the domain and modules, your role, the types of testing you did, tools used, how many test cases and bugs, and one interesting bug you found.'],
    ['What is in a test summary report?', 'Scope, what was tested, executed/passed/failed counts, open defects by severity, risks, and a go or no-go recommendation.'],
    ['How do you prioritise when time is short?', 'Risk-based: test critical business flows and recently changed areas first, then the rest as time allows.'],
  ],
  'Interview preparation and mock': [
    ['Tell me about yourself.', 'Two minutes: background, QA skills and tools, your project, one bug or result you are proud of, and why this role.'],
    ['What will you do if a critical bug is found just before release?', 'Report it immediately with evidence and impact, help the team assess risk, and let stakeholders decide: fix, delay or release with a workaround.'],
    ['Where do you see yourself in two years?', 'Growing from manual into automation (for example Playwright or Selenium) and API testing while keeping strong testing fundamentals.'],
  ],
};
