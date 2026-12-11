---
title: "Seven SQL Queries Every Tester Should Know"
description: "The queries that let you check what the screen is hiding, from simple filters to finding duplicates and orphan rows."
pubDate: 2026-12-08
topic: "Database"
readingTime: "5 min read"
---

The screen shows what the application wants you to see. The database shows what actually happened. These seven queries cover most day-to-day checks.

1. **Find the record you just created.** `SELECT * FROM orders WHERE id = 214;` Confirm every column, not only the ones on screen.
2. **Filter and sort.** `SELECT id, status, total FROM orders WHERE status = 'FAILED' ORDER BY created_at DESC;`
3. **Count by group.** `SELECT status, COUNT(*) FROM orders GROUP BY status;` Compare the counts with the dashboard.
4. **Join two tables.** `SELECT o.id, c.email FROM orders o JOIN customers c ON c.id = o.customer_id;` Use it to check that an order belongs to the right customer.
5. **Find duplicates.** `SELECT email, COUNT(*) FROM customers GROUP BY email HAVING COUNT(*) > 1;` A classic source of login bugs.
6. **Find orphan rows.** `SELECT o.id FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;` Orders with no customer should not exist.
7. **Check a total.** `SELECT SUM(price * qty) FROM order_items WHERE order_id = 214;` Compare it with the total stored on the order.

A few rules keep you safe. Use `SELECT` only, unless your team has agreed that testers may change data. Add `LIMIT 50` when you explore a large table. And never copy real customer data out of a database: if your test environment holds production data, ask for it to be masked first.

Start with queries 1 to 3 on your current project this week. Once those feel easy, joins and the duplicate check are a small step.
