---
title: "Challenge: The sales report does not match the database"
description: "The dashboard says ₹4,82,300 in sales for October; your SQL says ₹5,10,900. Find the three classic causes of report mismatches and write the queries that prove it."
type: "Challenge"
access: "free"
topic: "Database"
level: "Intermediate"
---

## The problem

Product says the October sales total on the admin dashboard looks wrong. The dashboard shows **₹4,82,300**. You write this query and get **₹5,10,900**:

```sql
SELECT SUM(o.amount)
FROM orders o
JOIN order_items i ON i.order_id = o.id
WHERE o.created_at BETWEEN '2026-10-01' AND '2026-10-31';
```

Tables: `orders(id, user_id, amount, status, created_at)` with `created_at` stored in UTC, and `order_items(id, order_id, product_id, qty, price)`.

## Your task

Find what is wrong (it may be your query, the dashboard, or both) and write queries that prove each cause.

## Hints

- What happens to `o.amount` when an order has three items?
- What does `BETWEEN '2026-10-01' AND '2026-10-31'` do with an order at 31 October, 18:00?
- Should cancelled orders count as sales?
- The business runs on India time (IST, UTC+5:30).

## Solution

**Cause 1: the JOIN duplicates rows (your query).** Each order appears once per item, so an order with 3 items has its `amount` summed 3 times. Prove it:

```sql
SELECT o.id, o.amount, COUNT(*) AS rows_after_join
FROM orders o JOIN order_items i ON i.order_id = o.id
GROUP BY o.id, o.amount
HAVING COUNT(*) > 1;
```

Fix: you do not need `order_items` for an order total. Drop the join.

**Cause 2: the date range cuts off the last day.** `BETWEEN ... AND '2026-10-31'` means up to `2026-10-31 00:00:00`, so almost all of 31 October is excluded. Use a half-open range:

```sql
WHERE o.created_at >= '2026-10-01' AND o.created_at < '2026-11-01'
```

**Cause 3: time zone.** Dates are stored in UTC but the business reports in IST. October in IST is from `2026-09-30 18:30 UTC` to `2026-10-31 18:30 UTC`:

```sql
WHERE o.created_at >= '2026-09-30 18:30:00' AND o.created_at < '2026-10-31 18:30:00'
```

**Cause 4: business rules.** Ask what counts as a sale. Usually cancelled and failed orders are excluded:

```sql
SELECT SUM(o.amount) AS october_sales_ist
FROM orders o
WHERE o.status IN ('PAID', 'SHIPPED', 'DELIVERED')
  AND o.created_at >= '2026-09-30 18:30:00'
  AND o.created_at <  '2026-10-31 18:30:00';
```

Now compare with the dashboard. If they still differ, list the orders that one side counts and the other does not, and check the dashboard's own query for the same mistakes.

**Also check for NULLs.** `SUM` ignores NULL amounts, and `COUNT(amount)` skips them while `COUNT(*)` does not. A NULL amount on a paid order is a data bug worth reporting on its own.

## Interview angle

For database testing questions, mention: join fan-out (duplicates), date boundaries and time zones, NULL handling, and agreeing on business rules **before** comparing numbers. Then show how you would prove each one with a query, as above.
