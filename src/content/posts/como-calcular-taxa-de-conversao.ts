import type { Post } from "../tipos";

const post: Post = {
  slug: "como-calcular-taxa-de-conversao",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "como calcular taxa de conversão",
  titulo: "Como calcular taxa de conversão do site e do WhatsApp, etapa por etapa | Domous",
  h1: "Como calcular taxa de conversão do site e do WhatsApp, etapa por etapa",
  descricao:
    "Como calcular taxa de conversão do site e do WhatsApp: defina a conversão, use a fórmula em cada etapa até a venda e ligue o resultado ao custo por cliente.",
  resposta:
    "Pra calcular taxa de conversão, divida o número de conversões pelo número de pessoas que tiveram a chance de converter, no mesmo período, e multiplique por 100. Com 40 conversas vindas de 2.000 visitas, a taxa é 2%. Pra quem vende pelo WhatsApp, o cálculo útil é por etapa: visita pra conversa, conversa pra orçamento e orçamento pra venda. É assim que você descobre onde o cliente está ficando pelo caminho.",
  secoes: [
    {
      titulo: "Qual é a fórmula da taxa de conversão?",
      paragrafos: [
        "Taxa de conversão = (conversões ÷ quem teve a chance de converter) × 100.",
        "A conta é simples. O que muda o resultado é o que entra em cima e embaixo da divisão. As duas pontas precisam ser do mesmo período e do mesmo recorte: se as conversões são de novembro e só do anúncio do Instagram, as visitas também precisam ser de novembro e só desse anúncio.",
        "Também vale decidir se o denominador é visita (sessão) ou pessoa (usuário). Uma pessoa pode entrar três vezes no site antes de chamar no WhatsApp. Contando por visita, a taxa fica menor; contando por pessoa, fica maior. As duas formas servem. O problema aparece quando o critério muda no meio do caminho e um mês é comparado com o outro.",
      ],
    },
    {
      titulo: "Passo 1: o que conta como conversão na tua empresa?",
      paragrafos: [
        "Conversão é a ação que você quer que a pessoa faça naquela etapa. Antes de calcular qualquer coisa, escreva numa linha o que conta. Pra uma loja virtual, costuma ser a compra. Pra quem vende pelo WhatsApp, a primeira conversão do site é a conversa iniciada, e a conversão final é a venda.",
        "No Google Analytics 4, as ações que você marca como importantes pro negócio se chamam eventos principais. No Google Ads, a conversão é o que a campanha usa pra otimizar lance e mostrar relatório. Se o clique no botão de WhatsApp não estiver configurado como evento, ele simplesmente não aparece na conta, e a taxa sai zerada ou errada.",
      ],
    },
    {
      titulo: "Passo 2: calcule a taxa em cada etapa até a venda",
      paragrafos: [
        "Uma taxa só, do clique até a venda, esconde o problema. Separando por etapa, cada número aponta pra uma área diferente da empresa. Um exemplo com números redondos, só pra mostrar a conta:",
      ],
      itens: [
        "Visita pra conversa: 2.000 visitas na página e 40 conversas no WhatsApp. 40 ÷ 2.000 × 100 = 2%. Esse número fala da página e da oferta",
        "Conversa pra orçamento: das 40 conversas, 20 pediram orçamento. 20 ÷ 40 × 100 = 50%. Esse fala da qualificação do público e do primeiro atendimento",
        "Orçamento pra venda: dos 20 orçamentos, 5 fecharam. 5 ÷ 20 × 100 = 25%. Esse fala do comercial, do preço e do follow-up",
        "Visita pra venda: 5 vendas em 2.000 visitas. 5 ÷ 2.000 × 100 = 0,25%. É o produto das três taxas de cima (2% × 50% × 25%)",
      ],
    },
    {
      titulo: "De onde vem cada número?",
      paragrafos: [
        "Visita sai do Google Analytics ou do relatório da página. Conversa precisa ser contada no WhatsApp, porque a conversa que o Meta reporta não é a mesma que chega no atendimento. A gente explica essa diferença em domous.com.br/blog/conversas-meta-ads-x-whatsapp/.",
        "Orçamento e venda moram no CRM ou na planilha do comercial. Se a equipe não registra de onde veio cada lead, a taxa de conversa pra venda vira estimativa. A regra que eu sigo é simples: cada número do cálculo tem uma fonte escrita, e a fonte não muda de um mês pro outro.",
      ],
    },
    {
      titulo: "Dá pra comparar com a média do mercado?",
      paragrafos: [
        "Eu evito. As médias que circulam na internet misturam setor, ticket, tipo de página e critério de conversão diferentes. Uma página de imóvel de alto padrão e uma página de delivery em João Pessoa não deveriam ter a mesma taxa, e nem dá pra saber se a média usou visita ou pessoa no denominador.",
        "A comparação que serve é com você mesmo: a taxa deste mês contra a do mês passado, uma página contra outra, um anúncio contra outro, sempre com o mesmo critério. Se a taxa de visita pra conversa caiu depois que a página mudou, a página é a primeira suspeita.",
      ],
    },
    {
      titulo: "Como ligar a taxa de conversão ao custo por cliente?",
      paragrafos: [
        "Taxa de conversão sozinha não paga conta. Ela importa porque mexe no custo por cliente (CAC). Seguindo o exemplo: se a mídia custou R$ 3.000 pra trazer as 2.000 visitas, o custo de mídia por venda é R$ 3.000 ÷ 5 = R$ 600.",
        "Agora imagine que o comercial passa a responder mais rápido e a taxa de orçamento pra venda sobe de 25% pra 30%. Com os mesmos 20 orçamentos, são 6 vendas, e o custo por venda cai pra R$ 500, sem mexer em um real da verba. É por isso que a gente olha a etapa do atendimento com o mesmo cuidado que olha a campanha.",
        "O cálculo completo do CAC, com ROAS e LTV, está em domous.com.br/blog/como-calcular-cac-roas-e-ltv/. E se a etapa fraca for a página, o guia de domous.com.br/blog/landing-page-que-converte/ mostra o que revisar primeiro.",
      ],
    },
  ],
  faq: [
    {
      p: "Qual a diferença entre taxa de conversão e CAC?",
      r: "Taxa de conversão mostra a porcentagem de pessoas que avançam de uma etapa pra outra. CAC mostra quanto custa, em reais, conquistar um cliente. A taxa ajuda a entender por que o CAC subiu ou caiu.",
    },
    {
      p: "Devo usar visitas ou visitantes pra calcular a taxa de conversão?",
      r: "Qualquer um dos dois funciona, desde que você use sempre o mesmo. Por visita a taxa tende a sair menor, porque a mesma pessoa pode visitar várias vezes antes de converter.",
    },
    {
      p: "Como calcular a taxa de conversão do WhatsApp?",
      r: "Divida as vendas fechadas pelas conversas recebidas no mesmo período e multiplique por 100. Pra achar o gargalo, separe também conversa pra orçamento e orçamento pra venda.",
    },
  ],
  servicos: ["mensuracao-e-painel", "landing-page-e-cro", "crm-ia-whatsapp"],
  publicado: "2026-12-14",
  atualizado: "2026-12-14",
  fontes: [
    { nome: "Central de Ajuda do Google Analytics: sobre os eventos e eventos principais", url: "https://support.google.com/analytics/answer/9322688?hl=pt-BR" },
    { nome: "Central de Ajuda do Google Ads: definição de eventos principais, conversões e compras", url: "https://support.google.com/google-ads/answer/6365?hl=pt-BR" },
  ],
};

export default post;
