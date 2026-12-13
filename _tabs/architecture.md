---
title: Architecture
icon: fas fa-sitemap
order: 7
---
# Architecture

This section contains system diagrams, architecture decision records (ADRs), and engineering trade-offs.

## Basobox architecture principles
- **Small components:** keep responsibilities clear and testable.
- **Explicit data contracts:** validate data at system boundaries.
- **Reliable pipelines:** design for retries, idempotency, and observable failures.
- **SQL-first data work:** use the database deliberately rather than treating it as passive storage.
- **Automation with boundaries:** choose Python, SQL, n8n, or an orchestrator based on the problem.

Architecture diagrams will be published alongside implemented projects, not as claims about systems that do not yet exist.
