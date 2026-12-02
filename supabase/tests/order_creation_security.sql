-- All checks must pass: browser clients cannot bypass payment validation.
SELECT 'no_direct_customer_order_insert' AS rule,
 NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='orders' AND cmd IN ('INSERT','ALL') AND roles && ARRAY['public','anon','authenticated']::name[]) AS passed
UNION ALL SELECT 'no_direct_customer_item_insert',
 NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='order_items' AND cmd IN ('INSERT','ALL') AND roles && ARRAY['public','anon','authenticated']::name[]);
