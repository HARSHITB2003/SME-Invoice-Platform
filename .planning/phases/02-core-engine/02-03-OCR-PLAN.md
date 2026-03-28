---
wave: 2
depends_on: ["02-01-Database-PLAN.md"]
files_modified: ["backend/src/ocr.ts", "backend/src/server.ts"]
autonomous: true
requirements_addressed: ["INV-02"]
---

<objective>
Develop the OCR Extraction pipeline stub and update the Express server to handle incoming file uploads.
</objective>

<tasks>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/src/server.ts</read_first>
<action>Create backend/src/ocr.ts that exports a mock extractInvoiceData function returning JSON (Amount, Buyer, Due Date).</action>
<acceptance_criteria>backend/src/ocr.ts exists and returns a standardized JSON object.</acceptance_criteria>
</task>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/src/ocr.ts</read_first>
<action>Update backend/src/server.ts POST /invoices/upload route to process the upload and call extractInvoiceData.</action>
<acceptance_criteria>backend/src/server.ts POST /invoices/upload contains logic to invoke the OCR pipeline and return JSON.</acceptance_criteria>
</task>
</tasks>
