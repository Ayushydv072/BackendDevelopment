# Theory — Experiment 14: Relational (PostgreSQL) vs Document (MongoDB) Databases

## Key Differences
- **PostgreSQL:** Relational RDBMS enforcing strict types, `PRIMARY KEY`, `UNIQUE`, `NOT NULL`, ACID transactions, and SQL joins.
- **MongoDB:** Document store using schemaless BSON documents and MongoDB Query Language (`find`, `$set`, `insertMany`).
- **PostgreSQL `JSONB`:** Binary JSON column type supporting containment queries (`@>`), extraction operators (`->`, `->>`), and `GIN` indexing — combining strict relational integrity with document flexibility in one engine.

- **Lab Implementation:** [LAB/Exp14_PostgreSQL_MongoDB](../LAB/Exp14_PostgreSQL_MongoDB/README.md)
