---
title: "100 Claude Prompts for Software Testers"
description: "Copy-paste prompts for test design, bug reports, Playwright, Selenium, APIs, SQL, performance, mobile, AI agents and interviews."
pubDate: 2026-12-23T12:00:00Z
topic: "AI for QA"
readingTime: "14 min read"
guide:
  thumb: "/images/guides/100-claude-prompts.webp"
  clip: "/videos/100-claude-prompts-clip.mp4"
  # When the video is public, add: videoLength: "21:44"
video:
  # The YouTube video ID (the part after watch?v=). The player shows only when this is filled in.
  youtube: ""
  length: "21:44"
  iso: "PT21M44S"
  poster: "/images/guides/100-claude-prompts.webp"
  note: "All 100 prompts with Claude’s real answers, recorded on 23 December 2026. We redrew the screens so they’re easier to read, and used an AI voice for the narration."
  chapters:
    - { at: "0:17", title: "Test design and manual testing", id: "test-design-and-manual-testing" }
    - { at: "2:43", title: "Bug reports and triage", id: "bug-reports-and-triage" }
    - { at: "4:54", title: "Playwright and TypeScript", id: "playwright-and-typescript" }
    - { at: "7:05", title: "Selenium, Java and BDD", id: "selenium-java-and-bdd" }
    - { at: "9:15", title: "API testing", id: "api-testing" }
    - { at: "11:27", title: "SQL and test data", id: "sql-and-test-data" }
    - { at: "13:31", title: "Performance testing", id: "performance-testing" }
    - { at: "15:37", title: "Mobile and accessibility", id: "mobile-and-accessibility" }
    - { at: "17:38", title: "AI agents and Claude Code", id: "ai-agents-and-claude-code" }
    - { at: "19:38", title: "Interviews and career", id: "interviews-and-career" }
---

## How to use these prompts

Pick one that fits what you’re doing today. Copy it, replace everything in \[square brackets\] with your own details, and paste it into Claude. Most of them should work in other AI assistants too, but we’ve only tried them in Claude.

Want them offline? [Download the PDF](/downloads/100-claude-prompts-for-testers.pdf) (12 pages).

### Before you paste anything

- **Keep private things out.** No customer data, passwords, tokens or confidential code, unless your company has approved the tool for it.
- **Give it the real material.** “Write test cases for login” gets a generic list. Paste the actual user story and the answer gets much better.
- **Check the answer.** Run the code, question the assumptions, and make sure you can explain every line. It’s your test, not Claude’s.

### What we ran, and what we didn’t

We gave Claude all 100 prompts, using a small sample shop called ShopLite with made-up data. We asked for short answers, so yours may be longer.

For 14 prompts, Claude did the work with real tools: numbers 22, 24, 27, 28, 45, 48, 51, 53, 56, 80, 81, 83, 84 and 90. The flaky test in number 28 failed 13 times out of 20 before the fix and passed 20 out of 20 after it.

For the other 86, we have Claude’s answer and nothing more. That includes the Selenium, Postman, k6, JMeter, Appium and REST Assured code. We haven’t run it, so try it in your own project before you rely on it.

## Test design and manual testing

Start here if you write test cases by hand.

<ol class="pr" start="1">
<li><h3><span>1</span>Story to test cases</h3><p>Read <b>[user_story]</b>. Write test cases for each acceptance criterion: happy path, negative, boundary. Table: ID, steps, data, expected result.</p></li>
<li><h3><span>2</span>Find the missing rules</h3><p>Review <b>[requirement]</b> as a tester. List every ambiguity, missing rule and hidden assumption as a question I can ask in refinement.</p></li>
<li><h3><span>3</span>Boundary value table</h3><p>For <b>[field]</b> with rules <b>[min / max / format]</b>, list boundary values and equivalence classes. Mark each valid or invalid, with the reason.</p></li>
<li><h3><span>4</span>Decision table</h3><p>Turn these rules, <b>[business_rules]</b>, into a decision table. Merge impossible combinations, then give one test per remaining column.</p></li>
<li><h3><span>5</span>State transition map</h3><p>Map every state of <b>[order / ticket / account]</b>. List valid moves, blocked moves, and one test for each. Flag states with no way out.</p></li>
<li><h3><span>6</span>Exploratory charter</h3><p>Write 3 exploratory charters of 45 minutes for <b>[feature]</b>. Each needs a mission, risk areas, test data and what to note down.</p></li>
<li><h3><span>7</span>Risk-based regression</h3><p>Here is the change: <b>[release_notes]</b>. Rank areas by impact and likelihood of failure. Pick the 15 tests to run if I have 2 hours.</p></li>
<li><h3><span>8</span>Pairwise combinations</h3><p>Build a pairwise set for <b>[browsers x OS x roles x languages]</b>. Show the full count, the reduced count, and the pairs it covers.</p></li>
<li><h3><span>9</span>Test plan on one page</h3><p>Draft a 1-page test plan for <b>[release]</b>: scope, out of scope, risks, environments, entry and exit criteria, owners. Mark gaps as TBD.</p></li>
<li><h3><span>10</span>Coverage gap check</h3><p>Compare <b>[test_cases]</b> with <b>[requirements]</b>. Build a traceability table, list requirements with no test, and tests that map to nothing.</p></li>
</ol>

## Bug reports and triage

For the reports you write, and the ones you have to argue about.

<ol class="pr" start="11">
<li><h3><span>11</span>Clean bug report</h3><p>Turn these rough notes, <b>[notes]</b>, into a bug report: title, environment, steps, expected, actual, evidence. Ask me for anything missing.</p></li>
<li><h3><span>12</span>Shortest repro</h3><p>This bug takes <b>[12]</b> steps to reproduce: <b>[steps]</b>. Suggest which steps to remove first, and how to confirm each one is not needed.</p></li>
<li><h3><span>13</span>Severity vs priority</h3><p>For <b>[bug]</b>, recommend severity and priority separately. Give the user impact, the business impact, and what would change your answer.</p></li>
<li><h3><span>14</span>Duplicate hunter</h3><p>Compare <b>[new_bug]</b> with <b>[bug_export.csv]</b>. List likely duplicates, the evidence for each match, and what makes it different if it is new.</p></li>
<li><h3><span>15</span>Log detective</h3><p>Read <b>[log_file]</b> around <b>[timestamp]</b>. Build a timeline, find the first error rather than the loudest one, and separate fact from guess.</p></li>
<li><h3><span>16</span>"Cannot reproduce" reply</h3><p>A developer closed <b>[bug]</b> as cannot reproduce. List the environment, data and timing differences to check, then draft a calm reply.</p></li>
<li><h3><span>17</span>Root cause, five whys</h3><p>Run five whys on <b>[escaped_defect]</b>. Stop where evidence ends. Name the test that would have caught it and where it belongs.</p></li>
<li><h3><span>18</span>Defect pattern report</h3><p>Analyze <b>[defects.csv]</b> by module, cause and phase found. Show the top 3 clusters, the counts behind them, and one action for each.</p></li>
<li><h3><span>19</span>Fix verification plan</h3><p><b>[bug]</b> is marked fixed in <b>[build]</b>. List checks for the fix itself, its neighbours, and the data it may already have damaged.</p></li>
<li><h3><span>20</span>Go / no-go summary</h3><p>From <b>[open_bugs]</b> and <b>[test_results]</b>, write a half-page release note: what is tested, what is not, known risks, and your recommendation.</p></li>
</ol>

## Playwright and TypeScript

We ran four of these for real: 22, 24, 27 and 28.

<ol class="pr" start="21">
<li><h3><span>21</span>Framework skeleton</h3><p>Plan a Playwright + TypeScript framework for <b>[app]</b>: folders, fixtures, config, reporting. Explain each choice before writing any code.</p></li>
<li><h3><span>22</span>First test, explained</h3><p>Write one Playwright test for <b>[login flow]</b>. Comment on why each line exists, so I can explain it without notes in an interview.</p></li>
<li><h3><span>23</span>Locator upgrade</h3><p>Review locators in <b>[spec_file]</b>. Replace brittle CSS and XPath with getByRole, getByLabel or getByTestId. Show before and after.</p></li>
<li><h3><span>24</span>Kill hard waits</h3><p>Find every waitForTimeout in <b>[tests/]</b>. Replace each with a web-first assertion or a wait for a real event. Explain what it waits for.</p></li>
<li><h3><span>25</span>Page object review</h3><p>Review <b>[page_object]</b>. Flag assertions in the wrong place, duplicate locators and methods doing two jobs. Suggest the smallest cleanup.</p></li>
<li><h3><span>26</span>Log in once</h3><p>Set up Playwright auth with storageState for <b>[roles]</b>. Use a setup project, keep state files out of git, and handle expired sessions.</p></li>
<li><h3><span>27</span>Mock the network</h3><p>Use page.route to test <b>[page]</b> with an empty list, a 500 error and a slow response. Assert what the user sees in each case.</p></li>
<li><h3><span>28</span>Flaky test finder</h3><p>Run <b>[spec_file]</b> with --repeat-each=20. Group failures by cause, fix the cause and not the symptom, then prove it with a rerun.</p></li>
<li><h3><span>29</span>Read the trace</h3><p>I will describe this failed trace: <b>[actions, errors, network]</b>. Tell me what happened, the likely cause, and what to check next.</p></li>
<li><h3><span>30</span>CI pipeline</h3><p>Write a GitHub Actions workflow for my Playwright suite: <b>[4]</b> shards, browser install, merged HTML report, traces kept on failure.</p></li>
</ol>

## Selenium, Java and BDD

For teams that still run Selenium, or are moving off it.

<ol class="pr" start="31">
<li><h3><span>31</span>Explicit waits only</h3><p>Find Thread.sleep and implicit waits in <b>[project]</b>. Replace them with WebDriverWait and the right expected condition for each case.</p></li>
<li><h3><span>32</span>Stale element fix</h3><p>I get StaleElementReferenceException at <b>[code]</b>. Explain when the DOM changed, then fix it without wrapping it in a retry loop.</p></li>
<li><h3><span>33</span>Parallel-safe driver</h3><p>Review <b>[DriverFactory]</b> for parallel runs. Check ThreadLocal use, driver.quit() on failure, and any shared static state.</p></li>
<li><h3><span>34</span>Data-driven TestNG</h3><p>Convert <b>[test_class]</b> to use a TestNG DataProvider reading <b>[data.xlsx / json]</b>. Give each row a readable name in the report.</p></li>
<li><h3><span>35</span>Handle the awkward UI</h3><p>Write Selenium Java code for <b>[iframe / shadow DOM / new window / alert]</b>. Show how to switch in, act, and switch back safely.</p></li>
<li><h3><span>36</span>Clear Gherkin</h3><p>Rewrite <b>[feature_file]</b> in business language. One behaviour per scenario, no clicks or locators, and no more than 5 steps each.</p></li>
<li><h3><span>37</span>Step definition cleanup</h3><p>Scan <b>[steps/]</b> for duplicate or overlapping step definitions. Propose one reusable set and show which feature files change.</p></li>
<li><h3><span>38</span>Failure evidence</h3><p>Add a TestNG listener to <b>[project]</b> that saves a screenshot, URL and page source on failure and attaches them to the report.</p></li>
<li><h3><span>39</span>Selenium to Playwright</h3><p>Translate <b>[SeleniumTest.java]</b> to Playwright TypeScript. Do not copy waits line by line. Note what auto-waiting makes unnecessary.</p></li>
<li><h3><span>40</span>Framework code review</h3><p>Review my framework <b>[repo]</b> like a senior SDET. Give the top 5 issues by risk, with file, reason and the smallest safe fix.</p></li>
</ol>

## API testing

Use these on your own test environment, never on someone else’s.

<ol class="pr" start="41">
<li><h3><span>41</span>Endpoint test matrix</h3><p>From <b>[OpenAPI spec / curl]</b>, list tests for <b>[endpoint]</b>: valid, missing field, wrong type, auth, limits. Include expected status codes.</p></li>
<li><h3><span>42</span>Postman assertions</h3><p>Write Postman tests for <b>[response]</b>: status, response time, schema and 3 business rules. Name each so a failure explains itself.</p></li>
<li><h3><span>43</span>Chain the requests</h3><p>Build a Postman flow: create, read, update, delete <b>[resource]</b>. Pass IDs through variables and clean up even if a step fails.</p></li>
<li><h3><span>44</span>REST Assured starter</h3><p>Write a REST Assured + Java test for <b>[endpoint]</b> with a shared request spec, POJO mapping and clear assertions. Explain each part.</p></li>
<li><h3><span>45</span>Auth and access checks</h3><p>Test <b>[endpoint]</b> in our test environment with no token, expired token, wrong role and another user's ID. List expected results.</p></li>
<li><h3><span>46</span>Schema drift check</h3><p>Compare <b>[old_response]</b> and <b>[new_response]</b>. Flag removed fields, type changes and new nulls. Say which would break a client and why.</p></li>
<li><h3><span>47</span>Idempotency test</h3><p>Design tests for sending <b>[payment / order]</b> twice: same key, new key, parallel calls and a retry after timeout. State what must be true.</p></li>
<li><h3><span>48</span>Pagination edges</h3><p>Write tests for <b>[list_endpoint]</b>: first page, last page, beyond last, size 0, max size, and an item added while I am paging.</p></li>
<li><h3><span>49</span>UI and API agree</h3><p>For <b>[feature]</b>, create data through the API, check it in the UI, then confirm by API. Show which layer to blame at each failure.</p></li>
<li><h3><span>50</span>Contract test plan</h3><p><b>[service_A]</b> calls <b>[service_B]</b>. Draft consumer contract tests for the fields we really use, and explain what they will not catch.</p></li>
</ol>

## SQL and test data

Keep to read-only queries unless you’re on a practice database.

<ol class="pr" start="51">
<li><h3><span>51</span>Query from a question</h3><p>Tables: <b>[schema]</b>. Write SQL to answer: <b>[question]</b>. Explain each join in one line and tell me how to sanity check the result.</p></li>
<li><h3><span>52</span>Verify the save</h3><p>After <b>[UI action]</b>, which tables should change? Write SELECT queries that prove each value was saved correctly, and nothing else moved.</p></li>
<li><h3><span>53</span>Orphan and duplicate scan</h3><p>For <b>[tables]</b>, write SQL to find orphan rows, duplicate keys and unexpected nulls. Read-only queries, with expected counts.</p></li>
<li><h3><span>54</span>Join practice</h3><p>Give me 10 SQL questions on <b>[schema]</b>, from INNER JOIN to window functions. Ask one at a time and wait for my answer before marking.</p></li>
<li><h3><span>55</span>Synthetic test data</h3><p>Generate <b>[50]</b> fake rows for <b>[table]</b>: valid, boundary and invalid. No real personal data. Label why each invalid row should fail.</p></li>
<li><h3><span>56</span>Migration check</h3><p>Data moved from <b>[old_table]</b> to <b>[new_table]</b>. Write queries for row counts, totals, null changes and truncated text, and sample diffs.</p></li>
<li><h3><span>57</span>Mask real data</h3><p>List personal fields in <b>[schema]</b>. Suggest a masking rule for each that keeps format and joins working. Flag any that stay risky.</p></li>
<li><h3><span>58</span>Report vs database</h3><p>The report shows <b>[value]</b>, the database shows <b>[value]</b>. List causes to check in order: filters, time zone, joins, rounding, refresh.</p></li>
<li><h3><span>59</span>Stored procedure tests</h3><p>Read <b>[procedure]</b>. List its inputs, branches and side effects, then write tests for each branch, with setup and rollback.</p></li>
<li><h3><span>60</span>Explain a slow query</h3><p>Here is <b>[query]</b> and its <b>[execution plan]</b>. Explain the slowest step in plain words, suggest one change, and how to measure it.</p></li>
</ol>

## Performance testing

Try a script with a few users first, and get permission before you load a shared system.

<ol class="pr" start="61">
<li><h3><span>61</span>Load model from facts</h3><p>Traffic: <b>[users / day, peak hour, journeys]</b>. Work out requests per second and concurrent users. Show the maths and assumptions.</p></li>
<li><h3><span>62</span>Pick the right test</h3><p>For <b>[release_risk]</b>, tell me if I need a load, stress, spike or soak test. Give the goal, duration and stop condition for each.</p></li>
<li><h3><span>63</span>k6 script</h3><p>Write a k6 script for <b>[journey]</b> with ramping stages, checks, think time and thresholds of <b>[p95 &lt; 500ms]</b> and <b>[errors &lt; 1%]</b>.</p></li>
<li><h3><span>64</span>JMeter plan review</h3><p>Review <b>[plan.jmx]</b>. Check correlation, think time, listeners left on, and hard-coded data. List what would make results misleading.</p></li>
<li><h3><span>65</span>Correlate tokens</h3><p>This recorded script fails on replay: <b>[requests]</b>. Find the dynamic values, where each first appears, and how to extract them.</p></li>
<li><h3><span>66</span>Read the results</h3><p>Explain <b>[results.csv]</b>: p50, p95, p99, errors and throughput. Find the point where it degrades, and what I cannot conclude yet.</p></li>
<li><h3><span>67</span>Bottleneck shortlist</h3><p>Response time rises after <b>[200]</b> users. Using <b>[CPU, memory, DB, network metrics]</b>, rank likely bottlenecks with evidence for each.</p></li>
<li><h3><span>68</span>Baseline compare</h3><p>Compare <b>[run_A]</b> and <b>[run_B]</b>. Is the change real or noise? Say how many reruns I need, and what must stay the same between them.</p></li>
<li><h3><span>69</span>Performance gate in CI</h3><p>Add a short k6 smoke test to <b>[pipeline]</b>. Fail on threshold breach, keep it under 3 minutes, and save the summary as an artifact.</p></li>
<li><h3><span>70</span>Report for managers</h3><p>Turn <b>[performance_results]</b> into one page: can we handle <b>[peak]</b>, where it breaks, the user impact, and the decision we need.</p></li>
</ol>

## Mobile and accessibility

A scan or a script finds some problems. A person still has to use the app.

<ol class="pr" start="71">
<li><h3><span>71</span>Device matrix</h3><p>From <b>[analytics.csv]</b>, choose <b>[6]</b> devices covering most users, plus one low-end and one oldest supported OS. Show coverage for each.</p></li>
<li><h3><span>72</span>Appium setup check</h3><p>My Appium session fails with <b>[error]</b>. Check server, driver, capabilities, device and app path in order. One check at a time.</p></li>
<li><h3><span>73</span>Stable mobile locators</h3><p>Review locators in <b>[screen_class]</b>. Prefer accessibility id, then resource id or iOS predicate. List the IDs to ask developers for.</p></li>
<li><h3><span>74</span>Interruptions checklist</h3><p>List tests for <b>[app_flow]</b> during a call, notification, low battery, rotation, app switch and force close. Give expected results.</p></li>
<li><h3><span>75</span>Bad network tests</h3><p>Test <b>[flow]</b> offline, on slow 3G and when Wi-Fi drops mid-request. State what the user should see and what data must survive.</p></li>
<li><h3><span>76</span>Install and upgrade</h3><p>Write tests for a fresh install, an upgrade from <b>[old_version]</b>, denied permissions and saved login. Include data migration checks.</p></li>
<li><h3><span>77</span>Gestures that work</h3><p>Write Appium Java code with W3C actions for <b>[swipe / long press / pinch]</b> on <b>[screen]</b>. Avoid fixed coordinates where possible.</p></li>
<li><h3><span>78</span>Keyboard-only pass</h3><p>Give me a keyboard-only test script for <b>[page]</b>: focus order, visible focus, traps, menus, dialogs. Map each to a WCAG criterion.</p></li>
<li><h3><span>79</span>Screen reader script</h3><p>Write a VoiceOver / TalkBack script for <b>[flow]</b>: what to do, what I should hear, and which failures would block a real user.</p></li>
<li><h3><span>80</span>Automated a11y scan</h3><p>Add axe-core to my Playwright tests for <b>[pages]</b>. Fail on serious issues, and list what automation cannot detect here.</p></li>
</ol>

## AI agents and Claude Code

Most of these need Claude Code, which can read files and run commands.

<ol class="pr" start="81">
<li><h3><span>81</span>CLAUDE.md for testers</h3><p>Read this test repo. Draft a short CLAUDE.md: run commands, locator rules, naming, folders, and what never to edit. Verify commands.</p></li>
<li><h3><span>82</span>Plan before code</h3><p>Before automating <b>[flow]</b>, write a plan: cases, data, locators needed, files to touch. Wait for my approval before you edit anything.</p></li>
<li><h3><span>83</span>Prove the test can fail</h3><p>You wrote <b>[test]</b>. Break the expected value, or the app locally, to show it fails for the right reason. Then restore and rerun.</p></li>
<li><h3><span>84</span>Explore with MCP</h3><p>Using Playwright MCP, explore <b>[test_url]</b>. List pages, forms and risky actions. Do not submit or delete anything. Then propose tests.</p></li>
<li><h3><span>85</span>Safe healing rules</h3><p>When a locator breaks, suggest a new one with evidence. Never weaken an assertion or skip a test. Show me the diff and wait.</p></li>
<li><h3><span>86</span>Review AI-written tests</h3><p>Review <b>[AI_generated_tests]</b> for assertions that always pass, invented APIs, copied logic and missing negatives. Rank by risk.</p></li>
<li><h3><span>87</span>Test an LLM feature</h3><p>Design tests for <b>[chatbot / summarizer]</b>: correct, unsupported, harmful and off-topic inputs. Define pass rules a person can apply.</p></li>
<li><h3><span>88</span>Prompt injection tests</h3><p>For our own <b>[AI_feature]</b>, write test inputs that hide instructions in documents, web text and names. State the safe behaviour.</p></li>
<li><h3><span>89</span>Build an eval set</h3><p>Turn <b>[20]</b> real examples into an eval set: input, expected facts, must-not-say, score. Report pass rate and every failure, no average only.</p></li>
<li><h3><span>90</span>Two-agent review</h3><p>Use one subagent to write tests from <b>[spec]</b> and a fresh one to review them using only the spec and diff. Show me disagreements.</p></li>
</ol>

## Interviews and career

Give it true facts only. You’ll have to back up every line.

<ol class="pr" start="91">
<li><h3><span>91</span>Mock interview</h3><p>Act as an interviewer for <b>[SDET role, years]</b>. Ask one question at a time, follow up on weak answers, and score me only at the end.</p></li>
<li><h3><span>92</span>Explain my framework</h3><p>Read <b>[my_repo]</b>. Ask me 10 questions about my own design choices. Challenge vague answers until I can defend each decision.</p></li>
<li><h3><span>93</span>Two-minute intro</h3><p>Using only these facts, <b>[experience]</b>, write a 2-minute introduction for <b>[role]</b>. Plain spoken English. Do not invent anything.</p></li>
<li><h3><span>94</span>STAR story builder</h3><p>Interview me about <b>[a hard bug / conflict / deadline]</b>, then shape my answers into a STAR story under 90 seconds. Keep my words.</p></li>
<li><h3><span>95</span>Resume vs job post</h3><p>Compare <b>[resume]</b> with <b>[job_post]</b>. List real matches, real gaps and wording to fix. Never add a skill or number I did not give you.</p></li>
<li><h3><span>96</span>Java for testers drill</h3><p>Give me <b>[5]</b> Java problems testers get asked: strings, collections, maps. Hints before solutions, then review my code line by line.</p></li>
<li><h3><span>97</span>Test this product</h3><p>Ask me to test <b>[a lift / login page / payment app]</b>. Let me answer first, then show the areas I missed and how to structure it.</p></li>
<li><h3><span>98</span>30-day learning plan</h3><p>I know <b>[current_skills]</b> and have <b>[60 min/day]</b>. Build a 30-day plan to <b>[target_skill]</b>, with one thing to build and push each week.</p></li>
<li><h3><span>99</span>GitHub portfolio check</h3><p>Review <b>[repo]</b> like a hiring manager with 3 minutes. Judge the README, structure, commits and tests. List the 5 fixes that matter.</p></li>
<li><h3><span>100</span>Pick my ten</h3><p>Read all 100 prompts here. Ask me 4 questions about my role, tools and goals, then pick the 10 I should start with and why.</p></li>
</ol>

## Where to go next

- New to this? Follow [How to Test an AI Prompt Like a Tester](/blog/test-your-ai-prompt), step by step.
- Tired of repeating yourself? See [how to make your AI assistant remember](/blog/make-ai-assistant-remember).
- Want to learn it with a teacher? Look at our live course, [AI for Testers](/courses/ai-for-testers).

## Credits

The idea came from [a post by @0xg4tsby on X](https://x.com/0xg4tsby/status/2135330729139806389). The prompts here are our own, written for testers.

© 2026 QA Tech Labs. Use the prompts in your work as much as you like. Please don’t republish the list, the PDF or the video without asking us. We aren’t connected with Anthropic.
