# Project memory

## Product intent & audience

- "Bamboo Root" is a production e-commerce store (Vite + React + Supabase).
- Features: product catalog, orders (with order items), order tracking, store settings, Stripe checkout/payments.
- Backend logic runs as Supabase Edge Functions: `create-order`, `stripe-checkout`, `stripe-webhook`, `track-order`.

## Brand personality & voice

- Not yet inferred beyond the user's stated preference for distinctive, production-quality design (see `.bolt/prompt`).

## Visual design & UX direction

- Built with Tailwind CSS classes and lucide-react icons; lucide used for logos.
- No custom UI/icon packages; stick to the existing stack.

## Decisions, constraints & rationale

- Stack: Vite + React, Supabase (frontend client in `src/lib/supabase.ts`), path alias `@/` → `src/` (per `.bolt/prompt`).
- Frontend reads `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from env; these are injected by Bolt at runtime, so no `.env` exists in the downloaded source.
- Stripe keys and edge function secrets live only inside the Supabase project settings, not in source code — payments work without extra local config.
- Database schema (products, orders, order_items, store_settings, Stripe tables) is defined by migration files already included in the download; migrations must NOT be re-run against the live DB.
- User instruction: never create a new database, delete data, or modify the existing Supabase project — read-only inspection only.
- Env vars are baked in at build time; `.env` must exist before running/building the downloaded copy.
- To point downloaded source at the same DB: create `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` copied from Supabase dashboard → Project Settings → API.

## Open questions & assumptions

- Assumed the Bolt-hosted Supabase project is the single source of truth for data; no separate/remote DB mentioned.
- Not yet verified whether the user self-hosts the download or redeploys via Bolt.