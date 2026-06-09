-- SPARTAAN Database Schema
-- Run di: https://supabase.com/dashboard/project/bntgvbmwqcmmygzsllji/sql/new

CREATE TABLE IF NOT EXISTS parts (
    id SERIAL PRIMARY KEY,
    part_number TEXT NOT NULL,
    description TEXT,
    note TEXT,
    qty_per_pm NUMERIC DEFAULT 1,
    interval TEXT,
    stok_jkt NUMERIC DEFAULT 0,
    hpp_excl_ppn NUMERIC DEFAULT 0,
    hj_excl_ppn NUMERIC DEFAULT 0,
    hj_incl_ppn NUMERIC DEFAULT 0,
    gross_margin_pct NUMERIC DEFAULT 0,
    tier_pricing TEXT,
    keterangan TEXT,
    unit TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quotations (
    id SERIAL PRIMARY KEY,
    quotation_number TEXT UNIQUE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_company TEXT,
    customer_email TEXT,
    customer_phone TEXT,
    unit_model TEXT NOT NULL,
    unit_serial TEXT,
    pm_interval TEXT NOT NULL,
    parts_json JSONB NOT NULL,
    subtotal_hpp NUMERIC DEFAULT 0,
    subtotal_hj NUMERIC DEFAULT 0,
    subtotal_hj_ppn NUMERIC DEFAULT 0,
    margin_rp NUMERIC DEFAULT 0,
    status TEXT DEFAULT 'draft',
    notes TEXT,
    valid_until DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE parts ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "parts_public_read" ON parts FOR SELECT USING (true);
CREATE POLICY "parts_service_write" ON parts FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "quotations_all" ON quotations FOR ALL USING (true);

CREATE INDEX IF NOT EXISTS idx_parts_unit ON parts(unit);
CREATE INDEX IF NOT EXISTS idx_parts_interval ON parts(interval);
CREATE INDEX IF NOT EXISTS idx_parts_number ON parts(part_number);
CREATE INDEX IF NOT EXISTS idx_quot_number ON quotations(quotation_number);
