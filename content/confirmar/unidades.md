# Pendências a confirmar com o cliente — Unidades, Goiânia e Contato

Páginas: `/funeraria-aparecida-de-goiania`, `/funeraria-catalao`, `/funeraria-ipameri`, `/plano-funerario-goiania` e `/contato`.

Tudo o que essas páginas afirmam vem de `src/data/site.ts`. Enquanto uma pendência está aberta, a página não cita o dado (nem afirma, nem nega) e orienta o visitante a falar com o plantão. Ao receber a resposta do cliente: atualize `src/data/site.ts` (ou o texto em `src/components/unidades/`), e remova a linha daqui.

Formato: rota — o que falta → pergunta exata para o cliente.

## Localização e Google

1. Todas as unidades (`/funeraria-*`) — coordenadas geográficas. O JSON-LD `FuneralHome` está sem `geo` de propósito.
   → Qual a latitude e a longitude exatas de cada unidade (Aparecida de Goiânia, Catalão e Ipameri)? Pode ser o ponto do Google Maps de cada uma.
2. Todas as unidades — NAP (nome, endereço, telefone) × Google Business Profile.
   → O nome, o endereço, o CEP e o telefone principal publicados no site são idênticos aos do Perfil da Empresa no Google de cada unidade? Publicado hoje:
   - Aparecida de Goiânia: Av. B, s/n - St. Araguaia, CEP 74981-150, (62) 3283-0202.
   - Catalão: R. Margarida Silva, 48 - Elias Safatle, CEP 75701-000, (64) 99965-4683.
   - Ipameri: R. Vitorino Benvinhati, 30 - Dom Vital, CEP 75780-000, (64) 99283-9592.
   Cada unidade tem perfil próprio no Google? Qual o link de cada perfil (para trocar o "Como chegar", que hoje é uma busca pelo endereço)?
3. `/funeraria-aparecida-de-goiania` — telefone da fachada.
   → A foto da fachada da matriz (`unidades/aparecida-1` e `aparecida-2`) mostra o número 3283.0101, e o site publica (62) 3283-0202. Qual é o número correto do plantão? O 3283-0101 ainda funciona e deve aparecer na página?
4. `/funeraria-aparecida-de-goiania` — endereço "s/n".
   → A matriz fica mesmo em "Av. B, s/n"? Existe número, quadra/lote ou ponto de referência que ajude a família a chegar?
5. `/funeraria-catalao` e `/funeraria-ipameri` — CEP.
   → Os CEPs 75701-000 (Catalão) e 75780-000 (Ipameri) são os da rua de cada unidade ou o CEP geral da cidade?

## Horários

6. Todas as unidades — horário comercial.
   → Qual o horário de atendimento comercial (contratação de plano, pagamento, atendimento no balcão) de cada unidade, por dia da semana? Hoje as páginas e o JSON-LD informam só o plantão 24 horas, todos os dias.
7. Todas as unidades — plantão presencial.
   → A unidade fica aberta ao público 24 horas, ou de madrugada o plantão é só por telefone? (O JSON-LD declara a unidade aberta 24/7, como a home já fazia.)

## Área de atendimento

8. Todas as unidades — cidades vizinhas atendidas. Nenhuma cidade vizinha é citada nas páginas, e o `areaServed` do JSON-LD traz só a própria cidade (e Goiânia, na matriz).
   → Confirma que cada unidade atende estas cidades? Há outras?
   - Aparecida de Goiânia (matriz): Senador Canedo, Hidrolândia, Trindade, Goiânia.
   - Catalão: Goiandira, Três Ranchos, Ouvidor.
   - Ipameri: Pires do Rio, Urutaí, Campo Alegre de Goiás.
9. `/plano-funerario-goiania` — atendimento em Goiânia.
   → A página diz que a Fênix não tem unidade em Goiânia e que a matriz, em Aparecida de Goiânia, atende as famílias da capital. Confirma? Existe vendedor, cobrador ou ponto de atendimento em Goiânia que possa ser citado?

## Velório

10. `/funeraria-catalao` e `/funeraria-ipameri` — sala de velório.
    → Há sala de velório em Catalão e em Ipameri? É própria da Fênix ou municipal? Qual o endereço? Está incluída nos planos? (A fachada de Ipameri, na foto `unidades/ipameri`, traz a inscrição "Sala de Velório". Hoje as páginas dizem apenas que a sala do plano é em Aparecida de Goiânia/Goiânia e mandam falar com o plantão.)
11. `/funeraria-aparecida-de-goiania` e `/plano-funerario-goiania` — sala de velório "Aparecida/Goiânia".
    → A sala de velório do plano fica na própria matriz (a fachada mostra "Sala de Velórios")? Existe também uma sala em Goiânia? Quais os endereços e quantas salas são?

## WhatsApp

12. Todas as unidades e `/contato` — números oficiais de WhatsApp.
    → Estes são os números oficiais de WhatsApp de atendimento de cada unidade?
    - Aparecida de Goiânia: 55 62 9538-2038 (inscrições: 55 62 8161-1010).
    - Catalão: 55 64 99224-3622.
    - Ipameri: 55 62 99828-5678.
13. `/funeraria-aparecida-de-goiania`, `/plano-funerario-goiania` e `/contato` — WhatsApp da matriz sem o nono dígito.
    → Os números da matriz em `site.ts` (`556295382038` e `556281611010`) têm 8 dígitos depois do DDD. Estão corretos assim ou falta o 9 na frente? Os links `wa.me` das páginas usam o número exatamente como está em `site.ts`.
14. `/funeraria-ipameri` — WhatsApp com DDD 62.
    → O WhatsApp de Ipameri é o mesmo número do telefone "Administrativo", (62) 99828-5678, com DDD de Goiânia. É esse mesmo o WhatsApp que atende Ipameri? Ele responde 24 horas ou só em horário comercial?
15. Todas as unidades — WhatsApp em urgência.
    → O WhatsApp de cada unidade é acompanhado 24 horas? Hoje as páginas recomendam ligar para o plantão em caso de falecimento.

## Outros

16. Todas as unidades — atendimento sem plano.
    → As páginas dizem: "Não tem plano? Ligue mesmo assim. A equipe ouve a situação da família e informa as condições com clareza". As três unidades fazem atendimento funerário particular (sem plano)?
17. Todas as unidades — planos por unidade.
    → Os planos Fênix e Ônix, com os mesmos preços e a mesma taxa de adesão, são vendidos nas três unidades?
18. `/funeraria-catalao` e `/funeraria-ipameri` — fotos.
    → Há mais fotos de cada filial (recepção, sala de atendimento, equipe)? Hoje cada filial tem uma foto só, da fachada.
