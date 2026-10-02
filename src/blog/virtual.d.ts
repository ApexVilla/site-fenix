/* Módulos virtuais do blog, gerados no build por src/blog/build/vite-plugin.ts. */

declare module 'virtual:blog-index' {
  /** Metadados de todos os posts, do mais recente para o mais antigo. */
  export const POSTS: import('./types').PostMeta[];
  /** Um carregador por post: o HTML de cada um fica num pedaço de JavaScript próprio. */
  export const POST_LOADERS: Record<string, () => Promise<{ default: import('./types').PostContent }>>;
}

declare module 'virtual:blog-post/*' {
  const content: import('./types').PostContent;
  export default content;
}
