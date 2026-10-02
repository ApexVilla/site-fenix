// GERADO POR scripts/build-images.py — não edite à mão.
// Metadados das imagens: dimensões (evitam layout shift/CLS),
// srcset responsivo (AVIF, WebP e JPEG), recorte retrato quando houver
// e miniatura base64 para o blur-up.

/** Um enquadramento da foto, nos três formatos e em várias larguras. */
export type ImageVariant = {
  /** JPEG da maior largura — fallback universal e URL citada em SEO */
  src: string;
  webp: string;
  avif: string;
  /** Larguras geradas, iguais para os três formatos. A maior não leva sufixo. */
  widths: readonly number[];
  width: number;
  height: number;
};

export type ImageAsset = ImageVariant & {
  lqip: string;
  /** Recorte retrato (direção de arte) servido quando `media` casa */
  portrait?: ImageVariant & { media: string };
};

export const IMAGES = {
  'assets/hero-bg': {"src": "/assets/hero-bg.jpg", "webp": "/assets/hero-bg.webp", "avif": "/assets/hero-bg.avif", "widths": [640, 1024], "width": 1024, "height": 1024, "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAACwBACdASoUABQAPt1eqE2opSQiKA1REBuJZACsAA3zpRl+KdRk5DJH3fL9PfFgAPYA1Vp5wWBrRWkcRm2E1KU5Vvsg4v+9UMiZUaW4sPf1+vNPcTNJ4MK3fG7rHLVIRNeFVRXSxp/8CaAVCCnhEWSVyHj9BtoVP/YjuUZvHhe7cO66SCJ98+r2QAA=", "portrait": {"src": "/assets/hero-bg-portrait.jpg", "webp": "/assets/hero-bg-portrait.webp", "avif": "/assets/hero-bg-portrait.avif", "widths": [432, 576], "width": 576, "height": 1024, "media": "(max-aspect-ratio: 2/3)"}},
  'assets/family': {"src": "/assets/family.jpg", "webp": "/assets/family.webp", "avif": "/assets/family.avif", "widths": [500, 750, 1024], "width": 1024, "height": 1024, "lqip": "data:image/webp;base64,UklGRtAAAABXRUJQVlA4IMQAAABQBQCdASoUABQAPt1orFEopaQiqAgBEBuJZACdMoJYAAYe/U4vvMtGIGkCZWOSi7c8a+AA/mwGlFhVpZq84P7QGE4Gb2HR3fWnNIe7wcMCjQwrLD9+qwiiKw1OysKGhmZiIxuUeLuNHAxXItbnfqb+mXC+F9gEzKOFDjFCIoO/M7Yw8xdHz94sOKXZSSyJ4G1IMOQuge9KDn77Ui7B/qGv3oDKnlGNags9ZchZLoEbSIBdToH2oslBGlvO90wrCuutAAAA"},
  'assets/diff_24h': {"src": "/assets/diff_24h.jpg", "webp": "/assets/diff_24h.webp", "avif": "/assets/diff_24h.avif", "widths": [400, 600, 750], "width": 750, "height": 750, "lqip": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAwBQCdASoUABQAPt1aqU6opKOiMBgIARAbiWQAsR8RDVAEE74p5ZYhz74HPTdwBFQ2AAD+8M65HzasrlViHoR/4boVJDeVm0hhN/4O+WXt98OwGYW6rvaoe+riH8kcXWjghKH5P5JPbnr8KLDLbQ5UdB9KAjKUWB8oqLq3rRLOKABHznrOWCeHxNZtpAHsALxQAA=="},
  'assets/diff_plans': {"src": "/assets/diff_plans.jpg", "webp": "/assets/diff_plans.webp", "avif": "/assets/diff_plans.avif", "widths": [400, 600, 750], "width": 750, "height": 750, "lqip": "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAADQBACdASoUABQAPt1kp1AopSMiqAqpEBuJZACdMwnBOHcuF2xBQc40FZfq80lYWAD+0ZrY8/z3WKKSkfTHXvwLT3oDauvBOy/4pKrS+mOwVPuSHvpmHBZVb33u+oA0dknllwahTwZ+pROqv9G+JfrCLaoJWL0s2TIxcQLk0EYd+S4+YPmTFswcBugw+I7E6XHiGAVnFDhDhlYvcQUVkAAA"},
  'assets/diff_religions': {"src": "/assets/diff_religions.jpg", "webp": "/assets/diff_religions.webp", "avif": "/assets/diff_religions.avif", "widths": [400, 600, 750], "width": 750, "height": 750, "lqip": "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwBACdASoUABQAPt1gp04opaMiKA1REBuJYwC2yAxQb6/NGfFbuiP0A4CyZjtW5AAA/reuG+J47rnWEe8zR+as8kGL8wEyuCtEorX5oizdgeEOb9Dj5k9+kxoOU5xUGZ4yEJXtxlEiSfIVgvOwbB5ZrQ8LjxEiVRxYJkk7MSYLWqY0yq09ZwYIAAA="},
  'assets/diff_support': {"src": "/assets/diff_support.jpg", "webp": "/assets/diff_support.webp", "avif": "/assets/diff_support.avif", "widths": [400, 600, 750], "width": 750, "height": 750, "lqip": "data:image/webp;base64,UklGRsYAAABXRUJQVlA4ILoAAADQBQCdASoUABQAPt1orFEopaQiqAgBEBuJYgCxHzx6BsVRsisydEM6HtYwW3BQfj0axkwDVdAgAPvt+9ag37on0vjUi734Id/oT0Ryh1UNO66t8vVT7ewoORtdJBkLQMu3Nj0zhb82XYO/xPz1s6CzQ2OB4HZJP+uSoIkoOsoNHUDCTrLhtu0iVp1Q0x8QKir9S8an/YOqhqIfBaehPnbbpnXdx12z5sAgQPQuG9sZC4YUnL1u8K0xgAA="},
  'assets/diff_coverage': {"src": "/assets/diff_coverage.jpg", "webp": "/assets/diff_coverage.webp", "avif": "/assets/diff_coverage.avif", "widths": [400, 600, 750], "width": 750, "height": 750, "lqip": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAADQBACdASoUABQAPt1orVEopiQiqAgBEBuJQBOgAiMIX9fMyVhP0ga9hVV80RvWwAD+1zl/uul07/qOmQRVYgY6Dx99/Z0/qddoVrwxQ6jKUytVwgcae/xhOcemQd/lwR5Df+28P51C8Vs2MAAejuLkGnDCVh9IdL8ws7qfBSHGYIT+PvM9Xryo6Qpgk8BT4gwAAA=="},
  'assets/diff_dignity': {"src": "/assets/diff_dignity.jpg", "webp": "/assets/diff_dignity.webp", "avif": "/assets/diff_dignity.avif", "widths": [400, 600, 750], "width": 750, "height": 750, "lqip": "data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAAAQBQCdASoUABQAPt1kp1AopSMiqAqpEBuJYwCw7BB6EcGoT4EnHCh6Gj9/xu9dj2t4AP7x3vDmkuCg4TndKto2nE0hXgkBnAWG7TllY63pZB2LY7hSrKtbdBZYxAlBAVKSQKbDSS5ZOFNEalOFftBlio1dw9/qI41Q2De+exjx+Q9LW8rx67StJF1Reyp4AvJ7q9GviPzihuIQhpBJZRl2YCIIAAAA"},
  'unidades/aparecida-1': {"src": "/unidades/aparecida-1.jpg", "webp": "/unidades/aparecida-1.webp", "avif": "/unidades/aparecida-1.avif", "widths": [400, 600, 750], "width": 750, "height": 562, "lqip": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAwBACdASoUAA8APt1apkyopSOiMAgBEBuJbACdMoLUAA4cxkXGxUmw0jAA4k7NPJMaMWixL1nWcOb2ZjzolCsPgmMCTNCbGyjbYP1fmewa9GpL5PpdGr+Ywk0zTuo8SdfWUkD+0d3lL/AYGL3tPxERDD0Q3xoIMVTf7GOaRFUo5pEVUBc37okmGAAAAA=="},
  'unidades/aparecida-2': {"src": "/unidades/aparecida-2.jpg", "webp": "/unidades/aparecida-2.webp", "avif": "/unidades/aparecida-2.avif", "widths": [400, 600, 750], "width": 750, "height": 562, "lqip": "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAAAwBACdASoUAA8APt1apkyopSOiMAgBEBuJbACdH8ACuDlC1ehloF49fjgA9ZhrRoSuDOkzEdrDRBG+iNuPo+WGn+XbGOJhjvGJsujDZUNijCA0gseEs2UAy0f5UynRVZs+NDtrrA8xbcEm3zGYnn6Qlm8kwIbX2mzmLJU0OuuEP4m6CfsX7/Zb+A8ocWnyROOQaMFDbqzOa4AA"},
  'unidades/catalao': {"src": "/unidades/catalao.jpg", "webp": "/unidades/catalao.webp", "avif": "/unidades/catalao.avif", "widths": [400, 600, 750], "width": 750, "height": 563, "lqip": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAABQBACdASoUAA8APt1cp0yopSOiMAgBEBuJaACdH8GJ/qUAFzkqTL1AXgMwAP5b5McL2HOHdHee42t3d3tn6ETX2eTEoy7J2PxfG9zMWVH5MUUtBe3eAszREyTvuufExVxh80jcVVBaNUn8o7jtIorRl8t2qaG/Bkb4OLq2A52sqHox3tTKQAAA"},
  'unidades/ipameri': {"src": "/unidades/ipameri.jpg", "webp": "/unidades/ipameri.webp", "avif": "/unidades/ipameri.avif", "widths": [400, 600, 750], "width": 750, "height": 562, "lqip": "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAABwBACdASoUAA8APt1cp0yopSOiMAgBEBuJQBOgBA36eXlO9RtxpS+zr7U+AAD+rSvKM3nbHjxW/Qvaxs77l986nC2KWiGGcutnVwO7mJXQQghoBhae6h9tf0IoK7a7dUnR8M+HhQucCNBjSm1JqcAA"},
} as const satisfies Record<string, ImageAsset>;

export const LOGO = { width: 560, height: 560 };

// Some na URL do logotipo (`/logo.png?v=...`) para furar o cache de 30
// dias quando a arte muda. Nome de arquivo fixo + cache longo, sem isto,
// mantém o logotipo antigo na tela de quem já visitou o site.
export const ASSET_VERSION = '3f980f01';
