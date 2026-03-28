---
wave: 1
depends_on: []
files_modified: ["backend/src/aiScoring.ts", "backend/src/server.ts"]
autonomous: true
requirements_addressed: ["FIN-01"]
---

<objective>
Develop the AI risk-scoring module that utilizes OpenAI APIs to evaluate buyer credibility and dynamically generate invoice financing offers.
</objective>

<tasks>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/src/ocr.ts</read_first>
<action>Create backend/src/aiScoring.ts exporting a function generateAI_Offer(extractedData) returning Risk Score, Fee %, and Payout Amount.</action>
<acceptance_criteria>backend/src/aiScoring.ts exists and implements an OpenAI wrapper returning structured financing metrics.</acceptance_criteria>
</task>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/src/server.ts</read_first>
<action>Update server.ts to implement POST /invoices/:id/score linking the AI offer generation logic.</action>
<acceptance_criteria>server.ts contains POST /invoices/:id/score which invokes generateAI_Offer.</acceptance_criteria>
</task>
</tasks>
