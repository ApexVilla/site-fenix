# Pendências a confirmar com o cliente — Serviços e guia de urgência

Páginas: `/servicos`, `/servicos/translado-funerario`, `/servicos/tanatopraxia`, `/servicos/sala-de-velorio` e `/o-que-fazer-quando-alguem-falece`.

Nenhuma dessas pendências aparece no site. Enquanto estão abertas, o texto publicado é geral e verdadeiro e manda o visitante confirmar com o plantão, o hospital ou o cartório. Ao receber a resposta do cliente: ajuste o texto da página (e o `FAQ` do mesmo arquivo, que alimenta o JSON-LD), atualize `route.lastmod` e apague a linha daqui.

Formato: rota — o que a página diz hoje → pergunta exata para o cliente.

## Translado — `/servicos/translado-funerario`

1. Diz "translado de até 280 km" no Plano Fênix, sem dizer de onde se conta.
   → Os 280 km do Plano Fênix são contados a partir de qual ponto (unidade da Fênix, local do falecimento, cidade do titular)? Valem só a ida ou ida e volta?
2. Diz "o plantão explica como fica o trecho que passa do limite".
   → Quando a distância passa de 280 km, a família paga a diferença? Qual o valor do quilômetro excedente?
3. Diz "todo o estado de Goiás e para Brasília" no Plano Ônix e "translado de corpo para Brasília".
   → "Brasília" inclui todo o Distrito Federal e as cidades do Entorno? O translado vale nos dois sentidos (buscar em Brasília e levar para Brasília)?
4. Pergunta "Quem não tem plano pode pedir o translado?" responde só "ligue para o plantão, a equipe informa as condições".
   → A Fênix faz translado avulso (sem plano)? Pode-se divulgar preço ou faixa de preço?
5. Diz "antes de contratar qualquer serviço no local, ligue para o plantão da Fênix".
   → Se a família contratar remoção ou translado por conta própria, sem acionar o plantão, o plano reembolsa? Qual a orientação oficial?
6. Diz que a viagem é feita "em veículo funerário", sem falar de frota.
   → A Fênix tem frota própria para translado nas três unidades? Um familiar pode acompanhar no veículo?
7. Não fala de translado interestadual nem aéreo.
   → A Fênix realiza ou intermedeia translado para outros estados e translado aéreo? Em quais condições?

## Tanatopraxia — `/servicos/tanatopraxia`

8. Diz que a tanatopraxia "costuma ser indicada" em velório longo, translado e calor; não diz quando é obrigatória.
   → Em quais situações a tanatopraxia é obrigatória (distância ou tempo de translado, horas de velório, translado interestadual/aéreo) e qual norma determina isso?
9. Título e H1 dizem "Tanatopraxia em Aparecida de Goiânia e região", sem informar onde o procedimento é feito.
   → Onde a tanatopraxia é realizada (laboratório próprio na matriz? em Catalão e Ipameri?) e por quem (equipe própria ou parceiro)? O profissional tem formação/certificação que possa ser citada?
10. No Plano Fênix, diz "o plantão informa se é possível contratar a preparação à parte e em quais condições".
    → Cliente do Plano Fênix pode contratar tanatopraxia à parte? Qual o valor? E quem não tem plano?
11. Diz "o tempo da preparação varia de caso para caso".
    → Quanto tempo leva, em média, a tanatopraxia e por quanto tempo ela conserva o corpo?
12. Pergunta "A família é avisada antes da tanatopraxia?" responde que a equipe explica antes.
    → A tanatopraxia exige autorização por escrito de um familiar? Quem pode assinar?
13. Pergunta sobre urna aberta responde "avaliação caso a caso".
    → Há situações (causa da morte, restrição sanitária) em que a preparação não é feita ou o velório precisa ser com urna fechada?
14. Diz que a família pode levar a roupa em qualquer caso e que o Ônix inclui "terno masculino ou roupa feminina".
    → A família pode levar roupa própria nos dois planos? Maquiagem e cuidados com o cabelo fazem parte do serviço?

## Sala de velório — `/servicos/sala-de-velorio`

15. Diz "sala de velório em Aparecida de Goiânia/Goiânia", sem endereço; "a equipe informa o endereço da sala".
    → Qual o endereço da sala (ou das salas) de velório? Fica na matriz (Av. B, Setor Araguaia)? Há sala em Goiânia? Quantas salas, capacidade e estrutura (copa, banheiro, estacionamento, acessibilidade, ar-condicionado)? Há fotos que possam ser publicadas?
16. Não informa horários.
    → Qual o horário de funcionamento das salas? Há velório noturno/24h? Existe duração máxima incluída no plano?
17. Para Catalão e Ipameri diz "a equipe informa os locais disponíveis na cidade".
    → Existe sala de velório (própria, conveniada ou municipal) em Catalão e em Ipameri? Está incluída no plano? Qual o endereço?
18. Pergunta sobre velório em igreja ou em casa responde "converse com o plantão".
    → O plano atende velório em casa, igreja ou capela de cemitério, levando os paramentos? Há restrição municipal em alguma das cidades?
19. Diz "flores ornamentais" nos dois planos e "coroa de flores" só no Ônix; no Fênix, "o plantão informa como providenciar".
    → A coroa do Plano Ônix é uma por atendimento? A Fênix vende coroa de flores avulsa? Qual o valor?
20. Diz "urna funerária (caixão)" sem descrever o modelo.
    → Qual o padrão da urna em cada plano? A família pode escolher outro modelo pagando a diferença?
21. Pergunta "Quem não tem plano pode usar a sala de velório?" responde só "ligue para o plantão".
    → A sala pode ser alugada por quem não tem plano? Pode-se divulgar valor?
22. A página não tem fotos.
    → Podemos fotografar a sala de velório para a página? (Hoje só há fotos das fachadas das unidades.)

## Visão geral — `/servicos`

23. Lista como comum aos dois planos: remoção, cortejo, urna, flores ornamentais, velas, castiçais, suporte, paramentos, sala de velório (Aparecida/Goiânia), translado e "orientação com a documentação, incluindo a certidão de óbito". Os itens "Tule Nylon" e "Invol" de `site.ts` ficaram de fora por não sabermos descrevê-los ao público.
    → O que são "Tule Nylon" e "Invol"? A Fênix providencia a certidão de óbito no cartório em nome da família nas três unidades? Há custo?
24. Não há página de cremação (decisão do projeto).
    → A Fênix oferece ou intermedeia cremação? Se sim, criar `/servicos/cremacao`.
25. Só três serviços têm página própria.
    → Há outros serviços que mereçam página (floricultura, assistência com cemitério/jazigo, atendimento particular sem plano)?

## Guia de urgência — `/o-que-fazer-quando-alguem-falece`

26. Falecimento em casa: orienta médico assistente → sem médico, SAMU 192.
    → Em Aparecida de Goiânia, Catalão e Ipameri, quem constata o óbito em casa quando não há médico acompanhando (SAMU, unidade de saúde, SVO)? Há telefone do SVO que possamos indicar?
27. Diz "a remoção é feita depois que o médico constata o óbito e emite a declaração" e que a família pode ligar antes para receber orientação.
    → A Fênix só faz a remoção domiciliar com a Declaração de Óbito já emitida? Há exceções?
28. Hospital: diz que a Declaração de Óbito "é entregue à família".
    → Qual o fluxo real de liberação nos hospitais e UPAs da região (quem recebe a Declaração de Óbito, documentos exigidos para a remoção)?
29. Acidente/causa desconhecida: diz polícia 190 e exame em "serviço oficial, como o IML".
    → Qual unidade do IML atende cada uma das três cidades? Como é a liberação do corpo para a funerária?
30. Documentos: repete a lista geral da FAQ (documento com foto e CPF do falecido, Declaração de Óbito, documento de quem acompanha, cartão do plano, certidão de nascimento/casamento).
    → Qual a lista exata que a Fênix pede à família e a que os cartórios das três cidades exigem?
31. Cartório: não cita prazo; diz "confirme no cartório da sua cidade" e "a equipe da Fênix orienta e cuida da documentação necessária".
    → Qual o prazo para registrar o óbito que a equipe costuma informar? A equipe vai ao cartório pela família ou só orienta? O registro é feito na cidade do falecimento ou da residência?
32. Os botões de WhatsApp usam o número `whatsapp` de cada unidade em `site.ts` (Aparecida 62 9538-2038, Catalão 64 99224-3622 — o comercial, Ipameri 62 99828-5678 — o administrativo). A página recomenda "em urgência, prefira a ligação".
    → Esses números de WhatsApp são atendidos 24 horas? Existe um WhatsApp de plantão por unidade que deva ser usado nesta página?
33. Diz "qualquer familiar ou pessoa próxima pode ligar" e que a equipe localiza o contrato pelo nome completo ou CPF do titular.
    → Quem pode autorizar o serviço (só titular/dependente ou qualquer familiar)? O que acontece com o plano quando o falecido é o próprio titular?
34. Diz "A família não tem plano? Ligue mesmo assim".
    → A Fênix faz atendimento particular (sem plano) nas três unidades? Pode-se divulgar formas de pagamento?
