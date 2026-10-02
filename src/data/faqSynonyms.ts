/**
 * Grupos de termos equivalentes para a busca; tudo minúsculo e SEM acento.
 *
 * A busca deve normalizar o que o visitante digita (minúsculas, sem acento)
 * antes de comparar. Cada grupo reúne o termo correto, o jeito que o público
 * fala e os erros de digitação mais comuns.
 */
export const FAQ_SYNONYMS: string[][] = [
  ['caixao', 'urna', 'ataude', 'esquife', 'caxao'],
  ['traslado', 'translado', 'transporte', 'transporte do corpo', 'remocao', 'levar o corpo', 'buscar o corpo', 'carro funerario', 'tranlado', 'traslados'],
  ['velorio', 'sala', 'sala de velorio', 'capela', 'velar', 'despedida', 'cerimonia', 'velorios'],
  ['falecer', 'morrer', 'obito', 'falecimento', 'morte', 'faleceu', 'morreu', 'perda', 'luto', 'falescimento', 'falecido'],
  ['mensalidade', 'valor', 'preco', 'quanto custa', 'custo', 'parcela', 'prestacao', 'quanto e', 'tabela', 'mensalidae'],
  ['dependente', 'familia', 'parente', 'familiar', 'agregado', 'beneficiario', 'dependete', 'dependentes', 'dependende'],
  ['funeraria', 'funerario', 'funeral', 'plano funerario', 'plano funeral', 'assistencia funeral', 'auxilio funeral', 'funenaria', 'funeraia'],
  ['carencia', 'prazo', 'espera', 'tempo de espera', 'quando comeca a valer', '90 dias', 'carensia', 'carecia'],
  ['tanatopraxia', 'tanato', 'embalsamamento', 'embalsamar', 'preparacao do corpo', 'conservacao do corpo', 'tanatopraxa', 'tanatoplaxia'],
  ['sepultamento', 'enterro', 'enterrar', 'sepultar', 'cemiterio', 'jazigo', 'tumulo', 'gaveta', 'sepultura', 'semiterio', 'cova'],
  ['cremacao', 'cremar', 'crematorio', 'cinzas', 'cremasao'],
  ['pagamento', 'pagar', 'pix', 'boleto', 'cartao de credito', 'carne', 'cobrador', 'cobranca', 'vencimento'],
  ['atraso', 'atrasar', 'atrasada', 'multa', 'juros', 'inadimplencia', 'devendo', 'em debito'],
  ['cancelar', 'cancelamento', 'desistir', 'desistencia', 'rescisao', 'sair do plano', 'cancela'],
  ['reajuste', 'aumento', 'aumentar', 'correcao', 'subir o valor', 'reajusti'],
  ['adesao', 'taxa de adesao', 'entrada', 'taxa', 'matricula'],
  ['contratar', 'contratacao', 'aderir', 'fazer o plano', 'assinar', 'cadastro', 'cadastrar', 'inscricao', 'inscricao digital', 'inscrever'],
  ['clinica', 'dentista', 'medico', 'consulta', 'exame', 'convenio', 'conveniado', 'desconto', 'odonto', 'odontologico', 'saude'],
  ['documento', 'documentos', 'documentacao', 'certidao', 'certidao de obito', 'declaracao de obito', 'atestado de obito', 'cartorio', 'papelada', 'sertidao'],
  ['telefone', 'contato', 'whatsapp', 'zap', 'numero', 'ligar', 'plantao', '24 horas', '24h', 'atendimento'],
  ['unidade', 'endereco', 'cidade', 'filial', 'matriz', 'aparecida de goiania', 'aparecida', 'goiania', 'catalao', 'ipameri', 'onde fica'],
  ['roupa', 'terno', 'vestido', 'vestimenta', 'vestuario', 'mortalha'],
  ['flores', 'coroa', 'coroa de flores', 'ornamentacao', 'arranjo', 'velas', 'paramentos'],
  ['pais', 'pai', 'mae', 'sogro', 'sogra', 'sogros', 'avo', 'idoso', 'idosa'],
  ['cartao', 'carteirinha', 'cartao do plano', 'identificacao', 'carteira'],
];
