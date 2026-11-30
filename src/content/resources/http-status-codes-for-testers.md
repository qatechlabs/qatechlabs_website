---
title: "HTTP Methods and Status Codes for Testers"
description: "What every method and common status code means, what to expect in tests, and which codes signal a bug."
type: "Cheat sheet"
access: "free"
topic: "API"
---

## HTTP methods

| Method | Purpose | Body | Safe | Idempotent | Typical success |
| --- | --- | --- | --- | --- | --- |
| GET | Read | No | Yes | Yes | 200 |
| POST | Create or action | Yes | No | No | 201 (create), 200 |
| PUT | Replace whole resource | Yes | No | Yes | 200, 204 |
| PATCH | Update some fields | Yes | No | Not guaranteed | 200, 204 |
| DELETE | Remove | Usually no | No | Yes | 204, 200 |
| HEAD | Headers only | No | Yes | Yes | 200 |
| OPTIONS | Allowed methods, CORS preflight | No | Yes | Yes | 204, 200 |

**Idempotent** means calling it once or ten times leaves the server in the same state. Test this.

## 2xx success

| Code | Meaning | Tester notes |
| --- | --- | --- |
| 200 OK | Request worked, body returned | Check the body, not just the code |
| 201 Created | New resource created | Expect a `Location` header or the new ID |
| 202 Accepted | Queued for later processing | Poll the status endpoint |
| 204 No Content | Worked, no body | A body here is a bug |

## 3xx redirects

| Code | Meaning |
| --- | --- |
| 301 / 308 | Moved permanently (308 keeps the method) |
| 302 / 307 | Temporary redirect (307 keeps the method) |
| 304 Not Modified | Cached copy is still valid |

## 4xx client errors

| Code | Meaning | Test it by |
| --- | --- | --- |
| 400 Bad Request | Invalid input | Missing fields, wrong types, malformed JSON |
| 401 Unauthorized | Not authenticated | No token, expired or tampered token |
| 403 Forbidden | Authenticated but not allowed | Normal user on an admin endpoint, other user's data |
| 404 Not Found | Resource does not exist | Wrong ID, deleted resource |
| 405 Method Not Allowed | Method not supported | DELETE on a read-only endpoint |
| 406 Not Acceptable | Cannot produce the requested format | `Accept: application/xml` on a JSON-only API |
| 409 Conflict | State conflict | Duplicate email, editing a stale version |
| 413 Payload Too Large | Body too big | Huge file upload |
| 415 Unsupported Media Type | Wrong `Content-Type` | Send `text/plain` to a JSON endpoint |
| 422 Unprocessable Entity | Valid JSON, invalid business data | End date before start date |
| 429 Too Many Requests | Rate limited | Burst of requests; expect `Retry-After` |

## 5xx server errors

| Code | Meaning |
| --- | --- |
| 500 Internal Server Error | Unhandled error on the server |
| 502 Bad Gateway | Upstream service gave a bad response |
| 503 Service Unavailable | Down or overloaded |
| 504 Gateway Timeout | Upstream took too long |

## Which codes are bugs?

- **Any 500 caused by user input is a bug.** Bad input should give a 4xx with a helpful message.
- A 200 with `{"error": "..."}` in the body is a design bug: the code should reflect the failure.
- 401 vs 403 mixed up: report it, clients depend on the difference.
- 404 for a resource the user is not allowed to see can be intentional (hiding existence). Check with the team.
- Stack traces or SQL in error bodies are security bugs.

## Headers worth checking

| Header | Why |
| --- | --- |
| `Content-Type` | Matches the body |
| `Location` | Points to the newly created resource |
| `Cache-Control` | `no-store` on personal data |
| `Retry-After` | Present with 429 and 503 |
| `Access-Control-Allow-Origin` | Not `*` on authenticated APIs |
| `Strict-Transport-Security` | HTTPS enforced |
