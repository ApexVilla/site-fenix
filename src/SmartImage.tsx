import React from 'react';
import { IMAGES, type ImageAsset, type ImageVariant } from './imagePlaceholders';

export type ImageName = keyof typeof IMAGES;

type Format = 'avif' | 'webp' | 'jpg';

const MIME: Record<Format, string> = {
  avif: 'image/avif',
  webp: 'image/webp',
  jpg: 'image/jpeg',
};

interface SmartImageProps {
  /** Chave do catálogo gerado por scripts/build-images.py */
  name: ImageName;
  alt: string;
  /** Classes do elemento <picture> (o contêiner) */
  className?: string;
  /** Classes do <img> em si — normalmente object-cover / object-position */
  imgClassName?: string;
  /** Dica de largura renderizada para o navegador escolher o arquivo certo */
  sizes?: string;
  /**
   * `sizes` do recorte retrato, quando a foto tiver um. Sem ele vale o mesmo
   * `sizes` do enquadramento principal.
   */
  portraitSizes?: string;
  /** Marque como true apenas na imagem de LCP (o fundo do topo) */
  priority?: boolean;
}

/** `/assets/foto-640.avif 640w, /assets/foto.avif 1024w` — a maior não leva sufixo. */
function srcSetOf(variant: ImageVariant, format: Format): string {
  const base = variant.src.replace(/\.jpg$/, '');
  return variant.widths
    .map((w) => `${base}${w === variant.width ? '' : `-${w}`}.${format} ${w}w`)
    .join(', ');
}

export interface ImagePreload {
  /** Ausente quando a foto não tem recorte retrato: o preload vale para qualquer tela */
  media?: string;
  type: string;
  href: string;
  imagesrcset: string;
  imagesizes: string;
}

/**
 * Atributos dos `<link rel="preload" as="image">` que casam com o que o
 * `<SmartImage priority>` vai pedir — mesma fonte de verdade do componente.
 *
 * O preload aponta para o AVIF, que é a primeira `<source>`. Se apontasse para
 * outro formato, o navegador baixaria a imagem de LCP duas vezes. Um navegador
 * sem AVIF ignora o link (por causa do `type`) e baixa o WebP normalmente, só
 * sem a antecipação.
 *
 * Com recorte retrato são dois links de `media` mutuamente exclusivos: só o
 * que casar com a tela é baixado.
 */
export function imagePreloads(
  name: ImageName,
  sizes = '100vw',
  portraitSizes = sizes,
): ImagePreload[] {
  const asset: ImageAsset = IMAGES[name];
  const main: ImagePreload = {
    type: MIME.avif,
    href: asset.avif,
    imagesrcset: srcSetOf(asset, 'avif'),
    imagesizes: sizes,
  };
  if (!asset.portrait) return [main];
  return [
    {
      media: asset.portrait.media,
      type: MIME.avif,
      href: asset.portrait.avif,
      imagesrcset: srcSetOf(asset.portrait, 'avif'),
      imagesizes: portraitSizes,
    },
    { ...main, media: `not all and ${asset.portrait.media}` },
  ];
}

/**
 * Imagem responsiva do site.
 *
 * Entrega AVIF, depois WebP, com fallback JPEG; srcset por largura; dimensões
 * explícitas (elimina layout shift / CLS); e, nas fotos que têm recorte
 * retrato no catálogo, direção de arte por `media` — o celular em pé baixa só
 * a faixa da foto que de fato aparece.
 *
 * Blur-up sem JavaScript: a miniatura em base64 é o `background-image` do
 * contêiner e o `<img>` fica sempre opaco, pintando por cima conforme
 * carrega. Nada depende de `onLoad` — a foto aparece no HTML pré-renderizado
 * mesmo com o JavaScript desligado ou atrasado, e o LCP não espera hidratação.
 * Sem estado nem efeitos, a marcação do servidor é idêntica à do cliente.
 */
const SmartImage: React.FC<SmartImageProps> = ({
  name,
  alt,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  portraitSizes,
  priority = false,
}) => {
  const asset: ImageAsset = IMAGES[name];
  const portrait = asset.portrait;

  return (
    <picture
      className={`block overflow-hidden bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url("${asset.lqip}")` }}
    >
      {/* A ordem importa: o navegador usa a primeira <source> que servir.
          Recorte retrato antes do principal; dentro de cada um, AVIF antes de
          WebP antes de JPEG. */}
      {portrait &&
        (['avif', 'webp', 'jpg'] as const).map((format) => (
          <source
            key={`portrait-${format}`}
            media={portrait.media}
            type={MIME[format]}
            srcSet={srcSetOf(portrait, format)}
            sizes={portraitSizes ?? sizes}
            width={portrait.width}
            height={portrait.height}
          />
        ))}
      <source type={MIME.avif} srcSet={srcSetOf(asset, 'avif')} sizes={sizes} />
      <source type={MIME.webp} srcSet={srcSetOf(asset, 'webp')} sizes={sizes} />
      <img
        src={asset.src}
        srcSet={srcSetOf(asset, 'jpg')}
        sizes={sizes}
        width={asset.width}
        height={asset.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={imgClassName}
      />
    </picture>
  );
};

export default SmartImage;
