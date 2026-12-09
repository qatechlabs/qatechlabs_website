---
title: "How to Write a Bug Report Developers Fix the Same Day"
description: "Seven parts every bug report needs, with a before and after example you can copy."
pubDate: 2026-12-09
topic: "Manual Testing"
readingTime: "4 min read"
---

A bug report is a request for someone else's time. The easier you make it to reproduce, the sooner it gets fixed. Use these seven parts every time.

1. **A title that states the failure.** "Coupon SAVE10 applies twice after a page refresh" beats "Coupon issue".
2. **Environment.** Build number, browser and version, device, and the test account you used.
3. **Numbered steps.** One action per step, starting from a known state such as "logged in with an empty cart".
4. **Expected result.** Quote the requirement or acceptance criterion if there is one.
5. **Actual result.** What you saw, with exact values: "Total shows ₹810, expected ₹900".
6. **Evidence.** A screenshot or short recording, plus the failing network call from DevTools when the bug is in the data.
7. **Severity and how often.** "High, 5 out of 5 attempts" tells the team more than "urgent".

**Before:** "Checkout is broken, please check."

**After:** "Coupon SAVE10 applies twice after refresh. Build 3.2, Chrome 131. Steps: add any item, apply SAVE10, refresh the cart page, apply SAVE10 again. Expected: second attempt rejected, total ₹900. Actual: discount applied twice, total ₹810. 5 of 5 attempts. Recording and the `POST /cart/coupon` response attached."

Two habits make the difference. First, reproduce the bug a second time before you file it, and write the steps while you do. Second, report one bug per ticket. A ticket with three problems gets closed when the first one is fixed.
