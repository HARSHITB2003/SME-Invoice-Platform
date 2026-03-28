# Research Summary

## Key Findings

**Stack:** Next.js (App Router), Tailwind, Three.js, Node.js/Express, PostgreSQL, OpenAI API, Ethers.js (Polygon/Ethereum Testnet).
**Table Stakes:** Secure Auth, Invoice Upload parsing, Status Dashboard, and Risk Scoring.
**Watch Out For:** Exposing Web3 gas fees to users, OCR parsing hallucinations over monetary values, and heavy 3D canvases ruining Time-to-Interactive metrics.

## Architectural Notes
The monolithic backend approach handling pipeline operations synchronously is risky. The architecture should utilize robust error handling for external API integrations (OCR -> AI -> Web3).

*Files referenced: `.planning/research/`*
