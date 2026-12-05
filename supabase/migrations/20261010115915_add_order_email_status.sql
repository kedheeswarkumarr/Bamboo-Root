/*
# Track order confirmation email delivery

1. Modified Table
- `orders.email_status` records whether the customer confirmation was sent, failed, or is not configured.
- Existing orders receive `not_configured` as the safe default.

2. Security
- The column uses the existing order table permissions and is visible only where the order itself is already visible.
- Customers do not write this value; the order server records it after attempting delivery.

3. Important Notes
- Email delivery status does not change whether an order is successfully created.
- The status is used to give customers an accurate confirmation message.
*/

ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS email_status text NOT NULL DEFAULT 'not_configured'
  CHECK (email_status IN ('sent', 'failed', 'not_configured'));