---
title: "Release Readiness and Regression Checklist"
description: "What to check before you say 'QA sign-off': build, smoke, regression, data, cross-browser, monitoring and rollback."
type: "Checklist"
access: "free"
topic: "Manual"
---

## Build and environment

- [ ] The build under test is the exact build going to production (version / commit noted)
- [ ] Release notes list every story and bug fix included
- [ ] Configuration and feature flags match production
- [ ] Database migrations ran cleanly on staging with production-like data
- [ ] Third-party integrations (payments, SMS, email) point to the right mode

## Smoke (first 30 minutes)

- [ ] App loads, no console errors on key pages
- [ ] Sign up, login, logout, forgot password
- [ ] Search and main navigation
- [ ] Core business flow end to end (e.g. add to cart, pay, order confirmation)
- [ ] Emails and notifications arrive

## New features

- [ ] All acceptance criteria verified
- [ ] Negative and edge cases tested
- [ ] Permissions: each role sees only what it should
- [ ] Empty, loading and error states look right
- [ ] Analytics events fire correctly

## Regression

- [ ] Automated regression suite green on this build (link the report)
- [ ] Manual regression of areas touched by this release
- [ ] Previously fixed critical bugs re-checked
- [ ] Integrations that share code with the changed area

## Data

- [ ] Existing user data displays correctly after migration
- [ ] Reports and totals reconcile with the database
- [ ] No test data left in production-bound seed scripts

## Compatibility

- [ ] Latest Chrome, Edge, Firefox, Safari
- [ ] One Android and one iPhone, portrait and landscape
- [ ] Small laptop (1366 px) and large screen
- [ ] Slow 3G throttling on the key flow

## Non-functional

- [ ] Page load and key API response times within targets
- [ ] Basic accessibility: keyboard navigation, focus visible, labels, contrast
- [ ] Security basics: HTTPS, no secrets in the front end, auth on new endpoints

## Go-live readiness

- [ ] Open bugs reviewed: none Critical or Major, Minor ones accepted by the product owner
- [ ] Rollback plan exists and has been tried at least once
- [ ] Monitoring and alerts cover new features
- [ ] Support team briefed on changes and known issues
- [ ] Post-release smoke test owner and time agreed

## After release

- [ ] Production smoke test passed
- [ ] Error rates and logs normal for the first hour
- [ ] Test summary report shared (scope, results, open bugs, risks accepted)
