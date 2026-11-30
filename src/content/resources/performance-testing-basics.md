---
title: "Performance Testing Basics: Load, Stress, Soak (JMeter and k6)"
description: "Test types, the metrics that matter, how to read percentiles, a k6 script and a JMeter plan outline, and a bottleneck checklist."
type: "Guide"
access: "free"
topic: "Performance"
---

## Test types

| Type | Question it answers | Shape |
| --- | --- | --- |
| Smoke | Does the script work at all? | 1 to 5 users, a few minutes |
| Load | Does it meet targets at expected traffic? | Ramp to expected peak, hold 30 to 60 min |
| Stress | Where does it break and how? | Keep increasing beyond peak |
| Spike | Can it survive a sudden burst? | Jump from low to very high instantly |
| Soak / endurance | Does it degrade over time (memory leaks)? | Normal load for hours |
| Scalability | Does adding servers add capacity? | Repeat load at different sizes |

## Metrics that matter

| Metric | Meaning |
| --- | --- |
| Response time p50 / p90 / p95 / p99 | 95% of requests were faster than the p95 value |
| Throughput | Requests (or transactions) per second |
| Error rate | % of failed requests |
| Concurrent users / VUs | Simulated users active at once |
| Apdex | User satisfaction score from response times |
| Server side | CPU, memory, DB connections, GC pauses, queue depth |

**Why percentiles, not averages:** an average of 300 ms can hide 5% of users waiting 6 seconds. Agree targets like "p95 under 800 ms at 200 RPS with under 1% errors".

## k6 example

```js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 50 },   // ramp up
    { duration: '10m', target: 50 },  // hold
    { duration: '2m', target: 0 },    // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const res = http.get(`${__ENV.BASE_URL}/api/products`);
  check(res, { 'status 200': (r) => r.status === 200 });
  sleep(1); // think time
}
```

Run: `k6 run -e BASE_URL=https://staging.example.com load.js`. The build fails if thresholds fail, which makes it CI friendly.

## JMeter test plan outline

```text
Test Plan
 └─ Thread Group (users, ramp-up, loop or duration)
     ├─ HTTP Request Defaults (protocol, host)
     ├─ HTTP Cookie Manager, HTTP Header Manager
     ├─ CSV Data Set Config (users.csv)
     ├─ Login (HTTP Request) + JSON Extractor (token)
     ├─ Browse products (HTTP Request)
     ├─ Add to cart (HTTP Request)
     ├─ Constant / Uniform Random Timer (think time)
     ├─ Response Assertion / Duration Assertion
     └─ Listeners only while debugging (View Results Tree)
```

Run in non-GUI mode for real tests: `jmeter -n -t plan.jmx -l results.jtl -e -o report/`.

**Correlation:** capture dynamic values (tokens, session IDs, CSRF) from one response with an extractor and pass them into the next request. Most failing JMeter scripts are missing correlation.

## Planning checklist

- [ ] Business goals translated into numbers (users, RPS, response targets)
- [ ] Realistic user journeys and mix (e.g. 70% browse, 20% search, 10% buy)
- [ ] Production-like environment and data volume
- [ ] Think time and pacing included
- [ ] Monitoring on servers, database and dependencies during the test
- [ ] Baseline run before changes, comparison after

## Finding the bottleneck

1. Response times rise while CPU is low: look at the database, locks, connection pools, external calls.
2. CPU near 100%: profile the code, caching, inefficient loops or serialization.
3. Memory rising steadily in a soak test: leak; check heap dumps.
4. Errors start at a fixed user count: thread pool, connection or rate limits.
5. Only one endpoint is slow: missing index, N+1 queries, large payloads.

## Reporting results

Include the goal, test setup, load profile, results versus targets (table and graph of p95 and throughput over time), errors, bottlenecks found and recommendations.
