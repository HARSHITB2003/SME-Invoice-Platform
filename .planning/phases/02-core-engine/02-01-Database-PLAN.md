---
wave: 1
depends_on: []
files_modified: ["backend/src/db.ts", "backend/src/schema.sql"]
autonomous: true
requirements_addressed: ["INV-01", "INV-02"]
---

<objective>
Design and implement the relational PostgreSQL Database schema to store users, invoices, and offers.
</objective>

<tasks>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/package.json</read_first>
<action>Create backend/src/schema.sql defining tables for Users, Invoices (with OCR metadata fields), and Offers.</action>
<acceptance_criteria>backend/src/schema.sql exists and contains CREATE TABLE statements for users, invoices, and offers.</acceptance_criteria>
</task>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/src/schema.sql</read_first>
<action>Create backend/src/db.ts with a pg Pool connection utilizing DATABASE_URL.</action>
<acceptance_criteria>backend/src/db.ts exists and exports a query function using pg.Pool.</acceptance_criteria>
</task>
</tasks>
