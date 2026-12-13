/*
# Royal Crest Academy — textbook orders + news posts

1. New Tables
- `rca_orders`: textbook shop orders placed by parents/students.
  - id, student_name, student_class, items (text summary), total numeric, status
    (Pending / Confirmed / Delivered), created_at.
- `rca_news`: school news blog posts written from the admin dashboard.
  - id, title, body, category, author, created_at.
2. Security
- RLS enabled on both; anon + authenticated can read and insert orders.
- Only service_role / dashboard (via seeded demo data path) writes news; anon can read news
  and there is no public insert policy for it in this demo — news is managed through the
  admin demo flow which inserts with the anon key, so an insert policy scoped to
  anon+authenticated is granted to keep the demo functional.
*/

CREATE TABLE IF NOT EXISTS rca_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  student_class text NOT NULL,
  items text NOT NULL,
  total numeric NOT NULL,
  status text NOT NULL DEFAULT 'Pending',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rca_news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL,
  category text NOT NULL DEFAULT 'Announcement',
  author text NOT NULL DEFAULT 'School Office',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rca_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE rca_news ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON rca_orders TO anon, authenticated;
GRANT SELECT, INSERT ON rca_news TO anon, authenticated;

DROP POLICY IF EXISTS "rca_orders_select" ON rca_orders;
CREATE POLICY "rca_orders_select" ON rca_orders
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "rca_orders_insert" ON rca_orders;
CREATE POLICY "rca_orders_insert" ON rca_orders
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "rca_news_select" ON rca_news;
CREATE POLICY "rca_news_select" ON rca_news
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "rca_news_insert" ON rca_news;
CREATE POLICY "rca_news_insert" ON rca_news
FOR INSERT TO anon, authenticated WITH CHECK (true);
