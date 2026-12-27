import type { Post } from "../tipos";

const post: Post = {
  slug: "custo-por-lead",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "custo por lead",
  titulo: "Custo por lead: o que é, como calcular e por que olhar além dele | Domous",
  h1: "Custo por lead: o que é, como calcular e por que olhar além dele",
  descricao:
    "Custo por lead: o que é, a conta pra calcular, onde ver no Meta Ads e no Google Ads e por que comparar com custo por lead qualificado e custo por cliente.",
  resposta:
    "Custo por lead (CPL) é quanto você gasta, em média, pra conseguir um contato interessado: a verba do período dividida pelo número de leads que ela trouxe. Ele mostra se o anúncio está gerando conversa a um preço que cabe no teu negócio. Sozinho, porém, ele engana. O custo por lead precisa ser lido junto com o custo por lead qualificado e com o custo por cliente, que dizem se esse contato virou venda.",
  secoes: [
    {
      titulo: "O que é custo por lead?",
      paragrafos: [
        "Lead é a pessoa que levantou a mão: preencheu um formulário, mandou mensagem no WhatsApp a partir do anúncio ou pediu um orçamento. O custo por lead é o preço médio de cada um desses contatos.",
        "É uma das primeiras métricas que o empresário olha, porque aparece pronta no painel das plataformas. E faz sentido olhar: se o lead está caro demais pro teu ticket, a conta da campanha dificilmente fecha. O cuidado está em lembrar que lead é um contato, e contato ainda não pagou nada.",
      ],
    },
    {
      titulo: "Como calcular o custo por lead?",
      paragrafos: [
        "A conta é simples: valor investido no período dividido pelo número de leads do mesmo período. Os números abaixo são um exemplo pra ilustrar a conta, sem relação com média de mercado:",
      ],
      itens: [
        "Uma loja de móveis em João Pessoa investiu R$ 3.000 no mês em anúncios de mensagem pro WhatsApp",
        "A campanha gerou 150 conversas novas",
        "Custo por lead: R$ 3.000 ÷ 150 = R$ 20",
      ],
    },
    {
      titulo: "Onde ver o custo por lead no Meta Ads e no Google Ads?",
      paragrafos: [
        "No Gerenciador de Anúncios da Meta, a coluna Custo por resultado mostra o valor gasto por cada resultado do objetivo que você escolheu na campanha. Numa campanha de cadastro, o resultado é o lead do formulário. Numa campanha de mensagem, é a conversa iniciada. Por isso, esse número só pode ser comparado entre campanhas com o mesmo objetivo.",
        "No Google Ads, o equivalente é o custo por conversão. A ajuda do Google define o CPA médio como o custo total das conversões dividido pelo número de conversões. Ele só vira custo por lead se a conversão configurada for de fato um lead: formulário enviado, clique no WhatsApp ou ligação. Se a conta conta como conversão uma visita de página, o número fica bonito e não quer dizer nada.",
        "Um detalhe que a gente vê toda semana: a conversa que o Meta reporta nem sempre é a conversa que chega no WhatsApp. Vale contar no próprio WhatsApp ou no CRM quantas conversas novas chegaram e refazer a conta com esse número. É ele que diz quanto o lead custou de verdade.",
      ],
    },
    {
      titulo: "Por que olhar o custo por lead qualificado?",
      paragrafos: [
        "Nem todo lead tem perfil pra comprar. Tem quem só queria saber o preço, quem mora longe da área de entrega, quem clicou sem querer. Lead qualificado é o que tem perfil e interesse real, e cada empresa define o critério dela: orçamento pedido, visita marcada, região atendida, faixa de investimento.",
        "Voltando ao exemplo da loja: das 150 conversas, 40 pediram orçamento de um móvel específico. O custo por lead qualificado é R$ 3.000 ÷ 40 = R$ 75. Agora imagina uma segunda campanha com lead a R$ 12 e só 10 orçamentos em 250 conversas: o lead qualificado sai a R$ 300. A campanha do lead barato é a mais cara pra empresa, e ainda ocupa o vendedor com conversa que não anda.",
      ],
    },
    {
      titulo: "Custo por lead, custo por cliente e a métrica que paga a conta",
      paragrafos: [
        "O fim da linha é o custo por cliente, o CAC: quanto custou cada venda nova. Se a loja do exemplo fechou 8 vendas com os R$ 3.000, o custo por cliente da campanha foi R$ 375. Comparando com a margem de cada venda, o dono sabe se pode investir mais ou se precisa mexer em algo antes.",
        "A gente usa o custo por lead como termômetro do anúncio e o custo por cliente como decisão de verba. Quando o lead está barato e a venda não vem, o problema costuma estar depois do clique: tempo de resposta no WhatsApp, oferta ou atendimento. Explicamos como achar esse gargalo no post sobre lead caro ou atendimento lento, e a conta do CAC no guia de como calcular CAC, ROAS e LTV.",
      ],
    },
    {
      titulo: "Como acompanhar tudo isso sem planilha bagunçada?",
      paragrafos: [
        "O caminho mais confiável é marcar a origem de cada lead e acompanhar as etapas até a venda no mesmo lugar. Um roteiro que funciona pra maioria das empresas que vendem pelo WhatsApp:",
      ],
      itens: [
        "Definir por escrito o que é lead qualificado no teu negócio, antes de olhar qualquer número",
        "Registrar a origem de cada conversa (Meta, Google, indicação, orgânico) no CRM ou numa etiqueta",
        "Marcar as etapas: lead, qualificado, orçamento, venda",
        "Enviar essas etapas de volta pras plataformas, pela API de Conversões da Meta e pelas conversões offline do Google Ads, pra campanha aprender com quem compra",
        "Ver num painel, por campanha, o custo por lead, por lead qualificado e por cliente, lado a lado",
      ],
    },
  ],
  faq: [
    {
      p: "Qual é o custo por lead ideal?",
      r: "Depende do teu ticket, da margem e de quantos leads viram cliente. A forma segura de achar o teu número é partir do custo por cliente que o negócio aguenta e voltar etapa por etapa até o lead.",
    },
    {
      p: "Qual a diferença entre CPL e CPA?",
      r: "CPL é o custo de cada contato interessado. CPA é o custo de cada ação definida como conversão, que pode ser um lead, uma compra ou outra ação, conforme a configuração da conta.",
    },
    {
      p: "Como diminuir o custo por lead?",
      r: "Testar criativos com ângulos diferentes, deixar a página ou o formulário mais claro e revisar o público costumam mexer no custo por lead. Antes de cortar custo, confere se o lead mais barato continua virando orçamento e venda.",
    },
  ],
  servicos: ["mensuracao-e-painel", "trafego-pago"],
  publicado: "2026-12-27",
  atualizado: "2026-12-27",
  fontes: [
    { nome: "Ajuda do Google Ads: CPA médio (definição)", url: "https://support.google.com/google-ads/answer/6396841?hl=pt-BR" },
  ],
};

export default post;
