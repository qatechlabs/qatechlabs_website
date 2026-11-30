---
title: "Mobile App Testing Checklist"
description: "Install, permissions, interruptions, network, battery, gestures, devices and store-readiness checks for Android and iOS apps."
type: "Checklist"
access: "free"
topic: "Manual"
---

## Install and update

- [ ] Fresh install from the store or test channel (TestFlight, Play internal testing)
- [ ] Update from the previous version keeps login and data
- [ ] Uninstall and reinstall behaves as expected
- [ ] App size is reasonable; install works with low storage

## Launch and onboarding

- [ ] Cold start and warm start times are acceptable
- [ ] Splash screen, onboarding and skip flows
- [ ] Deep links and push notification links open the right screen when the app is closed, backgrounded and open

## Permissions

- [ ] Each permission requested only when needed, with a clear reason
- [ ] App works (gracefully degraded) when a permission is denied
- [ ] "Don't ask again" and re-enabling from settings
- [ ] Location: precise vs approximate, background location

## Interruptions

- [ ] Incoming call, SMS, alarm during key flows
- [ ] Switch apps and come back (state preserved)
- [ ] Lock and unlock the screen mid-flow
- [ ] Low battery and battery saver mode
- [ ] Rotation during form entry and video playback
- [ ] Device restart with pending actions

## Network

- [ ] Wi-Fi, 4G/5G, slow 3G (throttled)
- [ ] Airplane mode mid-request: clear message, retry, no data loss
- [ ] Switching between Wi-Fi and mobile data
- [ ] Offline mode and sync when back online
- [ ] Requests time out sensibly, no infinite spinners

## UI and gestures

- [ ] Small and large screens, notches, foldables, tablets
- [ ] Dark mode and large system font sizes
- [ ] Tap, double tap, long press, swipe, pinch, pull-to-refresh
- [ ] Keyboard does not cover inputs; correct keyboard type (email, number)
- [ ] Back button (Android) and swipe-back (iOS) behave as expected

## Data and security

- [ ] Session timeout and re-login
- [ ] Sensitive screens hidden in the app switcher if required
- [ ] No sensitive data in logs or screenshots
- [ ] Biometric login and fallback to PIN or password
- [ ] Certificate pinning or HTTPS-only traffic

## Notifications

- [ ] Received in foreground, background and when killed
- [ ] Content, badge counts and grouping are correct
- [ ] Opt-out works

## Performance

- [ ] Memory does not keep growing during long use
- [ ] No overheating or excessive battery drain
- [ ] Smooth scrolling on long lists and on a low-end device

## Accessibility

- [ ] TalkBack (Android) and VoiceOver (iOS) read every control meaningfully
- [ ] Touch targets at least 44 to 48 px
- [ ] Colour contrast and no colour-only meaning

## Store readiness

- [ ] App name, icon, screenshots and description correct
- [ ] Privacy policy link and data safety / privacy labels accurate
- [ ] Version number and build number incremented
- [ ] Crash reporting enabled and tested

## Device matrix tip

Cover: latest iOS + one older iOS, latest Android + one older Android, one low-end Android, one tablet. Use real devices for gestures and performance; use a cloud device lab (BrowserStack, Sauce Labs, Firebase Test Lab) for breadth.
