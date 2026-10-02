/**
 * Conteúdo da central de perguntas frequentes (/perguntas-frequentes).
 *
 * Só dados: a interface lê FAQ_CATEGORIES e FAQ_ENTRIES.
 *
 * Regras de edição:
 * - `answer` é texto puro; parágrafos separados por "\n\n". Sem HTML, sem Markdown.
 * - `confirmar` registra o que ainda precisa ser validado com o cliente e NUNCA
 *   é exibido. A lista consolidada fica em content/confirmar/faq.md — ao
 *   resolver uma pendência, atualize a resposta, apague o campo e a linha de lá.
 * - As entradas com `home: true` também aparecem na home — seção visível e
 *   JSON-LD (FAQPage) saem daqui, pelo módulo virtual `virtual:home-faq`
 *   (vite.config.ts). Não há cópia para manter em sincronia.
 * - Preços, carência, coberturas e telefones vêm de src/data/site.ts. Não
 *   escreva aqui nenhuma regra contratual que não esteja lá.
 */

export interface FaqCategory {
  id: string;
  label: string;
  description: string;
}

export interface FaqEntry {
  /** slug curto, único, vira âncora: /perguntas-frequentes#carencia */
  id: string;
  category: string; // id de FaqCategory
  question: string;
  /** texto puro; parágrafos separados por "\n\n". Sem HTML e sem Markdown. */
  answer: string;
  /** termos extras para a busca (como o público digita: "caixao", "traslado", "quanto custa") */
  keywords: string[];
  /** links internos sugeridos ao fim da resposta */
  links?: { label: string; href: string }[];
  /** aparece também na home */
  home?: boolean;
  /** pendência a validar com o cliente; nunca exibida */
  confirmar?: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'planos-e-precos',
    label: 'Planos e preços',
    description: 'Quanto custa, o que está incluído, adesão, pagamento e cancelamento.',
  },
  {
    id: 'dependentes',
    label: 'Dependentes',
    description: 'Quem pode entrar no plano e como incluir pessoas da família.',
  },
  {
    id: 'carencia-e-cobertura',
    label: 'Carência e cobertura',
    description: 'Quando o plano começa a valer e até onde vai a cobertura.',
  },
  {
    id: 'translado',
    label: 'Translado',
    description: 'Transporte entre cidades: distância e região de cada plano.',
  },
  {
    id: 'momento-do-falecimento',
    label: 'No momento do falecimento',
    description: 'Primeiros passos, documentos e como acionar a Fênix, 24 horas.',
  },
  {
    id: 'velorio-e-sepultamento',
    label: 'Velório e sepultamento',
    description: 'Sala de velório, horários, cemitério, cremação e preparação.',
  },
  {
    id: 'beneficios-em-vida',
    label: 'Benefícios em vida',
    description: 'Descontos em clínicas e dentistas conveniados.',
  },
  {
    id: 'contratacao',
    label: 'Contratação',
    description: 'Inscrição Digital, atendimento presencial e cartão do plano.',
  },
  {
    id: 'sobre-a-fenix',
    label: 'Sobre a Fênix',
    description: 'Autorização, história, unidades e telefones.',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  /* ===================== 1. Planos e preços ===================== */
  {
    id: 'como-funciona',
    category: 'planos-e-precos',
    question: 'Como funciona o plano funerário da Fênix?',
    answer:
      'Você paga uma mensalidade fixa e, quando a família precisar, a Fênix assume os serviços previstos no plano — remoção, urna, ornamentação, sala de velório, cortejo e translado. Ninguém precisa reunir dinheiro no pior momento nem correr atrás de burocracia: basta ligar para a nossa central, que atende 24 horas por dia, todos os dias do ano.',
    keywords: ['como funciona', 'plano funerario', 'assistencia funeral', 'plano funeral', 'o que e plano funerario', 'para que serve'],
    links: [
      { label: 'Comparar os planos', href: '/planos/comparativo' },
      { label: 'Fazer a Inscrição Digital', href: '/inscricao' },
    ],
    home: true,
  },
  {
    id: 'quanto-custa',
    category: 'planos-e-precos',
    question: 'Quanto custa um plano funerário na Fênix?',
    answer:
      'O Plano Fênix custa R$ 53 por mês e o Plano Ônix, R$ 68 por mês. Nos dois, a adesão é de R$ 150 e uma única mensalidade cobre o titular e até 7 dependentes.\n\nA diferença de valor está na cobertura: o Ônix amplia o translado para todo o estado de Goiás e Brasília e inclui tanatopraxia, roupa e coroa de flores. Se quiser ajuda para escolher, fale com a unidade mais próxima pelo telefone ou WhatsApp.',
    keywords: ['quanto custa', 'preco', 'valor', 'mensalidade', 'plano barato', 'custo', '53 reais', '68 reais', 'tabela de precos'],
    links: [
      { label: 'Plano Fênix', href: '/planos/plano-fenix' },
      { label: 'Plano Ônix', href: '/planos/plano-onix' },
    ],
    home: true,
  },
  {
    id: 'diferenca-fenix-onix',
    category: 'planos-e-precos',
    question: 'Qual a diferença entre o Plano Fênix e o Plano Ônix?',
    answer:
      'Os dois têm adesão de R$ 150 e incluem até 7 dependentes. O Plano Fênix, de R$ 53 por mês, cobre translado de até 280 km. O Plano Ônix, de R$ 68 por mês, amplia o translado para todo o estado de Goiás e Brasília e ainda acrescenta preparação do corpo (tanatopraxia), vestuário e coroa de flores.',
    keywords: ['diferenca', 'comparar planos', 'qual plano escolher', 'fenix ou onix', 'melhor plano', 'comparativo'],
    links: [{ label: 'Ver o comparativo completo', href: '/planos/comparativo' }],
    home: true,
  },
  {
    id: 'o-que-esta-incluido',
    category: 'planos-e-precos',
    question: 'O que está incluído no plano funerário?',
    answer:
      'Os dois planos incluem remoção do corpo, urna (caixão), cortejo, tule, velas, flores ornamentais, castiçais, suporte e paramentos, sala de velório (Aparecida/Goiânia) e translado conforme o plano. Também dão acesso a descontos em clínicas e dentistas conveniados.\n\nO Plano Ônix acrescenta a preparação do corpo (tanatopraxia), terno masculino ou roupa feminina e coroa de flores. Se tiver dúvida sobre algum item que não aparece nessa lista, confirme com a unidade antes de contratar.',
    keywords: ['o que cobre', 'cobertura', 'itens do plano', 'caixao', 'urna', 'flores', 'velas', 'o que inclui', 'servicos'],
    links: [
      { label: 'Plano Fênix', href: '/planos/plano-fenix' },
      { label: 'Plano Ônix', href: '/planos/plano-onix' },
    ],
    confirmar:
      'O que significa o item "Invol" da lista de coberturas (invólucro?) e como descrevê-lo ao público? Existe lista oficial do que NÃO está coberto?',
  },
  {
    id: 'taxa-de-adesao',
    category: 'planos-e-precos',
    question: 'O plano funerário tem taxa de adesão?',
    answer:
      'Sim. A adesão é de R$ 150, o mesmo valor no Plano Fênix e no Plano Ônix. É um valor do início do contrato, separado da mensalidade de R$ 53 ou R$ 68.\n\nAs condições de pagamento da adesão estão no contrato. Antes de fechar, pergunte à unidade pelo telefone ou WhatsApp: nossa equipe confirma para o seu caso em poucos minutos.',
    keywords: ['adesao', 'taxa', 'entrada', 'matricula', '150 reais', 'taxa de inscricao', 'parcelar adesao'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'A adesão de R$ 150 é paga uma única vez, no ato da contratação? Pode ser parcelada? Existe isenção ou desconto em campanhas?',
  },
  {
    id: 'formas-de-pagamento',
    category: 'planos-e-precos',
    question: 'Como pagar a mensalidade? Aceita Pix, boleto ou cartão?',
    answer:
      'Na Inscrição Digital você escolhe entre duas formas: Pix, enviado todo mês pelo WhatsApp, ou cobrador, que visita a sua casa uma vez por mês. Você também escolhe o melhor dia de vencimento: 5, 10, 15, 20, 25 ou 30.\n\nSe prefere boleto, cartão ou outra forma, pergunte à unidade pelo telefone ou WhatsApp. Nossa equipe informa as opções disponíveis para o seu caso em poucos minutos.',
    keywords: ['pagamento', 'pix', 'boleto', 'cartao de credito', 'debito', 'cobrador', 'vencimento', 'carne', 'como pagar', 'dia de pagamento'],
    links: [
      { label: 'Fazer a Inscrição Digital', href: '/inscricao' },
      { label: 'Falar com uma unidade', href: '/contato' },
    ],
    confirmar:
      'Além de Pix (via WhatsApp) e cobrador em domicílio, a Fênix aceita boleto, cartão de crédito/débito, débito automático ou pagamento presencial na unidade? O cobrador atende em todas as cidades?',
  },
  {
    id: 'reajuste',
    category: 'planos-e-precos',
    question: 'A mensalidade do plano funerário tem reajuste?',
    answer:
      'Hoje a mensalidade é de R$ 53 no Plano Fênix e de R$ 68 no Plano Ônix. As condições sobre reajuste de valor são as que constam no contrato de cada plano.\n\nAntes de assinar, peça para a unidade mostrar essa parte do contrato e tirar suas dúvidas. Pelo telefone ou WhatsApp, nossa equipe confirma a condição para o seu caso em poucos minutos.',
    keywords: ['reajuste', 'aumento', 'aumenta todo ano', 'valor sobe', 'correcao', 'indice', 'mensalidade aumenta'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar: 'Qual o índice e a periodicidade do reajuste da mensalidade? Há reajuste por faixa etária?',
  },
  {
    id: 'atraso-na-mensalidade',
    category: 'planos-e-precos',
    question: 'O que acontece se eu atrasar a mensalidade?',
    answer:
      'Se a mensalidade atrasar, o melhor caminho é avisar a unidade o quanto antes. As condições para pagamento em atraso e os efeitos sobre a cobertura estão no contrato, e nossa equipe confirma a situação do seu plano em poucos minutos, pelo telefone ou WhatsApp.\n\nManter as mensalidades em dia é a forma mais segura de a família contar com o atendimento sem preocupação.',
    keywords: ['atraso', 'atrasar', 'multa', 'juros', 'mensalidade atrasada', 'inadimplencia', 'perde o plano', 'pagar atrasado', 'suspenso'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Qual a multa e os juros por atraso? Há dias de tolerância? Com quantas mensalidades em atraso a cobertura é suspensa ou o contrato é cancelado? Ao regularizar, volta a contar carência?',
  },
  {
    id: 'cancelamento',
    category: 'planos-e-precos',
    question: 'Posso cancelar o plano funerário? Tem multa?',
    answer:
      'Para cancelar, o titular deve procurar a unidade da Fênix responsável pelo plano. As condições do cancelamento — como é feito o pedido, se há multa e o que acontece com os valores já pagos — são as que constam no contrato.\n\nAntes de decidir, fale com a nossa equipe pelo telefone ou WhatsApp. Ela confirma as regras do seu contrato em poucos minutos e explica cada passo com clareza.',
    keywords: ['cancelar', 'cancelamento', 'desistir', 'multa', 'fidelidade', 'devolucao', 'rescisao', 'sair do plano'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Como é feito o cancelamento (presencial, por escrito, WhatsApp)? Há fidelidade mínima ou multa? Existe devolução de valores? Qual o prazo de arrependimento aplicado na contratação online?',
  },

  /* ===================== 2. Dependentes ===================== */
  {
    id: 'quantos-dependentes',
    category: 'dependentes',
    question: 'Quantas pessoas posso incluir no plano?',
    answer:
      'Cada plano cobre o titular e até 7 dependentes com uma única mensalidade. Na prática, isso costuma abranger cônjuge, filhos e pais, conforme a composição da família.\n\nIsso vale tanto para o Plano Fênix quanto para o Plano Ônix. Na Inscrição Digital, você informa o nome e o parentesco de cada dependente.',
    keywords: ['quantos dependentes', 'quantas pessoas', 'familia', 'plano familiar', '7 dependentes', 'sete dependentes', 'incluir familia'],
    links: [{ label: 'Fazer a Inscrição Digital', href: '/inscricao' }],
    home: true,
  },
  {
    id: 'quem-pode-ser-dependente',
    category: 'dependentes',
    question: 'Quem pode ser dependente no plano funerário?',
    answer:
      'Cada plano aceita até 7 dependentes. Na Inscrição Digital, você informa o parentesco de cada um: cônjuge, filho ou filha, pai, mãe, irmão ou irmã, neto ou neta, avô ou avó, ou outro vínculo.\n\nAs regras sobre quem pode ser incluído estão no contrato. Se tiver dúvida sobre alguma pessoa da família, fale com a unidade pelo telefone ou WhatsApp: nossa equipe confirma para o seu caso em poucos minutos.',
    keywords: ['dependente', 'parente', 'parentesco', 'esposa', 'marido', 'conjuge', 'irmao', 'neto', 'avo', 'companheiro', 'quem pode entrar'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Quais graus de parentesco o contrato aceita como dependente? A opção "Outro" do formulário admite pessoas sem parentesco (enteado, cunhado, amigo)? O dependente precisa morar com o titular?',
  },
  {
    id: 'pais-e-sogros',
    category: 'dependentes',
    question: 'Plano funerário cobre pais e sogros?',
    answer:
      'Pai e mãe estão entre os dependentes mais comuns nos planos da Fênix e aparecem como opção de parentesco na Inscrição Digital. Eles entram no limite de até 7 dependentes do plano.\n\nPara sogro e sogra, a inclusão depende das regras do contrato. Fale com a unidade pelo telefone ou WhatsApp antes de preencher: nossa equipe confirma em poucos minutos se eles podem entrar e em quais condições.',
    keywords: ['pais', 'pai', 'mae', 'sogro', 'sogra', 'sogros', 'idosos', 'incluir mae', 'incluir pai'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Sogro e sogra podem ser dependentes? Há condição ou valor diferente para pais e sogros (idade, acréscimo na mensalidade)?',
  },
  {
    id: 'filhos-maiores',
    category: 'dependentes',
    question: 'Filho maior de idade ou casado pode ser dependente?',
    answer:
      'Filhos e filhas podem ser cadastrados como dependentes, dentro do limite de 7 pessoas por plano. Se existe alguma condição para filhos maiores de idade, casados ou que moram em outra casa, ela está no contrato.\n\nAntes de fazer a inscrição, confirme com a unidade pelo telefone ou WhatsApp. Nossa equipe responde em poucos minutos e orienta a melhor forma de proteger toda a família.',
    keywords: ['filho maior', 'filho casado', 'filhos', 'filha', 'maior de 18', 'maior de 21', 'enteado', 'filho adulto'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Filhos têm limite de idade para permanecer como dependentes? Filho casado ou que mora em outra residência pode ser dependente? Enteados são aceitos?',
  },
  {
    id: 'limite-de-idade',
    category: 'dependentes',
    question: 'Existe limite de idade para entrar no plano funerário?',
    answer:
      'Pais e avós aparecem entre as opções de parentesco da Inscrição Digital, e é comum a família contratar o plano pensando neles. Se há alguma condição ligada à idade do titular ou dos dependentes, ela está no contrato.\n\nInforme a idade de cada pessoa à unidade pelo telefone ou WhatsApp. Nossa equipe confirma para o seu caso em poucos minutos, antes de qualquer pagamento.',
    keywords: ['idade', 'limite de idade', 'idoso', 'idosa', 'acima de 70', 'acima de 80', 'terceira idade', 'idade maxima', 'aposentado'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Existe idade máxima para o titular ou para dependentes na adesão? Há acréscimo de valor ou carência diferente por faixa etária? Pede-se declaração de saúde?',
  },
  {
    id: 'incluir-dependente-depois',
    category: 'dependentes',
    question: 'Posso incluir ou trocar um dependente depois de contratar?',
    answer:
      'Mudanças na família acontecem: um casamento, um nascimento, um parente que passa a morar junto. Para pedir a inclusão ou a troca de um dependente, procure a unidade responsável pelo seu plano.\n\nAs condições para a alteração e a carência que vale para quem entra depois estão no contrato. Nossa equipe confirma para o seu caso em poucos minutos, pelo telefone ou WhatsApp.',
    keywords: ['incluir dependente', 'adicionar dependente', 'trocar dependente', 'substituir', 'recem nascido', 'bebe', 'novo dependente', 'alterar cadastro'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'É possível incluir ou substituir dependentes depois da contratação? Há taxa? O novo dependente cumpre carência de 90 dias a partir da inclusão?',
  },
  {
    id: 'mais-de-sete-dependentes',
    category: 'dependentes',
    question: 'E se minha família tiver mais de 7 pessoas?',
    answer:
      'Cada plano cobre o titular e até 7 dependentes na mesma mensalidade. Se a sua família é maior, fale com a unidade antes de contratar.\n\nNossa equipe explica se é possível incluir mais pessoas e em quais condições e valores isso ficaria no seu caso. O atendimento é feito pelo telefone ou WhatsApp, em poucos minutos e sem compromisso.',
    keywords: ['dependente extra', 'dependente adicional', 'mais de 7', 'familia grande', 'valor por dependente', 'oitavo dependente', 'agregado'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'É possível incluir mais de 7 dependentes? Qual o valor por dependente extra (agregado) em cada plano?',
  },

  /* ===================== 3. Carência e cobertura ===================== */
  {
    id: 'carencia',
    category: 'carencia-e-cobertura',
    question: 'Qual é a carência do plano funerário?',
    answer:
      'A carência dos serviços funerários é de 90 dias contados a partir da adesão. Já os benefícios de clínicas e dentistas conveniados passam a valer imediatamente, assim que a primeira mensalidade é paga.\n\nOu seja: a família já pode usar os descontos enquanto corre o prazo do serviço funerário.',
    keywords: ['carencia', '90 dias', 'tres meses', 'quando comeca a valer', 'prazo', 'tempo de espera', 'a partir de quando'],
    links: [{ label: 'Comparar os planos', href: '/planos/comparativo' }],
    home: true,
  },
  {
    id: 'falecimento-na-carencia',
    category: 'carencia-e-cobertura',
    question: 'E se o falecimento acontecer durante a carência?',
    answer:
      'A carência do serviço funerário é de 90 dias contados a partir da adesão. Antes desse prazo, a cobertura funerária do plano ainda não está liberada.\n\nMesmo assim, ligue para o nosso plantão, que atende 24 horas por dia. A equipe acolhe a família, verifica a situação do contrato e explica com clareza as opções para aquele momento.',
    keywords: ['falecer na carencia', 'morrer antes de 90 dias', 'dentro da carencia', 'antes da carencia', 'plano novo', 'acabei de contratar'],
    links: [{ label: 'O que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' }],
    confirmar:
      'Como a Fênix atende o falecimento ocorrido dentro dos 90 dias de carência (serviço particular, desconto, antecipação de mensalidades)? Qual a regra do contrato?',
  },
  {
    id: 'morte-acidental',
    category: 'carencia-e-cobertura',
    question: 'A carência vale também para morte por acidente?',
    answer:
      'A regra geral dos planos Fênix e Ônix é de 90 dias de carência para o serviço funerário. Se existe tratamento diferente para falecimento por acidente, ele está descrito no contrato.\n\nPor ser um ponto importante, confirme com a unidade antes de contratar, pelo telefone ou WhatsApp. Nossa equipe informa a regra em poucos minutos. Em caso de falecimento, ligue para o plantão 24 horas: a equipe verifica o contrato e orienta a família.',
    keywords: ['acidente', 'morte acidental', 'acidente de transito', 'morte violenta', 'carencia acidente', 'morte subita'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'A carência de 90 dias se aplica a morte acidental ou há cobertura imediata nesse caso? Existem causas de morte excluídas da cobertura?',
  },
  {
    id: 'cobertura-fora-de-goias',
    category: 'carencia-e-cobertura',
    question: 'O plano cobre falecimento fora de Goiás?',
    answer:
      'A cobertura de translado depende do plano. No Plano Fênix, o translado é de até 280 km. No Plano Ônix, vale para todo o estado de Goiás e para Brasília.\n\nSe o falecimento acontecer fora dessa área, ligue para o nosso plantão 24 horas. A equipe orienta a família e informa como o atendimento pode ser feito e em quais condições.',
    keywords: ['fora de goias', 'outro estado', 'outra cidade', 'viagem', 'cobertura nacional', 'area de cobertura', 'minas gerais', 'distrito federal'],
    links: [{ label: 'Translado funerário', href: '/servicos/translado-funerario' }],
    confirmar:
      'Como funciona o atendimento quando o falecimento ocorre fora da área de translado do plano (outro estado)? Há rede parceira, reembolso ou cobrança da diferença?',
  },

  /* ===================== 4. Translado ===================== */
  {
    id: 'translado-plano-fenix',
    category: 'translado',
    question: 'Até quantos quilômetros o Plano Fênix cobre de translado?',
    answer:
      'O Plano Fênix cobre translado de até 280 km. Translado é o transporte do corpo entre cidades, necessário quando o falecimento acontece em um lugar e o velório ou o sepultamento será em outro.\n\nSe a distância for maior, fale com o plantão: a equipe explica como fica o trecho que passa do limite. Para quem tem família em cidades mais distantes, o Plano Ônix cobre todo o estado de Goiás e Brasília.',
    keywords: ['280 km', 'quilometros', 'traslado', 'translado', 'distancia', 'km excedente', 'transporte do corpo', 'limite de km'],
    links: [
      { label: 'Translado funerário', href: '/servicos/translado-funerario' },
      { label: 'Plano Fênix', href: '/planos/plano-fenix' },
    ],
    confirmar:
      'Os 280 km do Plano Fênix são contados de onde (unidade, local do óbito) e valem só ida ou ida e volta? Qual o valor do quilômetro excedente?',
  },
  {
    id: 'translado-brasilia',
    category: 'translado',
    question: 'O Plano Ônix cobre translado para Brasília?',
    answer:
      'Sim. No Plano Ônix, o translado vale para todo o estado de Goiás e para Brasília. É uma opção pensada para famílias com parentes em cidades mais distantes ou que desejam fazer o sepultamento em outro município goiano.\n\nNo Plano Fênix, o translado é de até 280 km. Em qualquer dos planos, basta ligar para o plantão 24 horas: a equipe organiza o transporte.',
    keywords: ['brasilia', 'df', 'distrito federal', 'todo goias', 'traslado brasilia', 'translado goias', 'entorno', 'interior de goias'],
    links: [
      { label: 'Plano Ônix', href: '/planos/plano-onix' },
      { label: 'Translado funerário', href: '/servicos/translado-funerario' },
    ],
    confirmar:
      'No Plano Ônix, "Brasília" inclui todo o Distrito Federal e cidades do Entorno? O translado vale nos dois sentidos (buscar em Brasília e levar para Brasília)?',
  },
  {
    id: 'falecimento-em-outro-estado',
    category: 'translado',
    question: 'E se o familiar falecer em outro estado?',
    answer:
      'Ligue para o nosso plantão 24 horas assim que possível. A equipe orienta a família sobre os primeiros passos na cidade onde ocorreu o falecimento.\n\nO translado do plano tem limites: até 280 km no Plano Fênix; todo o estado de Goiás e Brasília no Plano Ônix. Para trechos fora dessa área, as condições dependem do contrato, e a equipe confirma para o seu caso na mesma ligação.',
    keywords: ['outro estado', 'sao paulo', 'minas', 'tocantins', 'mato grosso', 'bahia', 'longe', 'trazer o corpo', 'buscar o corpo', 'interestadual'],
    links: [{ label: 'Translado funerário', href: '/servicos/translado-funerario' }],
    confirmar:
      'A Fênix realiza translado interestadual? Como é cobrado o trecho fora da cobertura do plano?',
  },
  {
    id: 'translado-aereo',
    category: 'translado',
    question: 'A Fênix faz translado aéreo?',
    answer:
      'A cobertura de translado descrita nos planos é por distância e região: até 280 km no Plano Fênix e todo o estado de Goiás e Brasília no Plano Ônix. O transporte por avião não aparece na lista de itens dos planos.\n\nSe a família precisar trazer alguém de um lugar distante, ligue para o plantão 24 horas. A equipe informa o que é possível fazer e em quais condições.',
    keywords: ['aereo', 'aviao', 'traslado aereo', 'translado aereo', 'exterior', 'outro pais', 'voo', 'repatriacao'],
    links: [{ label: 'Translado funerário', href: '/servicos/translado-funerario' }],
    confirmar:
      'A Fênix intermedeia translado aéreo (nacional ou internacional)? É serviço à parte? Em quais condições?',
  },

  /* ===================== 5. No momento do falecimento ===================== */
  {
    id: 'o-que-fazer-no-falecimento',
    category: 'momento-do-falecimento',
    question: 'O que fazer no momento do falecimento?',
    answer:
      'Ligue para (62) 3283-0202, que funciona 24 horas. Nossa equipe orienta a família por telefone, providencia a remoção e cuida da documentação necessária, incluindo a certidão de óbito e o agendamento do velório.\n\nEm Catalão, o plantão atende pelo (64) 99965-4683. Em Ipameri, pelo (64) 99283-9592.',
    keywords: ['primeiro passo', 'faleceu', 'morreu', 'o que fazer', 'emergencia', 'plantao', 'telefone', 'ligar', 'acionar', 'urgente'],
    links: [
      { label: 'Guia: o que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' },
      { label: 'Telefones e contato', href: '/contato' },
    ],
    home: true,
  },
  {
    id: 'falecimento-em-casa',
    category: 'momento-do-falecimento',
    question: 'O que fazer quando alguém morre em casa?',
    answer:
      'Respire e peça ajuda a alguém próximo. A remoção só pode ser feita depois que um médico constata o óbito e emite a Declaração de Óbito. Se a pessoa tinha acompanhamento médico, procure esse médico ou o serviço de saúde que a atendia. Sem médico disponível, ligue para o SAMU (192). Em caso de acidente ou suspeita de violência, chame a polícia (190).\n\nEm seguida, ligue para o plantão da Fênix, que atende 24 horas. A equipe orienta cada passo e providencia a remoção.',
    keywords: ['morreu em casa', 'faleceu em casa', 'morte em casa', 'residencia', 'samu', 'iml', 'svo', 'atestado de obito', 'morte natural', 'domicilio'],
    links: [{ label: 'Guia: o que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' }],
    confirmar:
      'Validar a orientação para óbito em domicílio em cada cidade atendida: quem emite a Declaração de Óbito (médico assistente, SAMU 192, SVO) e quando o caso vai para a polícia/IML (190). A resposta cita SAMU 192 e polícia 190.',
  },
  {
    id: 'falecimento-no-hospital',
    category: 'momento-do-falecimento',
    question: 'E quando o falecimento acontece no hospital?',
    answer:
      'No hospital, o médico responsável constata o óbito e emite a Declaração de Óbito, que é entregue à família. Avise a equipe do hospital que vocês têm plano com a Fênix.\n\nDepois, ligue para o nosso plantão 24 horas com os dados do titular e da pessoa falecida. A equipe combina a remoção, orienta sobre os documentos e agenda o velório, para que a família não precise resolver tudo sozinha.',
    keywords: ['hospital', 'upa', 'morreu no hospital', 'faleceu no hospital', 'liberacao do corpo', 'retirar o corpo', 'necroterio', 'uti'],
    links: [{ label: 'Guia: o que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' }],
    confirmar:
      'Confirmar o fluxo real de liberação do corpo em hospitais e UPAs da região (quem recebe a Declaração de Óbito, documentos exigidos para a remoção). A resposta afirma que a Declaração de Óbito é entregue à família.',
  },
  {
    id: 'declaracao-e-certidao-de-obito',
    category: 'momento-do-falecimento',
    question: 'Qual a diferença entre declaração de óbito e certidão de óbito?',
    answer:
      'A Declaração de Óbito é o documento preenchido pelo médico que constata o falecimento. A certidão de óbito é o registro oficial, feito no Cartório de Registro Civil a partir dessa declaração. É a certidão que a família usa depois em banco, INSS, pensão e inventário.\n\nA equipe da Fênix orienta e cuida da documentação necessária, incluindo a certidão de óbito. Prazos e exigências podem variar: confirme sempre com o cartório ou o hospital.',
    keywords: ['declaracao de obito', 'certidao de obito', 'atestado de obito', 'cartorio', 'registro', 'registrar obito', 'documento', 'guia de sepultamento', 'inss', 'pensao'],
    links: [{ label: 'Guia: o que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' }],
    confirmar:
      'A Fênix providencia a certidão de óbito no cartório em nome da família em todas as unidades (como diz a FAQ atual)? Há custo? Quais prazos e exigências de cartório a equipe costuma informar? A resposta não cita prazo; cita uso em banco, INSS, pensão e inventário.',
  },
  {
    id: 'quem-pode-acionar',
    category: 'momento-do-falecimento',
    question: 'Quem pode acionar o plano na hora do falecimento?',
    answer:
      'Qualquer familiar ou pessoa próxima pode ligar para o plantão 24 horas e avisar do falecimento.\n\nPara agilizar, tenha em mãos o nome completo ou o CPF do titular e, se possível, o cartão do plano. A equipe localiza o contrato, confirma os dados e orienta os próximos passos. Vale a pena combinar em família, com antecedência, onde o cartão fica guardado.',
    keywords: ['acionar', 'quem pode ligar', 'titular', 'responsavel', 'usar o plano', 'ativar', 'como acionar', 'titular faleceu'],
    links: [{ label: 'Telefones e contato', href: '/contato' }],
    confirmar:
      'Quem pode autorizar o serviço na hora do falecimento (só titular/dependente ou qualquer familiar)? O que acontece com o plano quando o falecido é o próprio titular? Quais dados a equipe pede para localizar o contrato?',
  },
  {
    id: 'documentos-necessarios',
    category: 'momento-do-falecimento',
    question: 'Quais documentos são necessários na hora do falecimento?',
    answer:
      'Em geral, separe um documento com foto e o CPF da pessoa falecida, a Declaração de Óbito emitida pelo médico e um documento de quem vai acompanhar o atendimento. Se tiver, leve também o cartão do plano e a certidão de nascimento ou de casamento.\n\nO cartório pode pedir outros documentos, conforme o caso. Ao ligar para o plantão, a equipe da Fênix informa exatamente o que levar.',
    keywords: ['documentos', 'rg', 'cpf', 'certidao de nascimento', 'certidao de casamento', 'papelada', 'o que levar', 'documentacao'],
    links: [{ label: 'Guia: o que fazer quando alguém falece', href: '/o-que-fazer-quando-alguem-falece' }],
    confirmar:
      'Qual a lista de documentos que a Fênix pede à família no atendimento (falecido e declarante)? A resposta cita: documento com foto e CPF do falecido, Declaração de Óbito, documento do declarante, cartão do plano e certidão de nascimento/casamento.',
  },
  {
    id: 'atendimento-sem-plano',
    category: 'momento-do-falecimento',
    question: 'Não tenho plano. A Fênix pode atender minha família?',
    answer:
      'Ligue para o nosso plantão, que funciona 24 horas por dia, todos os dias. A equipe ouve a situação da família, explica o que pode ser feito naquele momento e informa as condições com clareza, antes de qualquer decisão.\n\nPara o futuro, o plano funerário evita que a família precise resolver custos e burocracia em um momento de dor. Ele tem carência de 90 dias para o serviço funerário, por isso é contratado com antecedência.',
    keywords: ['sem plano', 'particular', 'funeral particular', 'nao tenho plano', 'avulso', 'orcamento', 'quanto custa um funeral', 'servico avulso'],
    links: [
      { label: 'Telefones e contato', href: '/contato' },
      { label: 'Comparar os planos', href: '/planos/comparativo' },
    ],
    confirmar:
      'A Fênix realiza atendimento funerário particular (sem plano) nas três unidades? Pode-se divulgar faixa de preço ou formas de pagamento desse serviço?',
  },

  /* ===================== 6. Velório e sepultamento ===================== */
  {
    id: 'sala-de-velorio',
    category: 'velorio-e-sepultamento',
    question: 'O plano inclui sala de velório?',
    answer:
      'Sim. Os planos Fênix e Ônix incluem sala de velório em Aparecida de Goiânia/Goiânia, além de velas, flores ornamentais, castiçais, suporte e paramentos para a cerimônia.\n\nPara velórios em Catalão, Ipameri ou em outra cidade, fale com o plantão da unidade. A equipe informa os locais disponíveis e ajuda a família a organizar a despedida.',
    keywords: ['sala de velorio', 'velorio', 'capela', 'onde velar', 'local do velorio', 'velar em casa', 'velorio na igreja', 'salao'],
    links: [{ label: 'Sala de velório', href: '/servicos/sala-de-velorio' }],
    confirmar:
      'Em Catalão e Ipameri o plano inclui sala de velório? Onde (endereço, sala própria ou municipal)? O plano atende velório em casa ou na igreja, levando os paramentos?',
  },
  {
    id: 'horario-do-velorio',
    category: 'velorio-e-sepultamento',
    question: 'Quanto tempo dura o velório? Tem horário?',
    answer:
      'O horário e a duração do velório são combinados com a família no momento do atendimento. Eles dependem da disponibilidade da sala, do horário do sepultamento e da chegada de parentes que vêm de outras cidades.\n\nA equipe da Fênix cuida desse agendamento e avisa a família de cada etapa. Se houver um pedido especial, como esperar um familiar em viagem, diga ao plantão logo no primeiro contato.',
    keywords: ['horario', 'duracao', 'quantas horas', 'velorio a noite', 'madrugada', 'tempo de velorio', 'velorio 24 horas', 'horario do enterro'],
    links: [{ label: 'Sala de velório', href: '/servicos/sala-de-velorio' }],
    confirmar:
      'Qual o horário de funcionamento das salas de velório? Há velório noturno/24h? Existe duração máxima incluída no plano?',
  },
  {
    id: 'cemiterio-e-sepultamento',
    category: 'velorio-e-sepultamento',
    question: 'O plano inclui cemitério, jazigo ou taxa de sepultamento?',
    answer:
      'Os itens dos planos Fênix e Ônix cobrem o serviço funerário: remoção, urna, ornamentação, sala de velório, cortejo e translado. Jazigo, gaveta e taxas de cemitério não aparecem na lista de itens dos planos.\n\nPergunte ao plantão ou à unidade como funciona na sua cidade. A equipe explica as opções de cemitério, orienta sobre o sepultamento e informa o que fica por conta da família.',
    keywords: ['cemiterio', 'jazigo', 'tumulo', 'gaveta', 'sepultura', 'enterro', 'taxa de sepultamento', 'cova', 'sepultamento', 'enterrar'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'O plano cobre alguma taxa de cemitério/sepultamento ou jazigo? Em quais cemitérios a Fênix atua em Aparecida/Goiânia, Catalão e Ipameri (nomes)? A Fênix ajuda a família a conseguir vaga em cemitério público?',
  },
  {
    id: 'cremacao',
    category: 'velorio-e-sepultamento',
    question: 'A Fênix faz cremação? O plano cobre?',
    answer:
      'A cremação não aparece na lista de itens dos planos Fênix e Ônix, que descrevem o serviço funerário com velório, cortejo e translado.\n\nSe esse é o desejo da família ou de quem está contratando, converse com a unidade pelo telefone ou WhatsApp. Nossa equipe informa se a cremação pode ser feita, em quais condições e como registrar essa vontade com antecedência.',
    keywords: ['cremacao', 'cremar', 'crematorio', 'cinzas', 'urna de cinzas', 'cremado'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'A Fênix oferece ou intermedeia cremação? Está coberta em algum plano ou é paga à parte? Em qual crematório?',
  },
  {
    id: 'tanatopraxia',
    category: 'velorio-e-sepultamento',
    question: 'O que é tanatopraxia e qual plano inclui?',
    answer:
      'Tanatopraxia é a preparação do corpo para o velório. O procedimento conserva e cuida da aparência, o que traz mais tranquilidade para a despedida, principalmente quando o velório é mais longo ou há translado para outra cidade.\n\nA tanatopraxia está incluída no Plano Ônix. No Plano Fênix ela não faz parte da lista de itens; se a família precisar, o plantão informa se é possível contratar à parte e em quais condições.',
    keywords: ['tanatopraxia', 'tanato', 'embalsamamento', 'embalsamar', 'preparacao do corpo', 'conservacao', 'formol', 'necromaquiagem', 'maquiagem'],
    links: [
      { label: 'Tanatopraxia', href: '/servicos/tanatopraxia' },
      { label: 'Plano Ônix', href: '/planos/plano-onix' },
    ],
    confirmar:
      'Cliente do Plano Fênix pode contratar tanatopraxia à parte? Qual o valor? Há casos em que a tanatopraxia é obrigatória (translado longo, por exemplo)?',
  },
  {
    id: 'roupa-para-o-velorio',
    category: 'velorio-e-sepultamento',
    question: 'O plano inclui a roupa para o velório?',
    answer:
      'No Plano Ônix, sim: ele inclui terno masculino ou roupa feminina, além da coroa de flores. No Plano Fênix, a roupa não faz parte da lista de itens.\n\nSe a família preferir vestir a pessoa com uma roupa de que ela gostava, avise a equipe no primeiro contato com o plantão. Ela orienta como proceder e o momento certo de entregar a peça.',
    keywords: ['roupa', 'terno', 'vestido', 'vestimenta', 'vestuario', 'mortalha', 'coroa de flores', 'vestir'],
    links: [{ label: 'Plano Ônix', href: '/planos/plano-onix' }],
    confirmar:
      'A família pode levar roupa própria em qualquer plano? No Plano Fênix, a Fênix vende a roupa à parte? A coroa de flores do Ônix é uma por atendimento?',
  },

  /* ===================== 7. Benefícios em vida ===================== */
  {
    id: 'beneficios-em-vida',
    category: 'beneficios-em-vida',
    question: 'O plano funerário tem benefícios em vida?',
    answer:
      'Sim. Os planos Fênix e Ônix dão acesso a clínicas e dentistas conveniados, com descontos em exames, consultas e procedimentos. É uma forma de usar o plano no dia a dia, e não só em um momento de perda.\n\nNão se trata de plano de saúde: o benefício é o desconto na rede conveniada. Ele passa a valer logo depois do pagamento da primeira mensalidade.',
    keywords: ['beneficios', 'desconto', 'clinica', 'dentista', 'consulta', 'exame', 'plano de saude', 'convenio', 'medico', 'odontologico', 'vantagens'],
    links: [{ label: 'Comparar os planos', href: '/planos/comparativo' }],
  },
  {
    id: 'como-usar-convenios',
    category: 'beneficios-em-vida',
    question: 'Como usar os descontos em clínicas e dentistas?',
    answer:
      'Depois do cadastro, você recebe o cartão de identificação do plano. Antes de marcar a consulta, o exame ou o procedimento, fale com a sua unidade da Fênix pelo telefone ou WhatsApp.\n\nA equipe informa quais clínicas e dentistas atendem pelo convênio na sua cidade e como se identificar para ter o desconto. O benefício vale a partir da primeira mensalidade paga.',
    keywords: ['como usar', 'marcar consulta', 'agendar', 'carteirinha', 'cartao do plano', 'desconto consulta', 'usar convenio', 'desconto exame'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Como o cliente usa o convênio: apresenta o cartão do plano direto na clínica ou precisa de guia/autorização da Fênix? Os dependentes também têm direito aos descontos?',
  },
  {
    id: 'carencia-clinicas-e-dentistas',
    category: 'beneficios-em-vida',
    question: 'Os descontos em clínicas e dentistas têm carência?',
    answer:
      'Não há espera de 90 dias para esse benefício. Os descontos em clínicas e dentistas conveniados valem de imediato, assim que a primeira mensalidade é paga.\n\nA carência de 90 dias, contada a partir da adesão, vale apenas para o serviço funerário. Ou seja: a família já pode começar a usar o plano enquanto esse prazo corre.',
    keywords: ['carencia medico', 'carencia dentista', 'imediato', 'quando posso usar', 'primeira mensalidade', 'usar na hora', 'carencia consulta'],
    links: [{ label: 'Fazer a Inscrição Digital', href: '/inscricao' }],
  },
  {
    id: 'clinicas-conveniadas',
    category: 'beneficios-em-vida',
    question: 'Quais clínicas e dentistas são conveniados?',
    answer:
      'A lista de clínicas e dentistas conveniados é informada pela unidade responsável pelo seu plano, que conhece os parceiros de cada cidade.\n\nFale com a Fênix de Aparecida de Goiânia, Catalão ou Ipameri pelo telefone ou WhatsApp e diga qual especialidade você procura. A equipe indica os parceiros disponíveis e explica como conseguir o desconto em exames, consultas e procedimentos.',
    keywords: ['quais clinicas', 'lista de clinicas', 'rede conveniada', 'parceiros', 'laboratorio', 'especialidades', 'oculista', 'ortodontia', 'quanto de desconto'],
    links: [
      { label: 'Unidade de Aparecida de Goiânia', href: '/funeraria-aparecida-de-goiania' },
      { label: 'Unidade de Catalão', href: '/funeraria-catalao' },
      { label: 'Unidade de Ipameri', href: '/funeraria-ipameri' },
    ],
    confirmar:
      'Quais são as clínicas e dentistas conveniados em cada cidade e qual o percentual de desconto? A lista pode ser publicada no site?',
  },

  /* ===================== 8. Contratação ===================== */
  {
    id: 'contratar-sem-ir-a-unidade',
    category: 'contratacao',
    question: 'Preciso ir até uma unidade para contratar o plano?',
    answer:
      'Não. Pela inscrição digital você preenche os dados do titular e dos dependentes direto no site, em poucos minutos, e conclui a adesão pelo WhatsApp com a unidade mais próxima. Se preferir o atendimento presencial, é só procurar uma das nossas três unidades.',
    keywords: ['contratar online', 'pela internet', 'sem sair de casa', 'como contratar', 'fazer plano', 'aderir', 'assinar', 'contratar pelo celular', 'whatsapp'],
    links: [{ label: 'Fazer a Inscrição Digital', href: '/inscricao' }],
    home: true,
  },
  {
    id: 'inscricao-digital',
    category: 'contratacao',
    question: 'Como funciona a Inscrição Digital?',
    answer:
      'A Inscrição Digital é o formulário de adesão do site. Você escolhe o plano, preenche os dados do titular, informa os dependentes com o parentesco de cada um e define o melhor dia de vencimento e a forma de pagamento da mensalidade.\n\nAo final, o site abre o WhatsApp com os dados já organizados, e você conclui a adesão com a unidade de sua preferência: Aparecida de Goiânia, Catalão ou Ipameri. Leva poucos minutos.',
    keywords: ['inscricao digital', 'formulario', 'cadastro', 'cadastrar', 'passo a passo', 'adesao online', 'preencher', 'inscricao'],
    links: [{ label: 'Fazer a Inscrição Digital', href: '/inscricao' }],
    confirmar:
      'Depois do envio pelo WhatsApp, quais são os passos até o contrato valer (assinatura, envio de documentos, pagamento da adesão)? A partir de que data conta a carência?',
  },
  {
    id: 'contratar-presencialmente',
    category: 'contratacao',
    question: 'Posso contratar o plano pessoalmente?',
    answer:
      'Sim. Você pode ir a qualquer uma das três unidades e fazer a adesão com a nossa equipe.\n\nAparecida de Goiânia (matriz): Av. B, s/n – St. Araguaia. Catalão: R. Margarida Silva, 48 – Elias Safatle. Ipameri: R. Vitorino Benvinhati, 30 – Dom Vital.\n\nLeve os seus documentos e os dados dos dependentes, como nome completo e CPF. Se preferir, ligue antes para combinar o melhor horário.',
    keywords: ['presencial', 'pessoalmente', 'endereco', 'loja', 'escritorio', 'onde fica', 'ir ate a unidade', 'atendimento presencial'],
    links: [
      { label: 'Unidade de Aparecida de Goiânia', href: '/funeraria-aparecida-de-goiania' },
      { label: 'Unidade de Catalão', href: '/funeraria-catalao' },
      { label: 'Unidade de Ipameri', href: '/funeraria-ipameri' },
    ],
    confirmar:
      'Qual o horário de atendimento comercial (contratação) de cada unidade? Quais documentos levar para contratar presencialmente? Há vendedor/visita em domicílio?',
  },
  {
    id: 'cartao-do-plano',
    category: 'contratacao',
    question: 'Como recebo o cartão do plano?',
    answer:
      'Depois que o cadastro é concluído, você recebe em casa o cartão de identificação do plano. Guarde-o em um lugar que a família conheça: ele ajuda a equipe a localizar o contrato rapidamente quando for preciso.\n\nSe o cartão demorar, for perdido ou tiver algum dado errado, avise a sua unidade pelo telefone ou WhatsApp. A equipe verifica e orienta o que fazer.',
    keywords: ['cartao', 'carteirinha', 'cartao do plano', 'segunda via', 'perdi o cartao', 'identificacao', 'receber cartao', 'contrato'],
    links: [{ label: 'Falar com uma unidade', href: '/contato' }],
    confirmar:
      'Em quanto tempo o cartão do plano chega e como é entregue? Há cartão para cada dependente? Como pedir 2ª via e há custo?',
  },

  /* ===================== 9. Sobre a Fênix ===================== */
  {
    id: 'autorizacao',
    category: 'sobre-a-fenix',
    question: 'A Fênix Funerária é autorizada a operar?',
    answer:
      'Sim. A Fênix atua há mais de 20 anos no interior de Goiás e opera sob autorização do Ministério da Justiça, registrada no certificado n.º 07/001/98.\n\nSe quiser conhecer a empresa antes de contratar, visite uma das nossas unidades em Aparecida de Goiânia, Catalão ou Ipameri.',
    keywords: ['autorizada', 'confiavel', 'e confiavel', 'registro', 'ministerio da justica', 'certificado', 'legalizada', 'golpe', 'empresa seria', 'cnpj'],
    links: [{ label: 'Telefones e contato', href: '/contato' }],
  },
  {
    id: 'cidades-atendidas',
    category: 'sobre-a-fenix',
    question: 'Em quais cidades a Fênix Funerária atende?',
    answer:
      'Temos três unidades próprias em Goiás: Aparecida de Goiânia, que é a matriz, além das filiais de Catalão e Ipameri. A cobertura de translado chega a todo o estado de Goiás e a Brasília no Plano Ônix, e a até 280 km no Plano Fênix.',
    keywords: ['cidades', 'onde atende', 'unidades', 'aparecida de goiania', 'goiania', 'catalao', 'ipameri', 'goias', 'filial', 'matriz', 'perto de mim'],
    links: [
      { label: 'Unidade de Aparecida de Goiânia', href: '/funeraria-aparecida-de-goiania' },
      { label: 'Unidade de Catalão', href: '/funeraria-catalao' },
      { label: 'Unidade de Ipameri', href: '/funeraria-ipameri' },
    ],
    home: true,
  },
  {
    id: 'todas-as-religioes',
    category: 'sobre-a-fenix',
    question: 'A Fênix atende famílias de todas as religiões?',
    answer:
      'Sim. Atendemos famílias católicas, evangélicas, espíritas, de religiões de matriz africana e também quem não segue nenhuma religião. Cada rito e cada tradição de despedida é respeitado integralmente pela nossa equipe.\n\nSe a família tiver um pedido específico para a cerimônia, basta avisar no primeiro contato com o plantão.',
    keywords: ['religiao', 'catolico', 'evangelico', 'espirita', 'umbanda', 'candomble', 'ateu', 'culto', 'missa', 'cerimonia', 'rito'],
    links: [{ label: 'Sala de velório', href: '/servicos/sala-de-velorio' }],
  },
  {
    id: 'ha-quanto-tempo-existe',
    category: 'sobre-a-fenix',
    question: 'Há quanto tempo a Fênix Funerária existe?',
    answer:
      'A Fênix Funerária atua há mais de 20 anos em Goiás e já atendeu mais de 170 mil pessoas. Nesse tempo, manteve o mesmo compromisso: ser, como diz o nosso lema, a amiga certa nas horas incertas.\n\nHoje são três unidades próprias — Aparecida de Goiânia (matriz), Catalão e Ipameri — com atendimento 24 horas, todos os dias, para famílias de todas as religiões.',
    keywords: ['historia', 'quanto tempo', 'anos de mercado', 'tradicao', 'quem somos', 'sobre', 'experiencia', 'fundacao'],
    links: [{ label: 'Blog da Fênix', href: '/blog' }],
  },
  {
    id: 'telefones-do-plantao',
    category: 'sobre-a-fenix',
    question: 'Quais são os telefones do plantão 24 horas?',
    answer:
      'O plantão funciona 24 horas por dia, todos os dias, inclusive de madrugada, nos fins de semana e nos feriados.\n\nAparecida de Goiânia (matriz): (62) 3283-0202. Catalão: plantão (64) 99965-4683 e comercial (64) 99224-3622. Ipameri: plantão (64) 99283-9592 e fixo (64) 3491-3702.\n\nSe preferir escrever, a página de contato leva ao WhatsApp da unidade mais próxima.',
    keywords: ['telefone', 'numero', 'plantao', '24 horas', 'contato', 'whatsapp', 'ligar', 'madrugada', 'feriado', 'fim de semana', 'domingo', 'zap'],
    links: [{ label: 'Telefones e contato', href: '/contato' }],
  },
];
