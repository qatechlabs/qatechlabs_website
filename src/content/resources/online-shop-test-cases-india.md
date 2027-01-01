---
title: "Online Shop Test Cases for India"
description: "31 ready-to-run test cases for an Indian online shop: PIN codes, cash on delivery, coupons, GST invoices, cancellations and returns."
type: "Template"
access: "free"
topic: "Manual"
---

Generic shopping-cart test cases miss the parts that go wrong in India: PIN code delivery, cash on delivery, tax across states and refunds for orders paid in cash. These 31 cases cover them.

[Download the cases as a CSV](/downloads/resources/online-shop-test-cases-india.csv) to open them in Excel or Google Sheets, or import them into your test tool.

**P1** means don't release if it fails. **P2** means fix it soon. **P3** means fix it when you can. For the payment step, use the separate [UPI payment test cases](/resources/upi-payment-test-cases).

## Before you start

- Ask for the business rules in writing: cash limit, return period, coupon terms and delivery areas. Without them, you can't tell a bug from a decision.
- Ask the finance team for three correct sample invoices: same state, another state and mixed tax rates. Test against those, not against your own tax knowledge.
- Prepare two customer accounts, two sellers' states and at least one PIN code you don't serve.
- Use invented names and addresses from the [Indian test data generator](/tools/indian-test-data-generator).

## Product and price

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-01** P1 | Add the last item in stock from two accounts at once | Only one customer can complete the order. |
| **SHOP-02** P1 | Price changes while the item is in a cart | The customer sees the new price before paying. |
| **SHOP-03** P2 | Choose a size or colour that is out of stock | It cannot be added and the page says why. |
| **SHOP-04** P2 | Open a product with a very long name on a small phone | The price and the buy button stay visible. |

## Delivery area

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-05** P1 | Enter a PIN code you deliver to | The page shows delivery and, if offered, cash on delivery. |
| **SHOP-06** P1 | Enter a PIN code you do not deliver to | The customer learns this before entering payment details. |
| **SHOP-07** P2 | Enter a PIN code with five digits, letters or a leading zero | It is refused with a clear message. |
| **SHOP-08** P1 | Change the address after the delivery charge was calculated | Charge, date and payment options are calculated again. |
| **SHOP-09** P2 | Enter an address with a landmark, a slash and a local-language name | It is saved and printed correctly on the label. |

## Cash on delivery

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-10** P1 | Choose cash on delivery below and above your allowed amount | It is offered only within your limit. |
| **SHOP-11** P1 | Place a cash order | The order is confirmed as unpaid and does not appear as money received. |
| **SHOP-12** P1 | Customer refuses the parcel at the door | The order closes as returned, stock comes back and no refund is sent. |
| **SHOP-13** P2 | Customer switches from cash to online payment after ordering | The driver is not asked to collect the money again. |
| **SHOP-14** P2 | Driver collects less than the order amount | The difference is recorded and visible to the finance team. |

## Coupons and totals

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-15** P1 | Apply a valid coupon | Discount, tax and final total are all correct. |
| **SHOP-16** P1 | Remove an item so the cart drops below the coupon minimum | The coupon is removed and the customer is told. |
| **SHOP-17** P1 | Use a one-time coupon from two tabs | Only one order receives the discount. |
| **SHOP-18** P2 | Apply a coupon worth more than the cart | The total never goes below zero. |
| **SHOP-19** P2 | Apply an expired coupon at midnight Indian time | It stops working at the moment your offer terms state. |

## Tax and invoice

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-20** P1 | Ship within the seller's state, then to another state | The invoice shows the tax split your finance team specified for each. |
| **SHOP-21** P1 | Buy items with different tax rates in one order | Each line uses its own rate and the lines add up to the total. |
| **SHOP-22** P2 | Enter a business GSTIN that is wrong | It is refused before the invoice is created. |
| **SHOP-23** P2 | Order with amounts that need rounding | Cart, payment and invoice show the same final total. |

## Order changes and returns

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-24** P1 | Cancel before the parcel is sent | The parcel is stopped, stock returns and a prepaid order is refunded. |
| **SHOP-25** P1 | Cancel at the same moment the warehouse ships it | One clear result is chosen. The order is not both shipped and cancelled. |
| **SHOP-26** P1 | Return one item from an order that used a coupon | The refund follows your written rule for shared discounts. |
| **SHOP-27** P2 | Request a return one day after the return period ends | The request is refused and the policy is shown. |
| **SHOP-28** P2 | Return a cash on delivery order | The customer can choose where the refund goes, and the details are checked. |

## Messages

| Case | Do this | Expect this |
| --- | --- | --- |
| **SHOP-29** P2 | Place one order | The customer gets one confirmation on each channel, with the correct amount. |
| **SHOP-30** P2 | Delivery is delayed | The customer is told before the promised date passes. |
| **SHOP-31** P3 | Open order links from an old message | The link asks for login and then shows the right order. |
## Where to spend your first hour

If you have only one hour, test these four moments. Each one involves two things happening close together, which is where shops often lose money.

1. Two people buy the last item.
2. A customer cancels while the warehouse ships.
3. A coupon is used in two tabs.
4. A cash order is paid online before delivery.

## Interview angle

When an interviewer says "test a shopping site", ask about the rules first: who delivers, whether cash is accepted and how returns work. Then choose the risky moments above. That sounds like someone who has worked on a real shop, not someone reciting a list.
