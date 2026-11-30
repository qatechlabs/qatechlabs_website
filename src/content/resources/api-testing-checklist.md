---
title: "API Testing Checklist"
description: "60+ checks across functionality, validation, auth, errors, pagination, performance and security. Use it on every endpoint."
type: "Checklist"
access: "free"
topic: "API"
---

## Before you start

- [ ] You have the API contract (Swagger/OpenAPI, Postman collection or docs)
- [ ] You know the environments, base URLs and how to get test credentials
- [ ] You know which data is safe to create and delete
- [ ] You know the expected response time for each endpoint

## Functional

- [ ] Correct status code for the happy path (200, 201, 204)
- [ ] Response body matches the contract: field names, types, nesting
- [ ] Created resources can be read back (POST then GET)
- [ ] Updates are persisted (PUT/PATCH then GET)
- [ ] Deleted resources return 404 afterwards
- [ ] PUT replaces the whole resource, PATCH changes only sent fields
- [ ] Default values are applied when optional fields are missing
- [ ] Calculated fields are correct (totals, tax, dates, counts)
- [ ] Data is saved correctly in the database, not just echoed back

## Input validation

- [ ] Missing required fields return 400 with a clear message
- [ ] Wrong data types (string for number, number for boolean)
- [ ] Boundary values: min, max, min-1, max+1, zero, negative
- [ ] Empty strings, whitespace only, very long strings
- [ ] Special characters, emoji and non-English text
- [ ] Invalid formats: email, phone, date, UUID
- [ ] Extra unknown fields are ignored or rejected as documented
- [ ] Null values for optional and required fields
- [ ] Malformed JSON body returns 400, not 500
- [ ] Wrong `Content-Type` header returns 415 or 400

## Headers

- [ ] `Content-Type` of the response is correct
- [ ] Caching headers are correct for sensitive data (`no-store`)
- [ ] CORS headers only allow expected origins
- [ ] Correlation or request IDs are present if the team uses them

## Authentication and authorization

- [ ] No token returns 401
- [ ] Expired or tampered token returns 401
- [ ] Valid token without permission returns 403
- [ ] User A cannot read, update or delete user B's data (change the ID in the URL)
- [ ] Admin-only endpoints reject normal users
- [ ] Tokens are not accepted in the URL query string
- [ ] Logout or token revoke actually invalidates the token

## Error handling

- [ ] Non-existent resource returns 404
- [ ] Wrong HTTP method returns 405
- [ ] Duplicate create returns 409 where uniqueness matters
- [ ] Errors have a consistent body (code, message, field)
- [ ] No stack traces, SQL or internal hostnames in error responses
- [ ] Dependent service down returns a clean 5xx, not a hang

## Lists, search and pagination

- [ ] First, middle and last page
- [ ] Page size limits enforced (e.g. max 100)
- [ ] Page beyond the last returns an empty list, not an error
- [ ] Sorting ascending and descending on each sortable field
- [ ] Filters combine correctly and handle no results
- [ ] Total count matches the data

## Idempotency and concurrency

- [ ] Repeating a GET, PUT or DELETE gives the same result
- [ ] Repeating a POST with an idempotency key does not create duplicates
- [ ] Two simultaneous updates do not corrupt data
- [ ] Payment or order endpoints cannot be double-submitted

## Performance

- [ ] Response time within the agreed limit for typical data
- [ ] Large payloads and large result sets still respond in time
- [ ] Rate limiting returns 429 with a `Retry-After` header

## Security basics

- [ ] SQL injection strings in parameters are handled safely (`' OR 1=1 --`)
- [ ] Script tags in text fields are not executed when displayed
- [ ] Sensitive fields (passwords, tokens, card numbers) never appear in responses
- [ ] HTTPS only, HTTP redirects or is refused
- [ ] Mass assignment: sending `"role": "admin"` does not change the role

## Automation-ready

- [ ] Each test creates and cleans up its own data
- [ ] Assertions cover status, schema and key values
- [ ] Environment and secrets come from config, never hard-coded
- [ ] Tests run in CI on every change
