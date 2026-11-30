---
title: "Web Security Testing Checklist for QA (OWASP-based)"
description: "Security checks any tester can run without being a pen tester: auth, sessions, access control, input handling, data exposure."
type: "Checklist"
access: "free"
topic: "Manual"
---

Only test systems you are authorised to test, in a test environment, and tell the team before running anything aggressive.

## Authentication

- [ ] Password rules enforced on the server, not just the browser
- [ ] Account locks or slows down after repeated failed logins
- [ ] Login error does not reveal whether the email exists
- [ ] Forgot-password tokens expire, work once, and are long and random
- [ ] Changing password or email requires the current password
- [ ] Multi-factor authentication cannot be skipped by going straight to the next URL

## Sessions

- [ ] Logout invalidates the session on the server (old cookie no longer works)
- [ ] Session expires after inactivity
- [ ] Session ID changes after login
- [ ] Cookies have `Secure`, `HttpOnly` and `SameSite` flags
- [ ] No session ID or token in the URL

## Access control (most common serious bug)

- [ ] Change IDs in URLs and API calls (`/orders/1041` → `/orders/1042`): you must not see another user's data
- [ ] Normal user cannot open admin pages or call admin APIs directly
- [ ] Hidden or disabled buttons are also blocked on the server
- [ ] Changing `role`, `price` or `userId` in a request body is ignored
- [ ] Files uploaded by one user are not downloadable by others via a guessable URL

## Input handling

- [ ] Script tags in text fields are shown as text, not executed: `<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>`
- [ ] SQL characters do not cause errors: `' OR '1'='1`, `'; --`
- [ ] Uploads: file type checked on the server, size limited, executable files rejected
- [ ] Redirect parameters only allow your own domain (`?next=https://evil.com`)
- [ ] Very large inputs and payloads are rejected cleanly

## Data exposure

- [ ] Passwords, tokens and full card numbers never appear in responses, logs or the page source
- [ ] Error messages show no stack traces, SQL, file paths or server versions
- [ ] API responses do not include extra fields the UI does not need (e.g. password hash, internal notes)
- [ ] Personal data in exports is limited to what is needed
- [ ] HTTPS everywhere; HTTP redirects to HTTPS

## Business logic

- [ ] Prices, discounts and quantities are recalculated on the server
- [ ] Coupons cannot be reused beyond their limit (try parallel requests)
- [ ] Negative quantities or amounts are rejected
- [ ] Steps in a flow cannot be skipped (e.g. jumping to order confirmation without payment)
- [ ] Rate limits on OTP, login, signup and contact forms

## Headers and configuration

- [ ] `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security` present
- [ ] Directory listing disabled; no `.git`, `.env` or backup files reachable
- [ ] CORS does not allow any origin on authenticated APIs
- [ ] Default admin accounts and sample apps removed

## Tools that help

Browser DevTools (network, cookies, storage), Burp Suite Community or OWASP ZAP (intercept and modify requests), securityheaders.com, and the OWASP Top 10 and ASVS for deeper reading.

## Reporting security bugs

Report privately to the team (not in a public channel), include exact requests and responses, impact ("any logged-in user can read all invoices"), and mark severity high until reviewed.
