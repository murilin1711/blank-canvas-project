// @ts-nocheck — Deno edge runtime.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.2';
import { CheckoutValidationError, validateCatalogCart, validateCheckoutOwner } from './catalog-cart.ts';
export async function secureCheckout(req: Request, body: Record<string, unknown>) {
  const url = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('Serviço de pagamento indisponível.');
  const db = createClient(url, key);
  const token = req.headers.get('Authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) throw new CheckoutValidationError('Entre na sua conta para pagar.', 401);
  const { data: auth, error } = await db.auth.getUser(token);
  validateCheckoutOwner(error ? undefined : auth.user?.id, body.userId);
  if (body.bolsaPaymentId) {
    const { data: bu } = await db.from('bolsa_uniforme_payments').select('user_id').eq('id', body.bolsaPaymentId).maybeSingle();
    if (!bu || bu.user_id !== auth.user.id) throw new CheckoutValidationError('Este pagamento não pertence à sua conta.', 403);
  }
  const shipping = Number(body.shipping);
  if (!Number.isFinite(shipping) || shipping < 0) throw new CheckoutValidationError('Valor de frete inválido.');
  const raw = body.items;
  if (body.bolsaPaymentId && Array.isArray(raw) && raw.length === 0) return { ...body, items: [], userId: auth.user.id, customerEmail: auth.user.email, shipping };
  if (!Array.isArray(raw) || !raw.length) throw new CheckoutValidationError('Carrinho vazio.');
  const { data: products, error: catalogError } = await db.from('products').select('id,name,price,image_url,images,school_slug,is_active,sizes,variations').in('id', raw.map(i => i?.productId));
  if (catalogError) throw new Error('Não foi possível conferir o catálogo.');
  const items = validateCatalogCart(raw, products ?? []);
  return { ...body, items, userId: auth.user.id, customerEmail: auth.user.email, shipping };
}
