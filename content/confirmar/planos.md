# Pendências a confirmar com o cliente — Páginas de planos

Páginas: `/planos`, `/planos/plano-fenix`, `/planos/plano-onix`, `/planos/comparativo`.

Preço, adesão e itens vêm de `src/data/site.ts`; nenhuma dessas páginas afirma o que está em aberto abaixo. Enquanto a pendência existir, o texto publicado diz que a condição está no contrato e que a unidade confirma. Ao receber a resposta do cliente: atualize `site.ts` (se for dado de plano) ou o texto da página, e remova a linha daqui.

Formato: rota — onde aparece → pergunta exata para o cliente.

## Itens dos planos

1. `/planos`, `/planos/plano-fenix`, `/planos/plano-onix`, `/planos/comparativo` — item "Invol" da lista de itens (exibido como está em `site.ts`, sem explicação)
   → O que é o item "Invol" que aparece nos dois planos? É "invólucro"? Como ele deve ser escrito e explicado para o público?
2. `/planos/plano-fenix` e `/planos/plano-onix` — seção "O que o plano inclui"
   → A lista de itens publicada no site é a lista completa de cada plano? Existe uma lista oficial do que NÃO está coberto (jazigo, taxas de cemitério, cremação)?
3. `/planos/plano-fenix` — pergunta "O atendimento do Plano Fênix é diferente do atendimento do Plano Ônix?"
   → A urna e os demais itens comuns (ornamentação, sala de velório, cortejo) são do mesmo padrão nos dois planos, ou o Plano Ônix tem urna/ornamentação de categoria diferente?
4. `/planos/plano-onix` — pergunta "No Plano Ônix, a família pode escolher a roupa e a coroa de flores?"
   → No Plano Ônix, a família escolhe entre modelos de terno/roupa e de coroa de flores? Há limite de valor ou de opções? A coroa pode levar faixa com dizeres?
5. `/planos/plano-onix` — pergunta "A tanatopraxia do Plano Ônix é um serviço à parte?"
   → A tanatopraxia do Plano Ônix é feita em todos os atendimentos ou só quando necessária (velório longo, translado)? Há alguma situação em que ela é cobrada à parte?
6. `/planos/plano-fenix` — pergunta "O Plano Fênix inclui tanatopraxia, roupa ou coroa de flores?"
   → Quem tem o Plano Fênix pode contratar à parte a tanatopraxia, a roupa e a coroa de flores? Com que valores?

## Translado

7. `/planos/plano-fenix` — seção "O plano funerário cobre translado?" e pergunta "Como é contada a distância de 280 km do translado do Plano Fênix?"
   → Os 280 km do Plano Fênix são contados a partir de onde (unidade, local do falecimento)? Valem para ida e volta ou só para um trecho? Quanto custa o quilômetro que passa do limite?
8. `/planos/plano-onix` — seção "O plano funerário cobre translado?"
   → No Plano Ônix, "todo estado de Goiás e Brasília" inclui o Distrito Federal inteiro e o Entorno? Como é cobrado o translado para fora dessa área?

## Preço, adesão e contrato

9. `/planos`, `/planos/plano-fenix`, `/planos/plano-onix` — seções de preço
   → A adesão de R$ 150 é paga uma única vez, no ato da contratação? Pode ser parcelada? (Hoje o site diz só que é "um valor do início do contrato, separado da mensalidade".)
10. `/planos/plano-fenix`, `/planos/plano-onix` — seção "Quanto custa o plano funerário: preço mensal e adesão"
   → Quais são as regras de reajuste da mensalidade, de multa/juros por atraso e de cancelamento? (As páginas dizem apenas que estão no contrato.)
11. `/planos/plano-onix` — pergunta "Tenho o Plano Fênix. Posso mudar para o Plano Ônix?"
   → É possível migrar do Plano Fênix para o Plano Ônix (e o contrário)? Há taxa? Os itens novos cumprem nova carência de 90 dias?

## Dependentes e carência

12. `/planos`, `/planos/plano-fenix`, `/planos/plano-onix` — seções de dependentes
   → Quais parentescos o contrato aceita como dependente? Há limite de idade para titular ou dependentes? É possível incluir mais de 7 dependentes, e por qual valor?
13. `/planos/plano-fenix`, `/planos/plano-onix` — seção "Carência"
   → A carência de 90 dias conta a partir da assinatura do contrato, do pagamento da adesão ou da primeira mensalidade? Há exceção para morte por acidente?

## Benefícios em vida

14. `/planos/plano-fenix`, `/planos/plano-onix` — seção "Benefícios em vida: clínicas e dentistas conveniados"
   → Existe uma lista de clínicas e dentistas conveniados por cidade que possa ser publicada? Qual a faixa de desconto? A rede é a mesma nos dois planos?

## Contratação e dados estruturados

15. Todas as páginas de planos — botões "Fazer a Inscrição Digital"
   → A Inscrição Digital (`/inscricao`) pode ser concluída para as três unidades? O botão do WhatsApp das páginas de planos abre a conversa com a matriz (número de atendimento de Aparecida de Goiânia em `site.ts`): é esse o número que deve receber os pedidos de informação sobre planos?
16. `/planos` — cartão do Plano Ônix com o selo "Mais escolhido" (repete o selo que já está na home)
   → O Plano Ônix é de fato o mais contratado? Podemos manter o selo "Mais escolhido"?
