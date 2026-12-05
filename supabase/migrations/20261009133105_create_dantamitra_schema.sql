/*
# DantaMitra E-Commerce Schema

## Overview
Creates the core tables for the DantaMitra bamboo toothbrush e-commerce platform:
products, orders, and order_items. Includes RLS policies that allow public
browsing of products and public order placement, while restricting product
management and order viewing to authenticated administrators.

## Tables

### products
- id (uuid, PK)
- name (text, not null) — product name
- slug (text, unique, not null) — URL-friendly identifier
- description (text, not null) — product description
- price (numeric(10,2), not null) — price in INR
- image_url (text) — product image URL
- category (text, default 'general') — product category
- stock (integer, not null, default 0) — inventory count
- is_active (boolean, default true) — whether product is visible on storefront
- created_at (timestamptz, default now())

### orders
- id (uuid, PK)
- order_number (text, unique, not null) — human-readable order number
- customer_name (text, not null)
- email (text, not null)
- phone (text, not null)
- address_line1 (text, not null)
- address_line2 (text)
- city (text, not null)
- state (text, not null)
- pincode (text, not null)
- payment_method (text, not null) — 'upi', 'online', 'cod'
- total_amount (numeric(10,2), not null)
- status (text, not null, default 'pending') — pending, confirmed, shipped, delivered, cancelled
- created_at (timestamptz, default now())

### order_items
- id (uuid, PK)
- order_id (uuid, FK to orders, on delete cascade)
- product_id (uuid, FK to products, on delete set null)
- product_name (text, not null) — snapshot of product name at order time
- quantity (integer, not null, check > 0)
- unit_price (numeric(10,2), not null) — snapshot of price at order time

## Security (RLS)

### products
- SELECT: public (anon, authenticated) — anyone can browse products
- INSERT/UPDATE/DELETE: authenticated only — admins manage products

### orders
- SELECT: authenticated only — admins view orders
- INSERT: public (anon, authenticated) — customers place orders without signing in

### order_items
- SELECT: authenticated only — admins view order details
- INSERT: public (anon, authenticated) — created when customers place orders

## Notes
1. No user_id columns — customers do not create accounts; only admins sign in.
2. Order creation is validated server-side via an edge function that checks
   product existence, stock levels, and price integrity before inserting.
3. No payment card details are ever stored — only the payment method choice.
*/