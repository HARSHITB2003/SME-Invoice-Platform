CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  company_name VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  file_url VARCHAR(1024) NOT NULL,
  extracted_amount DECIMAL(15, 2),
  extracted_buyer VARCHAR(255),
  extracted_due_date DATE,
  invoice_number VARCHAR(100),
  status VARCHAR(50) DEFAULT 'uploaded', -- uploaded, ai-verified, funded
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invoice_id UUID REFERENCES invoices(id),
  upfront_payout_amount DECIMAL(15, 2) NOT NULL,
  fee_percentage DECIMAL(5, 2) NOT NULL,
  buyer_risk_score INT,
  status VARCHAR(50) DEFAULT 'pending', -- pending, accepted, rejected
  blockchain_tx_hash VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
