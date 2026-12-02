import { supabase } from '@/integrations/supabase/client';
export async function adminContent(action: string, data: Record<string, unknown> = {}) {
  const response = await supabase.functions.invoke('admin-content', {
    body: { action, data, token: sessionStorage.getItem('admin_token') },
  });
  return { data: response.data?.data ?? null, error: response.error ?? (response.data?.error ? new Error(response.data.error) : null) };
}
export async function uploadAdminImage(path: string, file: File) {
  const signed = await adminContent('upload_url', { path });
  if (signed.error) return { error: signed.error };
  if (!signed.data?.token) return { error: new Error('Não foi possível autorizar o envio.') };
  return supabase.storage.from('product-images').uploadToSignedUrl(path, signed.data.token, file);
}
