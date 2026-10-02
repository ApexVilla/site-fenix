---
# ============================================================================
# MODELO DE POST — Guia de Apoio às Famílias (blog da Fênix Funerária)
#
# Este arquivo começa com "_" e por isso é IGNORADO pelo site.
#
# COMO PUBLICAR UM POST NOVO (passo a passo completo em docs/blog.md)
#   1. Copie este arquivo para content/blog/<slug>.md
#      (o nome do arquivo é o slug: minúsculo, sem acento, separado por hífen).
#   2. Preencha todos os campos abaixo e apague estes comentários.
#   3. Escreva o corpo seguindo o esqueleto no fim do arquivo.
#   4. Confira antes de publicar, gerando o site em uma pasta de teste:
#        FENIX_OUT_DIR=/tmp/fenix-teste npm run build
#      O build confere o post. Se faltar um campo, a categoria estiver escrita
#      diferente, a imagem não existir ou sobrar um {{CONFIRMAR}} fora de
#      comentário, ele para e diz o arquivo e o que corrigir.
#   5. Para publicar, na pasta de produção rode:  npm run build
#      O servidor publica a pasta dist/: terminou o build, o post está no ar
#      em /blog/<slug>. Não é preciso mexer em nenhum outro arquivo: a
#      listagem do blog, a página da categoria, os "posts relacionados", o
#      feed RSS (/blog/rss.xml) e o sitemap são refeitos sozinhos.
#   6. Faça o commit e o push do arquivo novo.
#
# Linhas que começam com "#" são comentários do YAML e não aparecem no site.
# ============================================================================

# Título da página (vira o H1 e o <title>). Até 60 caracteres.
# Coloque a palavra-chave principal aqui, de forma natural.
title: "Título do post com a palavra-chave principal"

# Resumo para o Google e para o compartilhamento. Até 155 caracteres.
# Diga o que a pessoa vai encontrar no texto. Sem promessas exageradas.
description: "Resumo claro do que o leitor vai encontrar neste post, em até 155 caracteres."

# Endereço do post: /blog/<slug>. Deve ser IGUAL ao nome do arquivo, sem ".md".
slug: "slug-do-post"

# Data de publicação, no formato AAAA-MM-DD.
date: "2026-10-02"

# Data da última revisão do conteúdo. Na publicação, igual a "date".
# Atualize sempre que mudar uma informação do texto.
updated: "2026-10-02"

# Categoria. Use EXATAMENTE um destes textos:
#   Burocracia e documentos
#   Planejamento e planos
#   Luto e acolhimento
#   Tradições e religiões
#   Serviços funerários
category: "Planejamento e planos"

# Imagem de capa. É uma CHAVE de imagem que já existe no site, sem extensão.
# Opções atuais:
#   assets/diff_support    assets/diff_dignity    assets/diff_plans
#   assets/diff_religions  assets/diff_coverage   assets/diff_24h
#   assets/family          unidades/aparecida-1   unidades/aparecida-2
#   unidades/catalao       unidades/ipameri
# Para usar uma foto nova, ela precisa antes ser gerada por "npm run images".
# Se a chave não existir, o build para e mostra a lista das que existem.
cover: "assets/diff_support"

# Descrição da imagem de capa para leitores de tela e para o Google.
# Descreva o que aparece na foto, em uma frase.
coverAlt: "Descrição do que aparece na imagem de capa"

# Quem assina o texto.
author: "Equipe Fênix Funerária"

# Tempo de leitura em minutos: número de palavras do corpo dividido por 200,
# arredondado. Um post de 1.200 palavras tem readingTime 6.
readingTime: 6

# Perguntas e respostas do post (viram o bloco FAQPage para o Google).
# De 3 a 4 perguntas ESPECÍFICAS deste post. Não repita as do site.
# Respostas com 1 a 3 frases, em texto puro: sem negrito, sem link, sem lista.
# Não use aspas duplas dentro das respostas.
faq:
  - q: "Primeira pergunta específica do post?"
    a: "Resposta curta e direta, com uma a três frases."
  - q: "Segunda pergunta específica do post?"
    a: "Resposta curta e direta, com uma a três frases."
  - q: "Terceira pergunta específica do post?"
    a: "Resposta curta e direta, com uma a três frases."
---

<!--
ESQUELETO DO CORPO — apague este comentário ao escrever o post.

Regras do corpo:
- Não use título de nível 1 (#). O título vem do campo "title".
- Seções com ## e subseções com ###.
- De 900 a 1.500 palavras. Frases curtas, parágrafos de 1 a 3 frases.
- Só Markdown simples: títulos, parágrafos, listas, negrito, links e citação.
  Sem HTML e sem imagens no corpo (o build recusa), sem tabelas.
- Palavra-chave principal no primeiro parágrafo e em um ##, sem forçar.
- De 2 a 5 links internos, sempre começando com "/" (ex.: /planos/comparativo,
  /servicos/translado-funerario, /blog/outro-post, /inscricao, /contato).
  O build recusa link para um post que não existe e avisa, no fim, de links
  para páginas que não existem.
- Posts de urgência começam pelo passo a passo numerado, antes do contexto.
- O post informa primeiro. A Fênix aparece com naturalidade, mais para o fim.
- Não escreva a chamada final de contato ou de planos: a página já acrescenta.
- Não invente preço, prazo legal, exigência de cartório, estatística, cobertura
  nem depoimento. Escreva em termos gerais e oriente a confirmar no cartório,
  no hospital ou na unidade.
- Informação que depende de lei local ou do contrato e ainda não foi validada:
  deixe logo depois do parágrafo um comentário invisível neste formato, em uma
  linha só, e anote a mesma pergunta em content/confirmar/:
  [abre comentário HTML] {{CONFIRMAR: pergunta exata a validar}} [fecha comentário HTML]
  Todo comentário HTML é retirado no build: não aparece no site.
-->

Parágrafo de abertura: duas a quatro frases curtas. Diga para quem é o texto e o que a pessoa vai resolver lendo. Use a palavra-chave principal aqui.

## Primeira seção, com a palavra-chave principal

Parágrafo curto explicando o ponto mais importante do post.

1. **Primeiro passo.** O que fazer e por quê.
2. **Segundo passo.** O que fazer e por quê.
3. **Terceiro passo.** O que fazer e por quê.

## Segunda seção

Parágrafo curto. Quando fizer sentido, use um [link interno](/perguntas-frequentes) no meio da frase.

### Subseção

- Item de lista;
- item de lista;
- item de lista.

## Terceira seção

Parágrafo curto com orientação prática.

> Use a citação para destacar um lembrete importante, em uma ou duas frases.

## Como a Fênix ajuda

Parágrafo curto e informativo, só com fatos reais da empresa. Sem chamada de venda: a página já acrescenta o convite para contato e planos no fim do post.
