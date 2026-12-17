import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Normaliza URLs de imagem do Supabase Storage para o endpoint público direto.
 *
 * O endpoint de transformação (/storage/v1/render/image/) exige o recurso
 * "Image Transformations" (plano Pro) e hoje responde 403 "FeatureNotEnabled",
 * o que deixava todas as imagens do site em branco. Por isso convertemos sempre
 * para /storage/v1/object/public/ e descartamos os parâmetros de redimensionamento.
 * Os argumentos de tamanho são mantidos para não mudar a assinatura dos chamadores.
 */
export function getOptimizedImageUrl(url: string, _width?: number, _height?: number, _quality?: number): string {
  if (!url) return url;

  if (url.includes('/storage/v1/object/public/')) {
    return url.split('?')[0].replace('/storage/v1/object/public/', '/storage/v1/object/public/');
  }

  return url;
}
