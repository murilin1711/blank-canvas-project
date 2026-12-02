# Architecture rules
- Admin banner and stock operations and product-media uploads go through `admin-content`, which verifies a signed administrator session; direct public writes are forbidden so store administration survives restrictive access policies.
- Administrative session issuance uses a server-signed, expiring token; content administration rejects unsigned legacy sessions and cashier sessions to prevent client-forged privileges.
