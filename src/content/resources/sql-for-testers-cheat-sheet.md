---
title: "SQL for Testers Cheat Sheet"
description: "The queries you will actually write as a QA: filtering, joins, aggregates, duplicates, data checks and safe test data setup."
type: "Cheat sheet"
access: "free"
topic: "Database"
---

## Sample tables used below

`customers(id, name, email, city, created_at)` · `orders(id, customer_id, total, status, created_at)` · `order_items(id, order_id, product_id, qty, price)`

## Read and filter

```sql
SELECT * FROM customers WHERE city = 'Hyderabad';
SELECT name, email FROM customers WHERE email LIKE '%@gmail.com';
SELECT * FROM orders WHERE total BETWEEN 1000 AND 5000;
SELECT * FROM orders WHERE status IN ('PAID', 'SHIPPED');
SELECT * FROM customers WHERE email IS NULL;
SELECT * FROM orders ORDER BY created_at DESC LIMIT 10;
SELECT DISTINCT city FROM customers;
```

## Joins

```sql
-- orders with customer names (only matching rows)
SELECT o.id, c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id;

-- customers who never ordered (LEFT JOIN + NULL check)
SELECT c.*
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
```

| Join | Returns |
| --- | --- |
| INNER JOIN | Rows that match in both tables |
| LEFT JOIN | All rows from the left table, matches or NULL from the right |
| RIGHT JOIN | All rows from the right table |
| FULL OUTER JOIN | All rows from both (not in MySQL; use UNION of LEFT and RIGHT) |

## Aggregates

```sql
SELECT status, COUNT(*) AS orders, SUM(total) AS revenue
FROM orders
GROUP BY status
HAVING COUNT(*) > 10;

SELECT customer_id, MAX(total) FROM orders GROUP BY customer_id;
SELECT AVG(total) FROM orders WHERE created_at >= '2026-01-01';
```

## Data quality checks testers run

```sql
-- duplicates
SELECT email, COUNT(*) FROM customers GROUP BY email HAVING COUNT(*) > 1;

-- orphan records (order without a customer)
SELECT o.* FROM orders o LEFT JOIN customers c ON c.id = o.customer_id WHERE c.id IS NULL;

-- order total equals sum of its items
SELECT o.id, o.total, SUM(i.qty * i.price) AS items_total
FROM orders o JOIN order_items i ON i.order_id = o.id
GROUP BY o.id, o.total
HAVING o.total <> SUM(i.qty * i.price);

-- invalid values
SELECT * FROM orders WHERE total < 0 OR status NOT IN ('NEW','PAID','SHIPPED','CANCELLED');
```

## Interview favourites

```sql
-- second highest order total
SELECT MAX(total) FROM orders WHERE total < (SELECT MAX(total) FROM orders);

-- Nth highest with a window function
SELECT total FROM (
  SELECT total, DENSE_RANK() OVER (ORDER BY total DESC) AS rnk FROM orders
) t WHERE rnk = 3;

-- top customer per city
SELECT * FROM (
  SELECT c.city, c.name, SUM(o.total) AS spent,
         ROW_NUMBER() OVER (PARTITION BY c.city ORDER BY SUM(o.total) DESC) AS rn
  FROM customers c JOIN orders o ON o.customer_id = c.id
  GROUP BY c.city, c.name
) t WHERE rn = 1;
```

## Create and clean test data safely

```sql
BEGIN;
INSERT INTO customers (name, email, city) VALUES ('QA Test', 'qa+001@test.com', 'Pune');
UPDATE orders SET status = 'CANCELLED' WHERE id = 1042;
-- check the result, then
ROLLBACK;   -- or COMMIT when you mean it
```

Rules: always run `SELECT` with the same `WHERE` before an `UPDATE` or `DELETE`, never run them without `WHERE`, and tag test data (e.g. `qa+` emails) so it is easy to clean up.

## MySQL vs PostgreSQL quick differences

| Task | MySQL | PostgreSQL |
| --- | --- | --- |
| Limit rows | `LIMIT 10` | `LIMIT 10` |
| Current time | `NOW()` | `NOW()` |
| Case-insensitive match | `LIKE` (default collation) | `ILIKE` |
| String concat | `CONCAT(a, b)` | `a \|\| b` or `CONCAT` |
| Auto ID | `AUTO_INCREMENT` | `SERIAL` / `GENERATED AS IDENTITY` |
