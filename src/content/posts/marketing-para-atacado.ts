import type { Post } from "../tipos";

const post: Post = {
  slug: "marketing-para-atacado",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "marketing para atacado",
  titulo: "Marketing para atacado: como atrair lojista e fazer o revendedor voltar a comprar | Domous",
  h1: "Marketing para atacado: como atrair lojista e fazer o revendedor voltar",
  descricao:
    "Marketing para atacado que vende pra lojista e revendedor: campanha por perfil de comprador, vendedor no WhatsApp com carteira, recompra e medição do pedido.",
  resposta:
    "O marketing para atacado funciona quando trata o lojista e o revendedor como clientes de longo prazo: campanha separada por perfil de comprador, anúncio que leva pra um vendedor no WhatsApp com carteira própria e um processo de recompra que avisa a hora de repor estoque. A medida que manda é o pedido, ligado à campanha que trouxe o cliente, e quanto esse cliente compra ao longo dos meses.",
  secoes: [
    {
      titulo: "O que muda no marketing quando o cliente é lojista",
      paragrafos: [
        "Quem compra no atacado compra pra revender. O lojista quer saber se o produto gira na prateleira dele, qual é a margem, qual o pedido mínimo, o prazo de pagamento e em quantos dias a mercadoria chega. Foto bonita ajuda, mas a decisão sai dessas contas.",
        "Outra diferença: o primeiro pedido costuma ser pequeno, um teste. O dinheiro do atacado está na segunda, na quinta e na vigésima compra. Por isso o marketing precisa olhar pra duas coisas ao mesmo tempo: trazer o lojista novo e fazer o lojista atual voltar.",
        "Se o teu atacado também vende pra obra, pra profissional ou pro consumidor final, vale ler o nosso guia de marketing para distribuidora, que trata desse público. Aqui o foco é quem compra pra revender.",
      ],
    },
    {
      titulo: "Passo 1: separar a campanha por perfil de comprador",
      paragrafos: [
        "Uma loja de bairro que está abrindo, uma rede com cinco unidades e uma revendedora que vende pelo Instagram de casa têm dúvidas diferentes. Colocar todo mundo no mesmo anúncio deixa a mensagem genérica e o vendedor perde tempo com quem não tem perfil.",
        "O jeito que a gente monta:",
      ],
      itens: [
        "Liste de dois a quatro perfis de comprador que mais compram de você hoje, com ticket e frequência de cada um",
        "Faça um criativo por perfil, falando da dor dele: giro de estoque pra loja, pedido mínimo baixo pra quem está começando, condição de rede pra quem tem várias unidades",
        "No Meta Ads, use o próprio criativo pra filtrar quem é lojista (\"pra quem tem loja\", \"pedido mínimo de\", \"tabela de revenda\") e deixe a segmentação mais aberta",
        "No Google Ads, anuncie nas buscas de quem procura fornecedor: \"fornecedor de\", \"atacado de\", \"distribuidor de\" + a tua categoria e a tua região de entrega",
        "Envie a lista de clientes atuais pro Meta e pro Google (público personalizado de lista de clientes na Meta e segmentação por lista de clientes no Google), com base legal na LGPD pra esse uso, e use como base pra achar empresas parecidas",
      ],
    },
    {
      titulo: "Passo 2: o anúncio leva pra um vendedor, com carteira",
      paragrafos: [
        "No atacado, o lojista quer um nome. Ele quer saber quem vai atender, quem resolve quando a entrega atrasa e pra quem mandar a foto da prateleira vazia. Por isso o anúncio vai pro WhatsApp e a conversa cai num vendedor que fica com aquele cliente.",
        "Alguns cuidados que fazem diferença:",
      ],
      itens: [
        "Distribuição automática das conversas novas entre os vendedores, com regra clara de carteira (por região, por perfil ou por rodízio)",
        "Perguntas de qualificação logo no começo: CNPJ, cidade, tipo de loja e o que ele já vende",
        "Tabela de revenda ou catálogo pronto pra enviar. O WhatsApp Business tem catálogo de produtos nativo, que pode ser compartilhado dentro da conversa",
        "Meta de tempo de resposta acompanhada de perto. Lead esfria rápido, e lojista que pediu tabela costuma pedir pra mais de um fornecedor no mesmo dia",
        "Etiqueta de origem em cada conversa (campanha, perfil e vendedor), pra saber depois de onde veio cada cliente",
      ],
    },
    {
      titulo: "Passo 3: transformar o primeiro pedido em recompra",
      paragrafos: [
        "Recompra é onde o atacado ganha dinheiro, e ela raramente acontece sozinha. Cada cliente tem um ciclo: tem lojista que repõe toda semana, tem quem compra uma vez por mês e tem quem só aparece na alta temporada. O ERP já sabe esse ciclo. O trabalho é transformar isso em rotina pro vendedor.",
      ],
      itens: [
        "Lista diária no CRM com os clientes que passaram do prazo normal de recompra",
        "Mensagem do vendedor avisando lançamento, reposição de item que gira e condição do mês",
        "Conteúdo que ajuda o lojista a vender: foto pronta pra rede social, vídeo do produto, dica de exposição na loja",
        "Anúncio de remarketing pra clientes que compraram e sumiram, com a cara do vendedor que atende a carteira",
        "Pergunta de pós-venda depois da primeira entrega, pra pegar problema cedo",
      ],
    },
    {
      titulo: "Passo 4: medir pelo pedido e pelo valor do cliente",
      paragrafos: [
        "Curtida, alcance e até número de conversas contam pouco no atacado. O que importa é quantos lojistas novos fizeram o primeiro pedido, quanto custou cada um (o CAC) e quanto eles compraram nos meses seguintes.",
        "Pra chegar nisso, a conversa precisa estar ligada à campanha, e o pedido do ERP precisa estar ligado à conversa. Com essa ponte, dá pra mandar o evento de compra de volta pro Meta pela API de Conversões e pro Google pela importação de conversões offline, e a campanha passa a buscar gente parecida com quem comprou de verdade.",
        "Um cuidado: o primeiro pedido pequeno faz o CAC parecer caro no mês. Olhe a conta em janela maior, de três ou seis meses, comparando o custo de trazer o lojista com a margem que ele deixou nas compras seguintes.",
      ],
    },
    {
      titulo: "Por onde começar",
      paragrafos: [
        "Se o teu atacado ainda não tem nada disso, a ordem que a gente costuma seguir é: organizar o WhatsApp com carteira e etiqueta de origem, montar a rotina de recompra com quem já é cliente e só então subir a verba pra trazer lojista novo. Anúncio caindo num atendimento desorganizado gasta verba e queima o nome da empresa com quem pediu tabela e não recebeu.",
        "A Domous é de João Pessoa e trabalha com distribuidores e atacadistas da Paraíba e de outros estados. Na página de distribuidores e atacado, em domous.com.br/segmentos/distribuidores-e-atacado/, está como a gente monta esse trabalho.",
      ],
    },
  ],
  faq: [
    {
      p: "Vale anunciar no Instagram pra atacado?",
      r: "Vale, desde que o criativo deixe claro que a oferta é pra quem revende, com pedido mínimo e condição de lojista. Assim o próprio anúncio filtra o consumidor final e o vendedor recebe menos conversa sem perfil.",
    },
    {
      p: "Atacado precisa de loja virtual B2B?",
      r: "Depende do volume e do tipo de cliente. Muito atacado vende bem com catálogo e vendedor no WhatsApp. A loja B2B com login e tabela de revenda costuma entrar quando há muito pedido de reposição simples, que o lojista prefere fazer sozinho.",
    },
    {
      p: "Como achar lojistas novos pra vender no atacado?",
      r: "Combinando anúncio pra quem busca fornecedor no Google, campanha no Meta com criativo pra lojista, público parecido com a tua lista de clientes e prospecção ativa do time comercial em lojas da tua região de entrega.",
    },
  ],
  servicos: ["consultoria-de-marketing-e-vendas", "trafego-pago", "crm-ia-whatsapp"],
  publicado: "2026-12-09",
  atualizado: "2026-12-09",
  fontes: [
    { nome: "Central de Ajuda do WhatsApp: Sobre o catálogo", url: "https://faq.whatsapp.com/405903568419894/?locale=pt_BR" },
    { nome: "Ajuda do Google Ads: Segmentação por lista de clientes", url: "https://support.google.com/google-ads/answer/7474166?hl=pt-BR" },
  ],
};

export default post;
