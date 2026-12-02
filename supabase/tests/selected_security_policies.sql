-- Read-only regression checks for the selected access rules. Every result must be true.
SELECT 'feedbacks_only_published_for_guests' AS rule,
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'feedbacks' AND cmd = 'SELECT' AND roles = '{anon}' AND qual = '(is_visible = true)') AS passed
UNION ALL SELECT 'abandoned_cart_insert_requires_owner',
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'abandoned_carts' AND cmd = 'INSERT' AND roles = '{authenticated}' AND with_check LIKE '%user_id%auth.uid()%')
UNION ALL SELECT 'orders_have_no_unrestricted_update',
  NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'orders' AND cmd IN ('ALL', 'UPDATE') AND (qual = 'true' OR with_check = 'true'))
UNION ALL SELECT 'stock_has_no_unrestricted_writes',
  NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'product_stock' AND cmd IN ('ALL', 'INSERT', 'UPDATE', 'DELETE') AND (qual = 'true' OR with_check = 'true'))
UNION ALL SELECT 'banners_have_no_unrestricted_writes',
  NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'public' AND tablename = 'banner_slides' AND cmd IN ('ALL', 'INSERT', 'UPDATE', 'DELETE') AND (qual = 'true' OR with_check = 'true'))
UNION ALL SELECT 'image_upload_requires_admin',
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND cmd = 'INSERT' AND roles = '{authenticated}' AND with_check LIKE '%product-images%has_role%')
UNION ALL SELECT 'image_update_requires_admin',
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND cmd = 'UPDATE' AND roles = '{authenticated}' AND qual LIKE '%product-images%has_role%' AND with_check LIKE '%product-images%has_role%')
UNION ALL SELECT 'image_delete_requires_admin',
  EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'storage' AND tablename = 'objects' AND cmd = 'DELETE' AND roles = '{authenticated}' AND qual LIKE '%product-images%has_role%');
