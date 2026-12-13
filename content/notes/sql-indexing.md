# Understanding SQL Indexing

An index is a data structure that helps a database find rows without scanning an entire table. It can improve read performance, but it is not free: indexes consume storage and add work to data modification operations.

## A simple example

Assume a `customers` table is frequently queried by `customer_id`:

```sql
CREATE INDEX idx_customers_customer_id
ON customers (customer_id);
```

The database can use this index to locate matching rows more efficiently, depending on the query, table size, statistics, and query planner decisions.

## What to remember

- Index columns that are used frequently in selective filters or joins.
- More indexes are not automatically better.
- Inspect query plans with `EXPLAIN` before and after changing indexes.
- Measure with representative data and workload.

> An index is a performance trade-off, not a decoration.
