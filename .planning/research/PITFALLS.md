# Pitfalls Dimension Research

## Critical Mistakes in Fin-AI / Web3 
1. **Gas Fee Exposure / Failed Txs**: Creating bottlenecks where backend wallets run out of testnet/mainnet gas, or blocking the user on Web3 wait times.
   - *Prevention*: Off-load blockchain writes asynchronously. User sees "Offer Accepted", backend hashes it behind the scenes with robust retry mechanisms.
2. **OCR / AI Hallucinations**: The LLM reads the invoice amount incorrectly (e.g., $1000 instead of $100.00).
   - *Prevention*: Institute strong numerical parsing validations and dual-pass validation.
3. **Bloated Client Bundles**: Three.js can cause freezing and long load times.
   - *Prevention*: Lazy load `Canvas` tags natively using `next/dynamic` so the main UI is instantly usable.
