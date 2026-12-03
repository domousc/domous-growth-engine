import type { Post } from "../tipos";

const post: Post = {
  slug: "crm-para-whatsapp",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "crm whatsapp",
  titulo: "CRM WhatsApp: o que precisa ter e como escolher pra vender mais | Domous",
  h1: "CRM WhatsApp: o que precisa ter e como escolher pra vender mais",
  descricao:
    "CRM WhatsApp: o que a ferramenta precisa ter (vários atendentes, funil, origem do lead, API oficial, IA) e como escolher e ligar a venda de volta no Meta.",
  resposta:
    "Um CRM WhatsApp junta as conversas do WhatsApp da empresa num sistema que organiza cada cliente num funil de vendas. Ele precisa ter vários atendentes no mesmo número, etapas de funil, registro de onde veio cada lead e conexão com a API oficial do WhatsApp. Escolha pelo jeito que o seu time vende e confira se ele consegue devolver a venda pro Meta, pra você saber quanto custou cada cliente.",
  secoes: [
    {
      titulo: "O que é um CRM pra WhatsApp?",
      paragrafos: [
        "CRM é o sistema onde a empresa guarda o histórico de cada cliente: quem é, o que pediu, em que etapa da compra está e quem do time está cuidando. O CRM pra WhatsApp faz isso dentro da conversa. Cada mensagem que chega vira um contato com dono, etapa e próximo passo.",
        "Pra quem vende pelo WhatsApp, isso resolve um problema que todo gestor conhece. As conversas ficam espalhadas no celular de cada vendedor, ninguém sabe quantas viraram orçamento e, quando o vendedor sai da empresa, a carteira vai junto.",
      ],
    },
    {
      titulo: "O WhatsApp Business sozinho já não resolve?",
      paragrafos: [
        "Pra uma operação pequena, resolve bem. O app WhatsApp Business é gratuito e tem etiquetas, catálogo, mensagem de saudação, ausência e respostas rápidas. Segundo a central de ajuda do WhatsApp, dá pra usar a mesma conta em até quatro aparelhos conectados, além do celular principal.",
        "Os limites aparecem quando o time cresce ou quando a empresa começa a anunciar. O app não distribui conversa entre vendedores, não mostra um funil com números e não liga a venda ao anúncio que trouxe o cliente. Etiqueta ajuda a organizar, mas depende de alguém lembrar de marcar. Quando você precisa responder \"quantas vendas a campanha de março trouxe\", o app não responde.",
      ],
    },
    {
      titulo: "O que um CRM pra WhatsApp precisa ter?",
      paragrafos: [
        "Antes de olhar preço ou tela bonita, confira se a ferramenta faz estas seis coisas:",
      ],
      itens: [
        "Vários atendentes no mesmo número, com distribuição automática das conversas e histórico que fica com a empresa",
        "Funil de vendas com etapas que fazem sentido pro seu negócio (novo contato, qualificado, orçamento enviado, negociação, venda, perdido)",
        "Origem do lead registrada sozinha: de qual anúncio, campanha ou página a pessoa veio",
        "Conexão pela API oficial do WhatsApp Business, fornecida pela Meta ou por um parceiro dela",
        "Atendente de IA ou automação que responde na hora, faz as perguntas de qualificação e passa a conversa pro vendedor",
        "Relatório por vendedor e por origem, com tempo de resposta, conversas, orçamentos e vendas",
      ],
    },
    {
      titulo: "Por que a API oficial importa tanto?",
      paragrafos: [
        "A API oficial é o jeito autorizado pela Meta de ligar o WhatsApp da empresa a um sistema. É ela que permite vários atendentes, automação e o registro da origem do lead sem gambiarra. Ferramentas que espelham o WhatsApp Web por fora da API correm o risco de bloqueio do número, e o número é o ativo comercial da empresa.",
        "A API tem custo próprio. A Meta cobra por mensagem, conforme a categoria (marketing, utilidade, autenticação e atendimento) e o país. As regras de cobrança mudaram nos últimos anos, então confira a tabela atual na página de preços da plataforma antes de fazer a conta. O CRM costuma cobrar à parte pela ferramenta.",
      ],
    },
    {
      titulo: "Como ligar a venda do WhatsApp de volta no Meta?",
      paragrafos: [
        "Essa é a parte que separa CRM de agenda de contatos. Quando alguém clica num anúncio de clique para o WhatsApp, a API recebe um identificador único daquele clique (o ctwa_clid). O CRM guarda esse código junto com a conversa.",
        "Quando a venda fecha, o CRM manda um evento de compra pra Meta pela API de Conversões para mensagens, com o identificador e o valor. A Meta passa a saber quais anúncios trouxeram venda de verdade, e você consegue comparar o que o Meta reporta como conversa com o que virou cliente.",
        "Na prática, pergunte ao fornecedor se a ferramenta envia o evento de compra com o identificador do clique, se você define em qual etapa do funil o evento dispara e se dá pra informar o valor da venda. Se a resposta for vaga, o painel vai continuar mostrando custo por conversa, e a gente sabe que conversa não paga boleto.",
      ],
    },
    {
      titulo: "Como escolher o CRM pra sua empresa?",
      paragrafos: [
        "Comece pelo processo e só depois olhe a ferramenta. Desenhe no papel as etapas que um cliente passa hoje, do primeiro contato até o pagamento, e quem do time cuida de cada uma. O CRM certo é o que encaixa nesse desenho sem obrigar o time a trabalhar de um jeito que ele não trabalha.",
        "Depois, faça um teste com uma campanha pequena. Rode o anúncio, acompanhe as conversas no CRM por algumas semanas e veja se o funil fecha com o que o financeiro registrou de venda. Num exemplo de João Pessoa: uma loja de móveis que anuncia pra Manaíra e Altiplano deveria conseguir ver, no fim do mês, quantos clientes cada bairro trouxe e quanto custou cada um.",
        "Três sinais de alerta na escolha:",
      ],
      itens: [
        "A ferramenta não usa a API oficial ou o vendedor não sabe explicar como conecta",
        "O número de WhatsApp ou os dados dos clientes ficam no nome do fornecedor",
        "Não existe forma de exportar o histórico se você trocar de sistema",
      ],
    },
  ],
  faq: [
    {
      p: "Existe CRM pra WhatsApp gratuito?",
      r: "Há planos gratuitos e versões de teste em várias ferramentas, geralmente com limite de usuários ou de recursos. Mesmo com o CRM gratuito, as mensagens pela API oficial seguem a cobrança da Meta.",
    },
    {
      p: "Posso usar CRM com o WhatsApp Business normal, sem API?",
      r: "Dá pra organizar o app com etiquetas e uma planilha, e isso funciona pra operação pequena. Pra vários atendentes, automação e medir a venda por anúncio, o caminho seguro é a API oficial.",
    },
    {
      p: "Qual o melhor CRM pra WhatsApp?",
      r: "O melhor é o que encaixa no processo de venda do seu time, usa a API oficial e devolve a venda pro Meta. Teste com uma campanha pequena antes de migrar toda a operação.",
    },
    {
      p: "Preciso trocar de número pra usar CRM no WhatsApp?",
      r: "Não necessariamente. O número atual pode ser migrado pra API oficial, mas a migração tem passos e regras próprias, então confira o processo com o fornecedor antes de mexer no número principal.",
    },
  ],
  servicos: ["crm-ia-whatsapp", "automacao-e-integracoes", "mensuracao-e-painel"],
  publicado: "2026-12-03",
  atualizado: "2026-12-03",
  fontes: [
    { nome: "WhatsApp: sobre aparelhos conectados no app WhatsApp Business", url: "https://faq.whatsapp.com/647349420360876" },
    { nome: "WhatsApp Business: recursos do app (etiquetas, catálogo, saudação, ausência e respostas rápidas)", url: "https://whatsappbusiness.com/products/business-app-features/" },
    { nome: "Meta for Developers: preços da WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
    { nome: "Meta for Developers: API de Conversões para mensagens (Conversions API for Business Messaging)", url: "https://developers.facebook.com/docs/marketing-api/conversions-api/business-messaging" },
  ],
};

export default post;
