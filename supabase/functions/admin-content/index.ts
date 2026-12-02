// @ts-nocheck — Deno edge runtime imports are not resolved by the frontend compiler.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.2';
import { verifyAdminSession } from '../_shared/admin-session.ts';
const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version', 'Content-Type': 'application/json' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers });
  const reply = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers });
  try {
    const { token, action, data = {} } = await req.json();
    if (!await verifyAdminSession(token, Deno.env.get('ADMIN_PASSWORD') ?? '')) return reply({ error: 'Sessão expirada. Saia do painel e entre novamente.' }, 401);
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return reply({ error: 'Serviço indisponível' }, 500);
    const db = createClient(url, key);
    let result;
    if (action === 'banners_list') result = await db.from('banner_slides').select('*').order('display_order');
    else if (action === 'banner_save') {
      const allowed = ['type', 'url', 'mobile_url', 'display_order', 'interval_seconds', 'is_active', 'cta_text', 'link'];
      const values = Object.fromEntries(Object.entries(data.values ?? {}).filter(([k]) => allowed.includes(k)));
      if (data.id !== undefined && (!Number.isInteger(data.id) || data.id <= 0)) return reply({ error: 'Slide inválido' }, 400);
      result = data.id ? await db.from('banner_slides').update(values).eq('id', data.id).select() : await db.from('banner_slides').insert(values).select();
    } else if (action === 'banner_delete') {
      if (!Number.isInteger(data.id) || data.id <= 0) return reply({ error: 'Slide inválido' }, 400);
      result = await db.from('banner_slides').delete().eq('id', data.id);
    } else if (action === 'stock_list') result = await db.from('product_stock').select('product_id,size,quantity');
    else if (action === 'stock_save') {
      if (!Array.isArray(data.rows) || data.rows.length === 0 || data.rows.length > 10000 || data.rows.some((r: Record<string, unknown>) => !Number.isInteger(r.product_id) || Number(r.product_id) <= 0 || typeof r.size !== 'string' || r.size.length > 100 || !Number.isInteger(r.quantity) || Number(r.quantity) < 0)) return reply({ error: 'Estoque inválido' }, 400);
      result = await db.from('product_stock').upsert(data.rows.map((r: { product_id: number; size: string; quantity: number }) => ({ product_id: r.product_id, size: r.size, quantity: r.quantity })), { onConflict: 'product_id,size' });
    } else if (action === 'stock_cleanup') {
      if (!Number.isInteger(data.productId) || data.productId <= 0 || !Array.isArray(data.sizes) || data.sizes.some((s: unknown) => typeof s !== 'string')) return reply({ error: 'Estoque inválido' }, 400);
      const existing = await db.from('product_stock').select('id,size').eq('product_id', data.productId);
      if (existing.error) throw existing.error;
      const ids = (existing.data ?? []).filter(r => !data.sizes.includes(r.size)).map(r => r.id);
      result = ids.length ? await db.from('product_stock').delete().in('id', ids) : { data: null, error: null };
    } else if (action === 'upload_url') {
      if (typeof data.path !== 'string' || !/^(products|banners)\/[a-zA-Z0-9._-]+$/.test(data.path)) return reply({ error: 'Arquivo inválido' }, 400);
      result = await db.storage.from('product-images').createSignedUploadUrl(data.path);
    } else return reply({ error: 'Ação inválida' }, 400);
    if (result.error) throw result.error;
    return reply({ data: result.data });
  } catch { return reply({ error: 'Não foi possível salvar ou carregar os dados.' }, 500); }
});
