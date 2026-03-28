# SME Invoice Financing Platform

## What This Is

A production-ready, full-stack web application for SME invoice financing. The platform enables small suppliers to upload invoices, receive AI-verified financing offers, and track funding status through a premium, visually stunning fintech interface.

## Core Value

Provide seamless, fast, and transparent invoice financing for SME suppliers with real-time AI verification and immutable blockchain-backed security.

## Requirements

### Validated

<!-- Shipped and confirmed valuable. -->

(None yet — ship to validate)

### Active

<!-- Current scope. Building toward these. -->

- [ ] Build Authentication (Sign up/login) with secure session management
- [ ] Develop Invoice Upload with PDF/image support and drag-and-drop UI
- [ ] Implement Real-Time Status Tracking (uploaded → AI-verified → funded)
- [ ] Build central Dashboard (overview of invoices, pending offers, funded amounts)
- [ ] Create Offer Acceptance interface for users to review and accept financing terms
- [ ] Implement Premium Fintech Visual Design (Stripe + futuristic aesthetic, glassmorphism)
- [ ] Develop 3D Elements using Three.js (animated floating invoice cards, financial data globe)
- [ ] Build Analytics module with AI-generated insights and cash flow forecasting
- [ ] Implement Buyer Trust Score visual rating system
- [ ] Create User Profile & Settings management
- [ ] Build Backend Core API Endpoints (Node.js + Express)
- [ ] Implement Database Schema (PostgreSQL/Supabase)
- [ ] Build OCR Pipeline (Google Vision API or Tesseract) for extracting invoice details
- [ ] Integrate AI Module (OpenAI/Claude) for validation, fraud detection, and scoring
- [ ] Integrate Blockchain (Polygon/Ethereum Testnet) for immutable verification hashing

### Out of Scope

<!-- Explicit boundaries. Includes reasoning to prevent re-adding. -->

(None specified yet)

## Context

- **Visuals**: Needs to feel like a high-end fintech product. Must include smooth 60fps animations, interactive graphs, and gradient accents.
- **Tech Stack**: React/Next.js, Tailwind CSS, Three.js, Node.js + Express, PostgreSQL/Supabase.
- **Deployment**: Vercel for frontend, cloud backend (AWS/GCP/Heroku) with database backups and monitoring.
- **User Abstraction**: Blockchain interactions must be completely hidden from users (no wallet, private key, or gas fee exposure).

## Constraints

- **Performance**: Fast invoice processing (<5s for OCR+AI+blockchain interactions), optimized bundle sizes.
- **Security**: Authentication best practices, data encryption, rate limiting, and input validation.
- **Accessibility**: Must adhere to WCAG 2.1 AA standard.
- **Environment**: Cloud-based with clear .env setups for Dev, Staging, and Prod.

## Key Decisions

<!-- Decisions that constrain future work. Add throughout project lifecycle. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Create project on Desktop | User explicitly requested this location | — Pending |

---
*Last updated: 2026-03-28 after initialization*
