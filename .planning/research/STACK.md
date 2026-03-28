# Stack Dimension Research

## Recommended Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS, Framer Motion, Three.js (@react-three/fiber).
- **Backend / API**: Node.js, Express.
- **Database**: PostgreSQL (via Supabase or direct).
- **AI/OCR**: OpenAI API (GPT-4o/Claude) and Google Vision API.
- **Web3/Blockchain**: Ethers.js connected to Polygon or Ethereum testnet.

## Rationale
- **Next.js & Tailwind**: Industry standard for SEO, performance, and rapidly building Stripe-like fintech interfaces.
- **Three.js**: Essential for the required floating interactive 3D elements and dataviz globes.
- **Node.js/Express**: Highly suitable for async API operations involving OCR pipelines, Web3 calls, and AI handling simultaneously.
- **PostgreSQL**: Relational integrity is paramount for financial data and invoice tables.

## What NOT to use
- **Heavy state management (Redux)**: Overkill for this setup; rely on React Context and Next.js server state.
- **Client-side Blockchain Wallets**: The user specified abstraction is required. Do not use client-side Metamask integrations; manage keys fully securely on the backend.
