/** Interview questions with model answers, keyed by day title in src/data/curriculum.ts. */
import type { QA } from './types';
export const interview: Record<string, QA[]> = {
  'Databases for testers': [
    ['Why should a tester know SQL?', 'To verify that UI and API actions saved the right data, prepare and clean test data, and investigate bugs at the source.'],
    ['What is a relational database?', 'Data stored in tables of rows and columns, linked by keys, queried with SQL. Examples: MySQL, PostgreSQL, Oracle, SQL Server.'],
    ['SQL vs NoSQL?', 'SQL databases use fixed schemas and tables with relations. NoSQL (MongoDB, Redis) use flexible documents or key-value data, chosen for scale or flexibility.'],
  ],
  'SELECT, WHERE, ORDER BY': [
    ['WHERE vs HAVING?', 'WHERE filters rows before grouping. HAVING filters groups after GROUP BY, so it can use aggregates like COUNT(*) > 5.'],
    ['How do you find names starting with "A"?', "SELECT * FROM customers WHERE name LIKE 'A%';"],
    ['How do you get the 5 most recent orders?', 'SELECT * FROM orders ORDER BY created_at DESC LIMIT 5;'],
  ],
  'Functions and GROUP BY': [
    ['Write a query for total sales per city.', 'SELECT city, SUM(amount) AS total FROM orders GROUP BY city;'],
    ['COUNT(*) vs COUNT(column)?', 'COUNT(*) counts all rows. COUNT(column) counts rows where that column is not NULL.'],
    ['Find cities with more than 100 orders.', 'SELECT city, COUNT(*) FROM orders GROUP BY city HAVING COUNT(*) > 100;'],
  ],
  'JOINs (1)': [
    ['INNER vs LEFT JOIN?', 'INNER JOIN returns only matching rows in both tables. LEFT JOIN returns all rows from the left table, with NULLs where there is no match.'],
    ['How do you list orders with customer names?', 'SELECT o.id, c.name FROM orders o JOIN customers c ON o.customer_id = c.id;'],
    ['What is a foreign key?', 'A column that refers to the primary key of another table, keeping relationships valid.'],
  ],
  'JOINs (2) and subqueries': [
    ['Find customers who never ordered.', 'SELECT c.* FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;'],
    ['What is a self join?', 'Joining a table to itself, e.g. employees to their managers in the same employees table.'],
    ['Subquery vs JOIN?', 'Both can answer the same question. JOINs are often faster and clearer for combining columns; subqueries suit filters like IN or EXISTS.'],
  ],
  'Classic interview queries': [
    ['Find the second highest salary.', 'SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees); or use DENSE_RANK() = 2.'],
    ['Find duplicate emails.', 'SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;'],
    ['Top 3 salaries per department?', 'Use a window function: DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) and keep rank <= 3.'],
  ],
  'INSERT, UPDATE, DELETE and transactions': [
    ['DELETE vs TRUNCATE vs DROP?', 'DELETE removes chosen rows and can be rolled back. TRUNCATE removes all rows quickly. DROP removes the whole table and its structure.'],
    ['What is a transaction?', 'A group of statements that succeed or fail together, ended with COMMIT or undone with ROLLBACK. Properties: ACID.'],
    ['How do you avoid damaging data with UPDATE?', 'Always run the same WHERE as a SELECT first, use a transaction, and work on a test database.'],
  ],
  'Keys, constraints and normalisation': [
    ['Primary key vs unique key?', 'Both enforce uniqueness. A table has one primary key and it cannot be NULL; it can have several unique keys, which may allow NULL.'],
    ['What is normalisation?', 'Organising tables to reduce duplicate data, e.g. storing customers once and referencing them by id from orders.'],
    ['How do constraints help testers?', 'They define rules to test: try duplicates, NULLs and invalid references and check the app handles the errors well.'],
  ],
  'Indexes, views and stored procedures': [
    ['What is an index and when does it hurt?', 'A structure that speeds up lookups on columns. Too many indexes slow down inserts and updates and use storage.'],
    ['What is a view?', 'A saved query that behaves like a virtual table, used to simplify complex joins or limit access.'],
    ['How would you test a stored procedure?', 'Call it with valid, invalid and boundary inputs, check returned results and the data it changes, and check error handling.'],
  ],
  'Database testing in practice': [
    ['How do you verify an order was saved correctly?', 'Query the orders and order_items tables for that order id and compare totals, status, items, customer and timestamps with what the UI showed.'],
    ['What is data migration testing?', 'Checking data moved to a new schema or system is complete and correct: row counts, sample comparisons, and rules like no orphaned records.'],
    ['What do you check in database testing?', 'Data integrity, constraints, correct CRUD from the app, transactions and rollbacks, migrations, and performance of key queries.'],
  ],
  'SQL from automation code': [
    ['How do you connect to a database from a test?', 'Use a driver (JDBC in Java, mysql2 or pg in Node) with a connection string from config, run the query and assert on the result.'],
    ['Where do you keep database credentials?', 'In environment variables or CI secrets, never in the code repository.'],
    ['When should automation check the database?', 'When the UI or API cannot show the full effect, like audit records or calculated fields, or to set up and clean data quickly.'],
  ],
  'Project and mock interview': [
    ['Write a query: customers who ordered more than twice last month.', 'SELECT customer_id, COUNT(*) FROM orders WHERE created_at >= DATE_FORMAT(CURDATE() - INTERVAL 1 MONTH, \'%Y-%m-01\') AND created_at < DATE_FORMAT(CURDATE(), \'%Y-%m-01\') GROUP BY customer_id HAVING COUNT(*) > 2;'],
    ['UNION vs UNION ALL?', 'UNION removes duplicate rows; UNION ALL keeps them and is faster.'],
    ['Tell me about a bug you found with SQL.', 'STAR answer, e.g. the UI showed an order as paid while the payments table had no record, found by a reconciliation query.'],
  ],
};
