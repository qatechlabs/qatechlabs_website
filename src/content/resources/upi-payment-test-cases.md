---
title: "UPI Payment Test Cases"
description: "30 ready-to-run test cases for UPI payments: failures, late confirmations, double payments, security, refunds and daily matching."
type: "Template"
access: "free"
topic: "Manual"
---

Most payment bugs don't appear when a payment works. They appear when money leaves the account and your system isn't sure what happened. These 30 cases spend most of their time there.

[Download the cases as a CSV](/downloads/resources/upi-payment-test-cases.csv) to open them in Excel or Google Sheets, or import them into your test tool.

**P1** means don't release if it fails. **P2** means fix it soon. **P3** means fix it when you can. Change the priorities to suit your product.

## Before you start

- Use your payment provider's test mode, never real money. Razorpay, for example, has [test UPI IDs](https://razorpay.com/docs/payments/payments/test-upi-details/) for a successful and a failed payment.
- Agree the order states with your developers: unpaid, pending, paid, failed, refund in progress and refunded.
- Get read access to the orders table and the payment log. The screen alone can't prove that a payment is right.
- Use invented customers. Our [UPI and bank test data generator](/tools/upi-ifsc-test-data-generator) can make them.

## Starting the payment

| Case | Do this | Expect this |
| --- | --- | --- |
| **UPI-01** P1 | Pay with a UPI app on the same phone | The app opens with the correct payee name and amount. The amount cannot be changed. |
| **UPI-02** P1 | Scan the QR code on a desktop page with a phone | The QR shows the same order and amount. The desktop page updates by itself after payment. |
| **UPI-03** P2 | Open checkout on a phone with no UPI app installed | Another way to pay is offered. The customer is not left on a dead button. |
| **UPI-04** P2 | Enter a UPI ID that is badly formed, such as name@ or name bank | A clear message appears before any payment request is sent. |
| **UPI-05** P2 | Let the QR code or payment request expire, then try to pay | The old request is refused. The customer can start again without losing the cart. |
| **UPI-06** P3 | Order total has paise, such as ₹499.50 | The same amount appears on the page, in the UPI app, on the receipt and in the database. |

## When payment fails

| Case | Do this | Expect this |
| --- | --- | --- |
| **UPI-07** P1 | Customer enters the wrong UPI PIN | The order stays unpaid. The customer can retry the same order. |
| **UPI-08** P1 | Customer cancels inside the UPI app | The page says the payment was cancelled, not that the site is broken. |
| **UPI-09** P1 | Account has too little money | The order stays unpaid and stock is not permanently held. |
| **UPI-10** P2 | Bank or UPI service is down | The message says the payment could not be completed and suggests another method. |
| **UPI-11** P2 | Amount is above the customer's allowed limit | The failure reason is understandable and the order stays unpaid. |

## When nobody knows yet

| Case | Do this | Expect this |
| --- | --- | --- |
| **UPI-12** P1 | Money is debited but the confirmation is late | The order shows as pending, not failed. The customer is told not to pay again. |
| **UPI-13** P1 | Customer closes the browser after approving in the UPI app | The order still becomes paid, because the server confirms it without the browser. |
| **UPI-14** P1 | Phone loses its network just after the PIN is entered | On return, the page asks the server for the real status before offering a retry. |
| **UPI-15** P1 | A payment marked failed is later confirmed as successful | The order is fulfilled or refunded by a clear rule. The money is never ignored. |
| **UPI-16** P2 | Payment stays pending past your waiting period | The order moves to a defined state and someone is alerted. |

## Paying twice

| Case | Do this | Expect this |
| --- | --- | --- |
| **UPI-17** P1 | Customer taps Pay twice quickly | Only one paid order exists. |
| **UPI-18** P1 | Customer pays the same order from two tabs | One payment is kept. The extra one is refunded or flagged. |
| **UPI-19** P1 | The same payment confirmation reaches your server twice | The order is updated once, with one email and one stock change. |
| **UPI-20** P2 | Payment confirmations arrive in the wrong order | A paid order never goes back to pending. |

## Trust and security

| Case | Do this | Expect this |
| --- | --- | --- |
| **UPI-21** P1 | Change the amount in the browser before paying | The server uses its own price and refuses the changed amount. |
| **UPI-22** P1 | Send a fake success message to the confirmation address | It is rejected because the signature does not match. |
| **UPI-23** P1 | Reuse a successful payment reference on another order | The second order stays unpaid. |
| **UPI-24** P2 | Open another customer's receipt by changing the order number | Access is refused. |
| **UPI-25** P2 | Search the logs after a payment | No UPI PIN, secret key or full customer record appears. |

## Refunds and records

| Case | Do this | Expect this |
| --- | --- | --- |
| **UPI-26** P1 | Refund the full amount | The refund goes to the original account and the order shows its real refund status. |
| **UPI-27** P1 | Refund part of the amount, then try to refund more than the rest | The part refund works. The extra refund is refused. |
| **UPI-28** P2 | Refund is started but the bank has not completed it | The customer sees refund in progress, with a reference number. |
| **UPI-29** P1 | Compare one day's orders with the payment provider's report | Every rupee matches, or each difference has a reason. |
| **UPI-30** P2 | Pay at 11:59 PM and confirm after midnight | The payment appears on the correct day in Indian time, in every report. |
## The rule to know in India

On 24 December 2026, the Reserve Bank of India issued new customer protection directions for digital payments. As [reported by Business Standard](https://www.business-standard.com/finance/news/new-rbi-rules-100-daily-compensation-delayed-digital-payment-reversals-126122500111_1.html):

| Failed UPI payment | Automatic reversal due |
| --- | --- |
| To a person who was not credited | By the day after the transaction |
| To a merchant who got no confirmation | Within five days of the transaction |

Late reversals earn the customer ₹100 for each day of delay. Your app doesn't control the bank's reversal, but its messages shouldn't promise something different. Ask your payments or legal team for the exact rule that applies to your product.

## Interview angle

"How would you test a UPI payment?" is a common question for payment projects. Don't list only valid and invalid UPI IDs. Start with this: "The hardest case is when the customer is debited and our server doesn't know yet." Then explain pending status, repeated confirmations and daily matching.
