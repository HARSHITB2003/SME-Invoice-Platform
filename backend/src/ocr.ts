// Mock AI/OCR Extraction Pipeline
export interface ExtractedInvoice {
  invoiceId: string;
  amount: number;
  buyerName: string;
  dueDate: string;
  confidenceScore: number;
}

export const extractInvoiceData = async (filePathOrBuffer: any): Promise<ExtractedInvoice> => {
  console.log(`[OCR Pipeline] Simulating extraction from document...`);
  
  // Simulated delay for OCR processing + AI validation
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Return simulated JSON structure
  return {
    invoiceId: `INV-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    amount: parseFloat((Math.random() * 50000 + 1000).toFixed(2)),
    buyerName: 'Simulated Corp Inc.',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    confidenceScore: 0.98
  };
};
