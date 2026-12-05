/*
# Fix duplicate product categories and add store settings

## What this migration does

1. Trims trailing spaces from product category names so that "Bodycare " and "Stationery " 
   merge with "Bodycare" and "Stationery" respectively.

2. Creates a `store_settings` table to hold configurable store-wide settings:
   - `minimum_order_quantity` — the minimum total item count per order (default 1)
   - `upi_id` — the UPI ID to display for QR code payments (default empty)

3. Inserts a default settings row.

## Security
- RLS enabled on `store_settings`.
- Anyone can read settings (anon + authenticated).
- Only authenticated users can update settings (admin only).
*/

UPDATE products SET category = TRIM(category) WHERE category != TRIM(category);

CREATE TABLE IF NOT EXISTS store_settings (
  id integer PRIMARY KEY DEFAULT 1,
  minimum_order_quantity integer NOT NULL DEFAULT 1,
  upi_id text NOT NULL DEFAULT '',
  updated_at timestamptz DEFAULT now()
);

INSERT INTO store_settings (id, minimum_order_quantity, upi_id)
VALUES (1, 1, '')
ON CONFLICT (id) DO NOTHING;

ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "read_store_settings" ON store_settings;
CREATE POLICY "read_store_settings" ON store_settings
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "update_store_settings" ON store_settings;
CREATE POLICY "update_store_settings" ON store_settings
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "insert_store_settings" ON store_settings;
CREATE POLICY "insert_store_settings" ON store_settings
  FOR INSERT TO authenticated WITH CHECK (true);
