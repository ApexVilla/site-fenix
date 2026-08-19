import React, { useEffect, useRef, useState } from 'react';
import { IMAGES } from './imagePlaceholders';

export type ImageName = keyof typeof IMAGES;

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
  /** Marque como true apenas na imagem de LCP (o fundo do topo) */
  priority?: boolean;
}

/**
 * Imagem responsiva do site.
 *
 * Entrega WebP com fallback JPEG, srcset por largura, dimensões explícitas
 * (elimina layout shift / CLS) e um blur-up a partir da miniatura embutida em
 * base64 — a foto “revela” em vez de piscar do branco para o conteúdo.
 */
const SmartImage: React.FC<SmartImageProps> = ({
  name,
  alt,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  priority = false,
}) => {
  const asset = IMAGES[name];
  const base = asset.src.replace(/\.jpg$/, '');
  const imgRef = useRef<HTMLImageElement>(null);
  // Imagens prioritárias não esperam transição: elas SÃO o LCP.
  const [loaded, setLoaded] = useState(priority);

  // Uma imagem vinda do cache pode terminar de carregar antes do onLoad ser
  // registrado — nesse caso ela ficaria presa em opacity 0.
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  const srcSet = (ext: 'webp' | 'jpg') =>
    asset.widths
      .map((w) => `${base}${w === asset.width ? '' : `-${w}`}.${ext} ${w}w`)
      .join(', ');

  return (
    <picture
      className={`block overflow-hidden bg-cover bg-center ${className}`}
      style={loaded ? undefined : { backgroundImage: `url("${asset.lqip}")` }}
    >
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        ref={imgRef}
        src={asset.src}
        srcSet={srcSet('jpg')}
        sizes={sizes}
        width={asset.width}
        height={asset.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`${imgClassName} transition-opacity duration-700 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </picture>
  );
};

export default SmartImage;
