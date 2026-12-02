# Selected security fixes
- [x] Enable leaked-password protection.
- [x] Restrict the five selected table access findings.
- [x] Protect the three selected storage write policies while preserving admin tools.
- [x] Verify selected policies, public write denial, signed-session tests and clean compilation.
- [ ] Verify authorized administrator save through UI — blocked: available stored password is rejected by the current server setting; requires current valid administrator credentials.

# Suspicious POC orders
- [x] Identify suspicious records and compare with catalog.
- [x] Reject forged cart prices and sizes across payment entrypoints; validate signed-in ownership.
- [x] Test and deploy protections without changing existing orders. Signed-in requests for forged POC carts rejected by all four deployed endpoints.
