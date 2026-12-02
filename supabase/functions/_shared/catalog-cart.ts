export class CheckoutValidationError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}
type Option = string | { value: string; price?: number | null };
export interface CatalogProduct {
  id: number; name: string; price: number; image_url?: string | null; images?: string[] | null;
  school_slug: string; is_active: boolean; sizes?: string[] | null;
  variations?: { name: string; options: Option[] }[] | null;
}
export interface CartInput {
  productId: number; productName: string; productImage: string; schoolSlug: string;
  price: number; quantity: number; size: string;
}
export function validateCatalogCart(input: unknown, products: CatalogProduct[]): CartInput[] {
  if (!Array.isArray(input) || input.length === 0 || input.length > 200) throw new CheckoutValidationError('Carrinho inválido. Confira os produtos e tente novamente.');
  return input.map((item: CartInput) => {
    if (!item || !Number.isInteger(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 1000 || typeof item.size !== 'string') throw new CheckoutValidationError('Produto ou quantidade inválidos.');
    const product = products.find(p => p.id === item.productId && p.is_active);
    if (!product) throw new CheckoutValidationError('Produto indisponível. Atualize sua sacola.');
    let price = Number(product.price);
    const parts = item.size.split(' | ').map(s => s.trim()).filter(Boolean);
    const variations = product.variations ?? [];
    if (variations.length) {
      const used = new Set<string>();
      for (const variation of variations) {
        const isSize = ['tamanho', 'tamanhos'].includes(variation.name.toLowerCase());
        const part = isSize ? parts.find(p => !p.includes(':')) : parts.find(p => p.startsWith(`${variation.name}: `));
        const value = isSize ? part : part?.slice(variation.name.length + 2);
        const option = variation.options.find(o => (typeof o === 'string' ? o : o.value) === value);
        if (!part || !option) throw new CheckoutValidationError('Tamanho ou variação inválidos. Atualize sua sacola.');
        used.add(part);
        if (typeof option !== 'string' && option.price != null) price = Number(option.price);
      }
      if (parts.some(p => !used.has(p))) throw new CheckoutValidationError('Variação inválida.');
    } else if ((product.sizes?.length ?? 0) > 0 && !product.sizes?.includes(item.size)) {
      throw new CheckoutValidationError('Tamanho inválido. Atualize sua sacola.');
    } else if (!(product.sizes?.length) && item.size && !['U','Único','N/A'].includes(item.size)) {
      throw new CheckoutValidationError('Tamanho inválido.');
    }
    const cents = Math.round(price * 100);
    if (!Number.isFinite(item.price) || !Number.isSafeInteger(cents) || cents <= 0 || Math.abs(item.price - cents / 100) > 0.000001) throw new CheckoutValidationError('O preço do produto mudou ou é inválido. Atualize sua sacola antes de pagar.');
    return { productId: product.id, productName: product.name, productImage: product.images?.[0] || product.image_url || '', schoolSlug: product.school_slug, size: item.size, quantity: item.quantity, price: cents / 100 };
  });
}
export function validateCheckoutOwner(actualId: string | undefined, suppliedId: unknown) {
  if (!actualId) throw new CheckoutValidationError('Entre na sua conta para pagar.', 401);
  if (actualId !== suppliedId) throw new CheckoutValidationError('Este pagamento não pertence à sua conta.', 403);
}
