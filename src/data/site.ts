// Dados da empresa. Tudo que aparece em mais de uma página (e no schema) sai daqui,
// pra nome, telefone e cidade ficarem idênticos em todo lugar.

export const site = {
  nome: 'Domous',
  assinatura: 'Business Performance',
  url: 'https://domous.com.br',
  descricao:
    'Agência de tráfego pago em João Pessoa. Meta Ads, Google Ads, loja virtual, CRM com IA no WhatsApp e consultoria comercial pra empresas que querem vender mais com previsibilidade.',
  cidade: 'João Pessoa',
  // Endereço e horário iguais aos do Perfil da Empresa no Google (nome, endereço e telefone batendo em todo lugar).
  endereco: 'Av. Cabo Branco, 1780, Lj 12',
  bairro: 'Cabo Branco',
  cep: '58045-010',
  horario: 'Segunda a sexta, das 8h às 18h, e sábado, das 8h às 13h, com reunião marcada antes',
  uf: 'PB',
  telefone: '+55 83 98119-5186',
  telefoneE164: '+5583981195186',
  whatsapp: '5583981195186',
  email: 'domousc@gmail.com',
  cnpj: '66.244.263/0001-54',
  instagram: 'https://instagram.com/domousc',
  instagramKairo: 'https://instagram.com/kairolucas',
  linkedin: 'https://www.linkedin.com/company/domous/',
  siteKairo: 'https://kairolucas.com.br',
  // Perfil da Empresa no Google: link de compartilhamento e entidade no Knowledge Graph.
  perfilGoogle: 'https://share.google/3kNFDtsUK3zCNFAeR',
  entidadeGoogle: 'https://www.google.com/search?kgmid=/g/11vjtwtvm2',
  areaAtendida: ['João Pessoa', 'Cabedelo', 'Bayeux', 'Santa Rita', 'Campina Grande', 'Paraíba', 'Nordeste', 'Brasil'],
  empresasAtendidas: '+70',
  vendasGeradas: '+R$ 50 milhões',
};

// Link de WhatsApp com a origem marcada no fim da mensagem, igual à landing,
// pra saber de qual página o contato veio.
export function wa(texto: string, origem: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${texto} [site-${origem}]`)}`;
}
