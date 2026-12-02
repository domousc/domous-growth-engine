import type { Post } from "../tipos";

const post: Post = {
  slug: "como-anunciar-no-google-shopping",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "como anunciar no google shopping",
  titulo: "Como anunciar no Google Shopping: do Merchant Center à primeira venda | Domous",
  h1: "Como anunciar no Google Shopping: do Merchant Center à primeira venda",
  descricao:
    "Como anunciar no Google Shopping: conta no Merchant Center, feed de produtos, listagem gratuita, campanha paga no Google Ads e os erros de preço e estoque.",
  resposta:
    "Pra anunciar no Google Shopping, você cria uma conta no Google Merchant Center, verifica e reivindica o site da loja e envia o feed com os produtos (título, preço, disponibilidade, imagem e link). Com o feed aprovado, os produtos já podem aparecer nas listagens gratuitas. Pra anúncio pago, vincule o Merchant Center ao Google Ads e crie uma campanha do Shopping ou Performance Max, sempre com preço e estoque iguais aos do site.",
  secoes: [
    {
      titulo: "O que é o Google Shopping e quem deve anunciar nele?",
      paragrafos: [
        "O Shopping é a vitrine de produtos do Google: aparece com foto, nome, preço e loja, tanto na aba Shopping quanto nos resultados da pesquisa. A pessoa vê o produto e o preço antes de clicar, então o clique chega mais perto da compra.",
        "Faz sentido pra quem vende produto com preço definido e checkout no site: e-commerce, loja de móveis, material de construção, distribuidor com loja online. Se a venda acontece toda no WhatsApp e o site não mostra preço, o Shopping tende a não servir. Nesse caso, uma campanha de pesquisa costuma ser o caminho.",
      ],
    },
    {
      titulo: "Passo 1: como criar e preparar o Merchant Center?",
      paragrafos: [
        "Tudo começa no Google Merchant Center, a ferramenta onde a loja entrega ao Google as informações dos produtos. O roteiro básico:",
      ],
      itens: [
        "Crie a conta com o e-mail da empresa e preencha as informações comerciais (nome da loja, endereço, contato)",
        "Verifique e reivindique o site. A verificação prova que você administra o domínio; a reivindicação liga os produtos à sua conta. Segundo a documentação do Google, só uma conta do Merchant Center pode reivindicar cada site",
        "Configure frete e devolução, com prazos e valores iguais aos que o cliente vê no checkout",
        "Envie os produtos: por planilha, por arquivo de feed ou pela integração da plataforma da loja. Muitas plataformas de loja virtual já têm conexão pronta com o Merchant Center",
      ],
    },
    {
      titulo: "Passo 2: como montar um feed de produtos que aparece?",
      paragrafos: [
        "O feed é a lista dos teus produtos com os atributos que o Google lê. No Shopping, você não escolhe palavra-chave: o Google decide quando mostrar o produto a partir do que está no feed. Por isso o feed bem feito é a campanha.",
        "Três atributos pedem mais cuidado:",
      ],
      itens: [
        "Título: aceita até 150 caracteres. O Google recomenda colocar o essencial no começo, porque as pessoas costumam notar só os primeiros 70. Escreva como o cliente busca: tipo do produto, marca, modelo e o detalhe que decide (cor, tamanho, material). \"Sofá retrátil 3 lugares linho cinza 2,30 m\" diz mais que \"Sofá Milano\"",
        "Preço: precisa ser igual ao da página do produto e ao do checkout, em reais. A regra do Merchant Center proíbe \"ver preço no carrinho\" e preço que muda conforme a localização de quem acessa",
        "Disponibilidade: em estoque, esgotado, pré-venda ou aguardando estoque, sempre batendo com o que a página mostra. Divergência entre feed e site é motivo de reprovação",
      ],
    },
    {
      titulo: "Listagem gratuita ou campanha paga: qual usar?",
      paragrafos: [
        "As duas. As listagens gratuitas chegaram ao Brasil em outubro de 2020 e usam o mesmo feed do Merchant Center: com o produto aprovado, ele pode aparecer na aba Shopping e em outros espaços do Google sem custo. É o primeiro teste e serve pra achar erro de feed antes de colocar verba.",
        "A campanha paga, feita no Google Ads, dá mais espaço e mais controle. Você vincula o Merchant Center ao Google Ads e escolhe entre dois tipos:",
      ],
      itens: [
        "Campanha do Shopping (padrão): você escolhe quais produtos entram, separa em grupos e controla lance e orçamento por grupo. Boa pra começar com os produtos que mais vendem e entender o custo por venda de cada um",
        "Performance Max: usa o mesmo catálogo, mas leva os produtos também pra YouTube, Display, Gmail e outros canais, com mais automação. Funciona melhor quando a conversão já está bem medida",
      ],
    },
    {
      titulo: "Passo 3: como criar a campanha do Shopping no Google Ads?",
      paragrafos: [
        "Com as contas vinculadas, o caminho no Google Ads é este:",
      ],
      itens: [
        "Nova campanha, objetivo de vendas e tipo Shopping",
        "Escolha a conta do Merchant Center. Atenção: o Google avisa que a conta vinculada não pode ser trocada depois que a campanha é criada",
        "Defina orçamento diário e a estratégia de lance. O Google sugere lance automático; com pouca conversão no histórico, muita gente começa com CPC manual pra ganhar dados",
        "Escolha onde mostrar os anúncios e revise as redes (a pesquisa e os parceiros de pesquisa vêm marcados por padrão)",
        "Crie o grupo de anúncios e separe os produtos em grupos por categoria, margem ou campeões de venda",
        "Publique e confira a veiculação com a ferramenta de diagnóstico e visualização de anúncios",
      ],
    },
    {
      titulo: "O que acompanhar depois que a campanha roda?",
      paragrafos: [
        "A conta é simples: quanto custou cada venda e quanto ela deixou de margem. O ROAS da campanha ajuda, mas produto barato com ROAS alto pode dar menos lucro que produto caro com ROAS menor. Olhe por produto.",
        "Na rotina, a gente revisa toda semana os termos de pesquisa que geraram clique (e nega o que não tem a ver), os produtos reprovados ou com aviso no Merchant Center, e os produtos que gastam sem vender. Pensa numa loja de móveis de João Pessoa que entrega só na Grande João Pessoa: se o anúncio aparece pra Recife, a verba vai embora sem chance de venda. Frete configurado certo e local de exibição restrito resolvem.",
        "E antes de tudo, confira se a compra está sendo medida no Google Ads. Sem conversão registrada, o lance automático não tem o que aprender.",
      ],
    },
  ],
  faq: [
    {
      p: "Anunciar no Google Shopping é de graça?",
      r: "Aparecer nas listagens gratuitas não tem custo: basta ter os produtos aprovados no Merchant Center. Os anúncios pagos, feitos pelo Google Ads, são cobrados por clique ou conforme a estratégia de lance escolhida.",
    },
    {
      p: "Preciso de site pra anunciar no Google Shopping?",
      r: "Pra campanha de produtos vendidos online, sim: o anúncio leva pra página do produto, que precisa mostrar o mesmo preço e a mesma disponibilidade do feed. Loja física pode usar os recursos de inventário local do Merchant Center.",
    },
    {
      p: "Por que meu produto foi reprovado no Merchant Center?",
      r: "Os motivos mais comuns são preço ou estoque diferentes entre feed e site, imagem fora das regras, frete não configurado e produto que fere alguma política. O próprio Merchant Center mostra o problema de cada item e como corrigir.",
    },
    {
      p: "Qual a diferença entre campanha do Shopping e Performance Max?",
      r: "A campanha do Shopping mostra os produtos na pesquisa e dá controle por grupo de produto. A Performance Max usa o mesmo catálogo em vários canais do Google, com mais automação e menos controle manual.",
    },
  ],
  servicos: ["google-ads", "ecommerce"],
  publicado: "2026-12-02",
  atualizado: "2026-12-02",
  fontes: [
    { nome: "Ajuda do Google Ads: criar uma campanha do Shopping", url: "https://support.google.com/google-ads/answer/3455481?hl=pt-BR" },
    { nome: "Ajuda do Merchant Center: título [title]", url: "https://support.google.com/merchants/answer/6324415?hl=pt-BR" },
    { nome: "Ajuda do Merchant Center: preço [price]", url: "https://support.google.com/merchants/answer/6324371?hl=pt-BR" },
    { nome: "Ajuda do Merchant Center: disponibilidade [availability]", url: "https://support.google.com/merchants/answer/6324448?hl=pt-BR" },
    { nome: "Google para desenvolvedores: verificar e reivindicar URL no Merchant Center", url: "https://developers.google.com/google-ads/shopping/feed-management/articles/t4?hl=pt-br" },
    { nome: "Blog do Google Brasil, out/2020: listagens gratuitas no Google Shopping", url: "https://blog.google/intl/pt-br/produtos/explore-e-encontre-respostas/google-shopping-agora-varejistas-podem-exibir-produtos-gratuitamente/" },
  ],
};

export default post;
