---
wave: 2
depends_on: ["03-01-AI-Scoring-PLAN.md"]
files_modified: ["backend/src/blockchain.ts", "backend/src/server.ts"]
autonomous: true
requirements_addressed: ["FIN-02", "FIN-03"]
---

<objective>
Integrate Ethers.js to log accepted invoices as immutable cryptographic records on the Polygon Testnet.
</objective>

<tasks>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/package.json</read_first>
<action>Create backend/src/blockchain.ts exporting logToPolygon(invoiceId, offerDetails) using ethers.js to generate and return a transaction hash.</action>
<acceptance_criteria>backend/src/blockchain.ts exists with Ethers.js contract invocation.</acceptance_criteria>
</task>
<task>
<read_first>Desktop/SME-Invoice-Platform/backend/src/server.ts</read_first>
<action>Update server.ts to implement POST /offers/:id/accept that accepts the offer and writes to the blockchain.</action>
<acceptance_criteria>server.ts contains POST /offers/:id/accept triggering logToPolygon.</acceptance_criteria>
</task>
</tasks>
