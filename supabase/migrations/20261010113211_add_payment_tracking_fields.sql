/*
# Add payment and customer tracking fields

## Overview
Adds safe order fields needed for manual UPI payment references and public order tracking.

## Modified table: orders
- `payment_status` records whether payment is awaiting confirmation, submitted for review, paid, or failed.
- `payment_reference` stores a customer-provided UPI/provider reference for manual review. It is not card data.
- `tracking_token` stores a non-sensitive random lookup token for future tracking links.

## Security
- Existing admin-only order read policy remains unchanged.
- Public tracking is handled by a server function that requires both order number and customer email; raw order rows remain protected.
*/

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'awaiting_payment'
    CHECK (payment_status IN ('awaiting_payment', 'submitted', 'paid', 'failed', 'cod_pending'));

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS payment_reference text;

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS tracking_token text UNIQUE DEFAULT encode(gen_random_bytes(18), 'hex');

CREATE INDEX IF NOT EXISTS idx_orders_tracking_token ON orders(tracking_token);
