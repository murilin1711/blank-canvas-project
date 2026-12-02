DROP POLICY "Users can create their own orders" ON public.orders;
DROP POLICY "Users can create their own order items" ON public.order_items;
REVOKE INSERT ON public.orders, public.order_items FROM anon, authenticated;
GRANT INSERT ON public.orders, public.order_items TO service_role;