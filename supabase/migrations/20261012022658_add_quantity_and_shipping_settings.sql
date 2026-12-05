/*
# Add minimum quantity and shipping policy settings

## Purpose
This migration extends the existing single-row `store_settings` table so the admin can control
minimum product quantity and shipping rules, and extends orders with server-calculated totals.

## New settings columns
- `minimum_order_quantity`: minimum quantity required for each product in an order, default 30.
- `free_shipping_threshold`: eligible merchandise subtotal at or above which shipping is free, default ₹450.
- `shipping_fee`: shipping charged below the threshold, default ₹50.

## New order columns
- `subtotal_amount`: server-calculated merchandise subtotal before shipping.
- `shipping_amount`: server-calculated shipping charge.
- `free_shipping_threshold`: threshold captured at order time for receipt consistency.

## Security
The existing RLS and policies on `store_settings` and `orders` remain unchanged.
*/

ALTER TABLE store_settings
  ADD COLUMN IF NOT EXISTS free_shipping_threshold numeric(10,2) NOT NULL DEFAULT 450,
  ADD COLUMN IF NOT EXISTS shipping_fee numeric(10,2) NOT NULL DEFAULT 50;

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS subtotal_amount numeric(10,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS shipping_amount numeric(10,2) NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS free_shipping_threshold numeric(10,2) NOT NULL DEFAULT 450;

UPDATE store_settings
SET minimum_order_quantity = 30,
    free_shipping_threshold = 450,
    shipping_fee = 50,
    updated_at = now()
WHERE id = 1;
