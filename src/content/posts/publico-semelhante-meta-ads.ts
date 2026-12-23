import type { Post } from "../tipos";

const post: Post = {
  slug: "publico-semelhante-meta-ads",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "público semelhante meta ads",
  titulo: "Público semelhante no Meta Ads: qual lista usar e como criar | Domous",
  h1: "Público semelhante no Meta Ads: qual lista usar e como criar",
  descricao:
    "Público semelhante no Meta Ads: o que é, qual lista de origem dá resultado, como subir a lista de clientes com segurança e como ele funciona junto do Advantage+.",
  resposta:
    "Público semelhante no Meta Ads é um público que a Meta monta com pessoas parecidas com uma lista que você entrega, como clientes que já compraram. A lista de origem precisa ter pelo menos 100 pessoas do país, e quanto mais ela se parece com o cliente que dá lucro, melhor o semelhante. Hoje, com o Advantage+ ligado, ele entra como sugestão pro algoritmo, e por isso a qualidade da lista pesa mais que a porcentagem escolhida.",
  secoes: [
    {
      titulo: "O que é público semelhante no Meta Ads?",
      paragrafos: [
        "É um jeito de pedir pra Meta: \"acha mais gente parecida com essas pessoas aqui\". Você entrega uma origem (lista de clientes, quem conversou com a empresa, quem comprou pelo site) e a Meta procura no país pessoas com comportamento parecido.",
        "Você escolhe uma porcentagem. Em 1% ficam as pessoas mais parecidas com a origem. Conforme a porcentagem sobe, o público cresce e a semelhança diminui. Na documentação da Meta, um semelhante pode levar de 1 a 6 horas pra ficar pronto e é atualizado a cada 3 dias enquanto estiver em uso num conjunto de anúncios.",
      ],
    },
    {
      titulo: "Qual lista de origem usar?",
      paragrafos: [
        "Aqui mora quase todo o resultado. O semelhante copia o perfil da origem. Se a origem é de seguidor do Instagram, a Meta vai buscar gente com cara de seguidor, que curte e comenta e muitas vezes nunca compra. Se a origem é de quem pagou, ela busca gente com cara de comprador.",
        "A ordem que a gente usa, da melhor pra pior:",
      ],
      itens: [
        "Clientes que compraram, de preferência os que compraram mais de uma vez ou deram mais margem",
        "Leads que viraram visita, proposta ou orçamento aprovado (bom pra construtora, clínica e venda de ticket alto)",
        "Pessoas que conversaram no WhatsApp e chegaram a uma etapa real do funil",
        "Visitantes do site com evento de compra ou de cadastro registrado pelo pixel",
        "Engajamento no Instagram e no Facebook, só quando não existe nada acima",
      ],
    },
    {
      titulo: "Quantas pessoas a lista precisa ter?",
      paragrafos: [
        "A regra da Meta pede pelo menos 100 pessoas da origem no país onde o anúncio vai rodar. Pra público montado a partir de conversões, o mínimo é de 100 conversões, e a própria Meta recomenda 200 ou mais.",
        "O mínimo deixa criar, mas não garante um semelhante bom. Uma lista de 100 compradores reais costuma ensinar mais que uma lista de 5 mil seguidores. Se a empresa vende pouco por mês, vale juntar o histórico de compras dos últimos anos ou subir um degrau no funil e usar quem chegou na proposta.",
      ],
    },
    {
      titulo: "Como subir a lista de clientes com segurança?",
      paragrafos: [
        "Lista de cliente é dado pessoal e entra na LGPD. Antes de subir, confira se a política de privacidade da empresa fala desse uso e se quem tem acesso à conta de anúncios precisa mesmo dela. O passo a passo:",
      ],
      itens: [
        "Exporte do CRM ou do sistema de vendas só o que a Meta usa pra cruzar: e-mail, telefone, nome, cidade",
        "Padronize: e-mail em minúsculas e sem espaço, telefone só com números e com o código do país (55) e o DDD",
        "No Gerenciador, vá em Públicos, crie um público personalizado do tipo lista de clientes e suba o arquivo",
        "Se for subir por integração ou API, confira que e-mail e telefone saem em hash SHA-256, que é o formato que a Meta exige",
        "Com o público personalizado pronto, crie o semelhante a partir dele e escolha a porcentagem",
        "Apague o arquivo da sua máquina depois de subir",
      ],
    },
    {
      titulo: "Como o público semelhante convive com o Advantage+?",
      paragrafos: [
        "Hoje o Advantage+ público vem ligado por padrão. Nesse modo, o semelhante entra como sugestão: a Meta começa por ele e pode entregar pra gente fora dele quando acha que vai converter melhor. Se você voltar pras opções de público originais, o semelhante passa a funcionar como limite, e ainda assim a expansão do semelhante pode levar o anúncio um pouco além da porcentagem.",
        "Na prática, isso muda o foco. A porcentagem perdeu peso, porque o algoritmo vai além dela de qualquer jeito. O que continua pesando é a origem: um sinal bom de comprador dá um ponto de partida melhor pra máquina. E, como a gente sempre fala, no Meta Ads atual o criativo também segmenta. Semelhante bom com anúncio genérico rende pouco.",
      ],
    },
    {
      titulo: "Um exemplo em João Pessoa",
      paragrafos: [
        "Pensa numa loja de móveis planejados em João Pessoa que vende pelo WhatsApp. Ela tem dois anos de pedidos no sistema. Em vez de criar semelhante de quem segue o perfil, ela separa os clientes que fecharam projeto completo, sobe essa lista e usa o semelhante como sugestão numa campanha de mensagem, com criativos de ambiente pronto e depoimento de cliente.",
        "O teste que a gente faria: um conjunto com Advantage+ sem sugestão e outro com o semelhante de compradores como sugestão, mesmo criativo, mesma verba. Quem decide o vencedor é o custo por cliente que fechou no WhatsApp, medido no CRM. Custo por conversa do Gerenciador sozinho não decide.",
      ],
    },
  ],
  faq: [
    {
      p: "Qual o tamanho mínimo da lista pra criar público semelhante?",
      r: "Pela regra da Meta, a origem precisa ter pelo menos 100 pessoas do país do anúncio. Dá pra criar com isso, mas uma lista maior e só de compradores tende a gerar um semelhante melhor.",
    },
    {
      p: "Quanto tempo o público semelhante demora pra ficar pronto?",
      r: "A documentação da Meta fala de 1 a 6 horas pra ele ficar completo. Depois, enquanto estiver num conjunto de anúncios, ele é atualizado a cada 3 dias.",
    },
    {
      p: "Público semelhante ainda funciona com o Advantage+?",
      r: "Funciona como sugestão. O Advantage+ parte do semelhante e pode ir além dele quando acha gente com mais chance de converter, por isso a qualidade da lista de origem importa mais que a porcentagem.",
    },
    {
      p: "É melhor usar 1% ou uma porcentagem maior?",
      r: "Em 1% ficam as pessoas mais parecidas com a origem, e é o ponto de partida mais usado. Com Advantage+ ligado, a diferença entre porcentagens diminui, então vale testar com o custo por cliente como régua.",
    },
  ],
  servicos: ["meta-ads", "mensuracao-e-painel", "crm-ia-whatsapp"],
  publicado: "2026-12-23",
  atualizado: "2026-12-23",
  fontes: [
    { nome: "Meta for Developers: Lookalike Audiences (origem mínima, tempo de criação e atualização)", url: "https://developers.facebook.com/docs/marketing-api/audiences/guides/lookalike-audiences" },
    { nome: "Meta for Developers: Customer File Custom Audiences (hash SHA-256 e padronização dos dados)", url: "https://developers.facebook.com/docs/marketing-api/audiences/guides/custom-audiences" },
    { nome: "Jon Loomer: Advantage+ Audience vs. Original Audiences", url: "https://www.jonloomer.com/advantage-audience-vs-original-audiences/" },
  ],
};

export default post;
