/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'Performance testing basics': [
    ['Load vs stress testing?', 'Load testing checks behaviour at expected peak traffic. Stress testing pushes beyond that to find the breaking point and how the system fails and recovers.'],
    ['What is soak (endurance) testing?', 'Running a steady load for hours to find memory leaks, connection exhaustion and slow degradation.'],
    ['What is spike testing?', 'A sudden jump in users, like a flash sale, to see if the system scales and recovers.'],
  ],
  'Key metrics': [
    ['Why use the 95th percentile, not the average?', 'Averages hide slow outliers. p95 says 95% of users were at or below that time, which reflects real user experience better.'],
    ['What is throughput?', 'Requests or transactions handled per second. It should rise with load until the system saturates.'],
    ['Response time vs latency?', 'Latency is the time until the first byte arrives; response time is the full time until the response completes.'],
  ],
  'Workload modelling': [
    ['How do you decide how many users to simulate?', 'From production analytics: peak concurrent users and transactions per hour, plus expected growth, converted with think time and pacing.'],
    ['What is think time?', 'The pause a real user takes between actions. Without it, a few virtual users generate unrealistic load.'],
    ['What is Little\'s law?', 'Concurrent users = throughput × (response time + think time). It links users, rate and time when planning a test.'],
  ],
  'JMeter setup and first test plan': [
    ['What is a thread group?', 'The set of virtual users in JMeter, with the number of threads, ramp-up period and loop count or duration.'],
    ['Samplers vs listeners?', 'Samplers send requests (HTTP, JDBC). Listeners collect and show results (tables, graphs, files).'],
    ['What is ramp-up?', 'The time JMeter takes to start all threads, so load increases gradually instead of all at once.'],
  ],
  'Recording and scripting': [
    ['Why not run recorded scripts as they are?', 'They contain hard-coded session values, unnecessary static requests and no think time or assertions, so they fail or give unrealistic load.'],
    ['What does the HTTP Cookie Manager do?', 'Stores and sends cookies per virtual user, like a browser, so sessions work.'],
    ['Why use HTTP Request Defaults?', 'To set the server, protocol and port once, so you can switch environments easily.'],
  ],
  'Correlation': [
    ['What is correlation and why is it needed?', 'Capturing dynamic values from one response (tokens, session IDs) and passing them into later requests. Without it, requests are rejected.'],
    ['Which extractors do you use?', 'JSON Extractor for JSON, Regular Expression Extractor for text or HTML, Boundary Extractor for simple cases, XPath for XML.'],
    ['How do you find which values need correlation?', 'Record the flow twice and compare: values that change between recordings are dynamic and need extracting.'],
  ],
  'Parameterisation': [
    ['How do you give each virtual user unique data?', 'Use CSV Data Set Config with one row per user, sharing mode set appropriately, or functions like __UUID and __Random.'],
    ['What happens if all users log in with the same account?', 'Caching and session conflicts make results unrealistic, and some systems block concurrent logins.'],
    ['Properties vs variables in JMeter?', 'Variables are per thread. Properties are global and can be passed from the command line with -J.'],
  ],
  'Assertions and timers': [
    ['Why add assertions in a load test?', 'A fast error page still counts as a fast response. Assertions mark wrong responses as failures.'],
    ['Constant vs random timers?', 'Constant waits a fixed time. Gaussian or uniform random timers add variation like real users.'],
    ['Do too many assertions affect results?', 'Yes, they use CPU on the load generator. Keep them light, especially in big tests.'],
  ],
  'Controllers and logic': [
    ['What does a transaction controller measure?', 'The total time of all requests inside it, giving a business-level timing such as "checkout".'],
    ['How do you model 70% browse, 20% search, 10% buy?', 'Use a Throughput Controller (percent mode) or separate thread groups sized to that mix.'],
    ['What is an If controller used for?', 'Running requests only when a condition is true, like skipping payment if the cart is empty.'],
  ],
  'Non-GUI runs and reports': [
    ['Why run JMeter in non-GUI mode?', 'The GUI uses a lot of memory and CPU, which distorts results. Non-GUI (jmeter -n -t plan.jmx -l results.jtl) is meant for real tests.'],
    ['How do you generate the HTML dashboard?', 'jmeter -n -t plan.jmx -l results.jtl -e -o report/'],
    ['What do you look at first in a report?', 'Error rate, p90/p95 response times per transaction, throughput over time, and whether response time rises with users.'],
  ],
  'Distributed load': [
    ['How do you generate load beyond one machine?', 'Distributed JMeter with a controller and remote agents, or a cloud load service. k6 can also run distributed or in the cloud.'],
    ['How do you know the load generator is the bottleneck?', 'Its CPU or memory is maxed out while the server is fine. Monitor generators too.'],
    ['What must be the same on all JMeter agents?', 'JMeter and Java versions, plugins and test data files.'],
  ],
  'JMeter practice day': [
    ['Walk me through a load test you designed.', 'Goal and SLAs, workload model from analytics, scripted flows with correlation and data, ramp-up and steady state, monitoring, results and recommendations.'],
    ['What are entry criteria for a performance test?', 'Stable build, production-like environment and data, agreed SLAs, monitoring in place and scripts validated with one user.'],
    ['What would you put in a performance report?', 'Objectives, load profile, results vs SLAs, graphs, bottlenecks found, and clear recommendations.'],
  ],
  'k6 basics': [
    ['JMeter vs k6: when would you pick each?', 'JMeter for GUI-based scripting, many protocols and teams used to it. k6 for code-first tests in JavaScript, version control and CI pipelines.'],
    ['What is a VU in k6?', 'A virtual user that runs the default function in a loop.'],
    ['How do you add a check in k6?', 'check(res, { "status is 200": (r) => r.status === 200 });'],
  ],
  'k6 scenarios and executors': [
    ['Closed vs open workload model?', 'Closed: a fixed number of users, so a slow system gets fewer requests. Open: a fixed arrival rate, so load keeps coming like real traffic.'],
    ['Which k6 executor models a fixed request rate?', 'constant-arrival-rate or ramping-arrival-rate.'],
    ['Why run multiple scenarios in one test?', 'To mix user types (browsers, buyers, API clients) with their own load shapes at the same time.'],
  ],
  'k6 checks and thresholds': [
    ['Checks vs thresholds?', 'Checks verify individual responses but do not fail the run. Thresholds are pass/fail rules on metrics, like p(95)<800, that set the exit code.'],
    ['How do you fail a pipeline on performance?', 'Set thresholds in k6 options; if any fails, k6 exits non-zero and the CI job fails.'],
    ['What are tags used for?', 'Grouping metrics by endpoint or scenario so you can set thresholds and read results per area.'],
  ],
  'Performance in CI': [
    ['Where does performance testing fit in CI/CD?', 'A short smoke load test on each build or nightly, with thresholds, plus full load tests before major releases.'],
    ['Why not run full load tests on every commit?', 'They take long, need a production-like environment and cost money; small regular checks catch most regressions.'],
    ['How do you compare results across builds?', 'Store summaries (JSON or a time-series DB) and compare key metrics against a baseline.'],
  ],
  'Server-side monitoring': [
    ['Response time is high: where do you look first?', 'Error rate, then server CPU and memory, database (slow queries, connection pool), and external calls, matching the time the slowdown started.'],
    ['What are the four golden signals?', 'Latency, traffic, errors and saturation.'],
    ['Why monitor during a load test?', 'Client-side numbers show that it is slow; server metrics show why.'],
  ],
  'Analysing bottlenecks': [
    ['How do you report a performance problem?', 'The load level, which transaction, metric vs SLA, graphs, the server evidence (e.g. DB CPU at 95%), and how to reproduce.'],
    ['What does flat throughput with rising response time mean?', 'The system is saturated: something (CPU, threads, DB connections) has hit its limit.'],
    ['Name common bottlenecks.', 'Slow queries and missing indexes, small connection pools, thread limits, memory leaks, chatty APIs and slow third-party services.'],
  ],
  'Front-end performance': [
    ['What are Core Web Vitals?', 'LCP (loading: largest content painted), INP (responsiveness to input) and CLS (visual stability, layout shifts).'],
    ['Back-end vs front-end performance?', 'Back-end is server response under load; front-end is how fast the page renders and responds in the browser for one user.'],
    ['How do you test front-end performance?', 'Lighthouse or WebPageTest with throttled network and CPU, and real-user data from analytics.'],
  ],
  'Capstone and mock interview': [
    ['Tell me about your performance testing experience.', 'Tools, one project with goals and load model, a bottleneck you found with numbers, and the result after the fix.'],
    ['How do you decide test environment size?', 'As close to production as possible; if smaller, scale results carefully and say so in the report.'],
    ['What questions do you ask before a performance test?', 'Business goals, expected users and peak times, SLAs, environment, test data, and who monitors the servers.'],
  ],
};
