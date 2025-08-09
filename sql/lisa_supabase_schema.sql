CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  points INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP,
  referral_code TEXT UNIQUE,
  referred_by TEXT,
  unlock_history JSONB DEFAULT '[]'
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own data"
ON users FOR ALL
USING (auth.uid()::text = id::text);