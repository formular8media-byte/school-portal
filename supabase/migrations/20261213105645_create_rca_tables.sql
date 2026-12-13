/*
# Royal Crest Academy — core tables

1. New Tables
- `rca_applications`: online admission applications submitted by parents.
- `rca_payments`: school fee payment receipts.
2. Security
- Enable RLS on both tables, public read/insert policies (no sign-in demo app).
- Grants to anon + authenticated.
*/

CREATE TABLE IF NOT EXISTS rca_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  class_applying text NOT NULL,
  parent_name text NOT NULL,
  whatsapp text NOT NULL,
  previous_school text,
  reference text NOT NULL,
  status text NOT NULL DEFAULT 'Under Review',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rca_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  student_class text NOT NULL,
  reference text NOT NULL,
  amount numeric NOT NULL,
  method text NOT NULL,
  status text NOT NULL DEFAULT 'VERIFIED PAID',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rca_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE rca_payments ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON rca_applications TO anon, authenticated;
GRANT SELECT, INSERT ON rca_payments TO anon, authenticated;

DROP POLICY IF EXISTS "rca_applications_select" ON rca_applications;
CREATE POLICY "rca_applications_select" ON rca_applications
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "rca_applications_insert" ON rca_applications;
CREATE POLICY "rca_applications_insert" ON rca_applications
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "rca_payments_select" ON rca_payments;
CREATE POLICY "rca_payments_select" ON rca_payments
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "rca_payments_insert" ON rca_payments;
CREATE POLICY "rca_payments_insert" ON rca_payments
FOR INSERT TO anon, authenticated WITH CHECK (true);
