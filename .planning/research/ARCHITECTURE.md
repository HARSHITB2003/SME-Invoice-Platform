# Architecture Dimension Research

## Major Components
1. **Client / Frontend Node**: Responsive React app managing user sessions, file dropping, 3D Canvas, and data visualization. 
2. **Gateway Server Node (Express)**: Receives HTTP requests, coordinates parsing requests.
3. **Pipeline Worker**: Handles synchronous operations of: OCR ingestion -> AI JSON Parsing -> Database Commit -> Web3 Transaction hash logic.
4. **Relational Data Store**: Standard tables (`users`, `invoices`, `offers`, `transactions`, `analytics_logs`).

## Data Flow
- User uploads document -> Express server stores temporal file -> Triggers OCR API context extractor.
- OCR text fed into AI Prompt -> Parses standardized JSON (Invoice Amount, Due Date, Entities).
- AI triggers secondary prompt (Risk Scoring) comparing past stats in DB.
- Offer JSON generated and stored in DB. Offer presented to User.
- Upon Acceptance -> Web3 RPC call triggers transaction to sign hash -> TX string recorded to Postgres.

## Build Order
1. Setup DB Schema (Postgres).
2. Establish Backend APIs (Auth, Upload, OCR).
3. Connect AI Pipeline (Scoring logic).
4. Establish Blockchain Wallet/Contract integration points.
5. Bring up Frontend UI (Auth to Dashboard flow).
