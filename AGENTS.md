# Architecture rules
- Admin banner and stock operations and product-media uploads go through `admin-content`, which verifies a signed administrator session; direct public writes are forbidden so store administration survives restrictive access policies.
- Administrative session issuance uses a server-signed, expiring token; content administration rejects unsigned legacy sessions and cashier sessions to prevent client-forged privileges.
- Payment creation endpoints share server-side session/ownership checks and catalog cart validation; never trust client product names, sizes, quantities or prices when charging or persisting order items.
- Orders and order items are inserted only by server services after validation, not directly by browser clients, preventing forged records that bypass payment checks.
