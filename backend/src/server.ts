import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', message: 'SME Invoice API is running' });
});

// Auth Routes (Stubs)
app.post('/auth/signup', (req, res) => res.status(501).json({ error: 'Not implemented' }));
app.post('/auth/login', (req, res) => res.status(501).json({ error: 'Not implemented' }));

import { extractInvoiceData } from './ocr';

// Invoice Verification Routes (Stubs)
app.post('/invoices/upload', async (req, res) => {
  try {
    const data = await extractInvoiceData(req.body);
    res.status(200).json({ status: 'success', data });
  } catch (error) {
    res.status(500).json({ error: 'OCR processing failed' });
  }
});
app.post('/invoices/verify', (req, res) => res.status(501).json({ error: 'Not implemented' }));
app.get('/invoices/:id/status', (req, res) => res.status(501).json({ error: 'Not implemented' }));

import { generateAIOffer, BlockchainOffer } from './aiScoring';
import { logToPolygon } from './blockchain';

app.post('/invoices/:id/score', async (req, res) => {
  try {
    // In production, fetch invoice from DB using req.params.id
    const offer: BlockchainOffer = await generateAIOffer(req.body.invoiceData);
    res.status(200).json({ status: 'success', data: offer });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate AI Risk Score' });
  }
});

app.post('/offers/:id/accept', async (req, res) => {
  try {
    const txHash = await logToPolygon(req.params.id, req.body.offerDetails);
    res.status(200).json({ status: 'success', txHash, message: 'Offer hashed onto Polygon testnet' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to record on blockchain' });
  }
});

// Analytics & Testing Routes (Stubs)
app.get('/analytics', (req, res) => res.status(501).json({ error: 'Not implemented' }));
app.get('/buyers/:id/trust-score', (req, res) => res.status(501).json({ error: 'Not implemented' }));

app.listen(port, () => {
  console.log(`[server]: SME Invoice Financing Platform API is running at http://localhost:${port}`);
});
