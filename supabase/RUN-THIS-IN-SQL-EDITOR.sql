-- Digikraal Property — paste this ENTIRE file into Supabase SQL Editor and click RUN
-- Project: https://supabase.com/dashboard/project/lbywvjehgrzepohandgq/sql/new

CREATE TYPE deal_status AS ENUM ('prospect', 'acquired', 'improving', 'listed', 'sold', 'rented');
CREATE TYPE payable_phase AS ENUM ('immediate', 'interim', 'transfer');
CREATE TYPE funding_type AS ENUM ('own_cash', 'bond', 'sale_proceeds');

CREATE TABLE IF NOT EXISTS deals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  address TEXT,
  status deal_status NOT NULL DEFAULT 'sold',
  auction_date DATE,
  bid_price NUMERIC NOT NULL DEFAULT 0,
  vat_rate NUMERIC NOT NULL DEFAULT 0,
  deposit NUMERIC NOT NULL DEFAULT 0,
  market_value NUMERIC NOT NULL DEFAULT 0,
  rental_income NUMERIC NOT NULL DEFAULT 0,
  monthly_levy NUMERIC NOT NULL DEFAULT 0,
  monthly_rates NUMERIC NOT NULL DEFAULT 0,
  bond_rate NUMERIC NOT NULL DEFAULT 0.11,
  bond_term_months INT NOT NULL DEFAULT 240,
  bond_amount NUMERIC NOT NULL DEFAULT 0,
  capital_growth_rate NUMERIC NOT NULL DEFAULT 0.03,
  own_capital NUMERIC,
  borrowed_capital NUMERIC,
  entry_date DATE,
  exit_date DATE,
  notes TEXT,
  inputs JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS deal_line_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id UUID NOT NULL REFERENCES deals(id) ON DELETE CASCADE,
  row_number INT,
  label TEXT NOT NULL,
  amount NUMERIC NOT NULL DEFAULT 0,
  phase payable_phase,
  funding funding_type,
  is_formula BOOLEAN NOT NULL DEFAULT false,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS deal_line_items_deal_id ON deal_line_items(deal_id);

ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_line_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read deals" ON deals FOR SELECT USING (true);
CREATE POLICY "Public read line items" ON deal_line_items FOR SELECT USING (true);
CREATE POLICY "Public insert deals" ON deals FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update deals" ON deals FOR UPDATE USING (true);
CREATE POLICY "Public insert line items" ON deal_line_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update line items" ON deal_line_items FOR UPDATE USING (true);
CREATE POLICY "Public delete line items" ON deal_line_items FOR DELETE USING (true);
