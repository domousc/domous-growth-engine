import type { Post } from "../tipos";

const post: Post = {
  slug: "landing-page-imobiliaria",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "landing page imobiliária",
  titulo: "Landing page imobiliária: o que colocar pra levar do clique à visita | Domous",
  h1: "Landing page imobiliária: o que colocar pra levar do clique à visita",
  descricao:
    "Landing page imobiliária pra lançamento e imóvel pronto: o que vai no topo, planta, localização, prova da construtora, formulário, WhatsApp e medição.",
  resposta:
    "Uma landing page imobiliária boa fala de um empreendimento só e leva a pessoa até a visita. No topo vão o produto, o bairro e a faixa de preço ou a condição; depois vêm plantas, localização, prova da construtora e um formulário curto com uma ou duas perguntas que filtram, ao lado de um botão de WhatsApp. Por trás, ela precisa carregar rápido no celular e registrar cada contato até a visita e a venda.",
  secoes: [
    {
      titulo: "Por que cada empreendimento precisa da própria página?",
      paragrafos: [
        "Quem clica num anúncio de imóvel quer ver aquele imóvel. Se cai no site institucional, com menu, todos os lançamentos e a história da construtora, precisa procurar o que viu no anúncio, e muita gente desiste antes de achar.",
        "Uma página por empreendimento resolve isso e ainda organiza a medição. Você sabe quantos contatos cada produto trouxe e quanto custou cada um. Quando o mesmo empreendimento tem públicos bem diferentes, como quem vai morar e quem compra pra investir, vale até uma página por público.",
        "Aqui em João Pessoa, um studio perto da praia no Cabo Branco e uma casa de quatro suítes num condomínio do Altiplano atraem compradores com perguntas diferentes. Juntar os dois na mesma página deixa as duas conversas mais fracas.",
      ],
    },
    {
      titulo: "O que entra acima da dobra?",
      paragrafos: [
        "A primeira tela do celular decide se a pessoa rola ou volta. Ela precisa responder três perguntas sem esforço: o que é, onde fica e se cabe no meu bolso.",
      ],
      itens: [
        "Nome do empreendimento com a frase que resume o produto, a mesma ideia do anúncio que trouxe a pessoa",
        "Bairro e um ponto de referência que todo mundo conhece na cidade",
        "Metragem e número de quartos ou suítes",
        "Faixa de preço, valor de entrada ou condição de pagamento, quando a construtora divulga",
        "Uma foto ou vídeo real do produto, da obra ou do decorado",
        "Botão de WhatsApp e acesso ao formulário visíveis sem rolar",
      ],
    },
    {
      titulo: "Planta, localização e prova: o que vem depois?",
      paragrafos: [
        "Logo abaixo do topo, o comprador quer se imaginar morando ali. As plantas com medidas, uma tabela simples de tipologias e as fotos dos ambientes fazem esse trabalho. Em lançamento, perspectiva ilustrada precisa vir identificada como ilustração.",
        "A localização merece uma seção própria, com mapa e distância até o que importa pra esse público: praia, escola, shopping, trabalho. Pra quem compra de outra cidade, esse trecho é o que mais pesa, porque a pessoa ainda não conhece o bairro.",
        "Depois vem a prova da construtora. Obra andando com foto e data, empreendimentos entregues, tempo de mercado e depoimento de quem já recebeu a chave tiram o maior medo de quem compra na planta, que é a obra não sair. Números da própria empresa que dá pra conferir funcionam melhor que adjetivos.",
        "Fechando a página, perguntas frequentes com as dúvidas que o corretor mais ouve: financiamento, uso do FGTS, prazo de entrega, condomínio estimado, vagas.",
      ],
    },
    {
      titulo: "Formulário com filtro ou WhatsApp direto?",
      paragrafos: [
        "Os dois cabem na mesma página. O botão de WhatsApp atende quem já quer conversar. O formulário serve pra quem prefere ser chamado e ajuda a separar curioso de comprador.",
        "O segredo do formulário é perguntar pouco e perguntar o que filtra. Além de nome e telefone, uma ou duas perguntas bastam: se é pra morar ou investir, quando pretende comprar, se vai usar financiamento. Cada campo a mais custa contato, então só entra o que o corretor usa no primeiro atendimento.",
        "No botão de WhatsApp, use um link com mensagem pronta que cite o empreendimento. Assim o corretor já sabe de onde veio a conversa e não começa do zero.",
        "Não esqueça o que a lei pede. Em incorporação, o artigo 32 da Lei 4.591/64 manda o número do registro da incorporação e o cartório competente constarem dos anúncios e impressos, com exceção dos classificados. A publicidade de corretor e imobiliária traz o número do Creci, como pede a Resolução 1.065/2007 do Cofeci. Na dúvida, o jurídico da incorporadora confere antes de subir.",
      ],
    },
    {
      titulo: "Por que a velocidade da página pesa tanto no imóvel?",
      paragrafos: [
        "Página de imóvel costuma ser a mais pesada do site: fotos grandes, vídeo de drone, tour 360. No 4G, isso faz a pessoa esperar e ir embora antes de ver o produto.",
        "O Google considera boa a página com LCP de até 2,5 segundos, INP de até 200 milissegundos e CLS de até 0,1, segundo o web.dev. O PageSpeed Insights mede isso de graça. Na prática, comprimir as imagens, carregar o vídeo só quando a pessoa toca e tirar scripts que ninguém usa já resolve boa parte.",
      ],
    },
    {
      titulo: "Como medir a página até a visita e a venda?",
      paragrafos: [
        "Contar formulário enviado e clique no WhatsApp é o mínimo. Lead barato que nunca visita o decorado não ajuda a vender, então a medição precisa seguir a pessoa depois da página.",
      ],
      itens: [
        "Registrar formulário e clique no WhatsApp como conversão no GA4, no Pixel da Meta e no Google Ads",
        "Guardar no CRM a origem de cada contato: campanha, anúncio e página",
        "Marcar no CRM quem agendou visita, quem visitou, quem fez proposta e quem comprou",
        "Devolver essas etapas pras plataformas, pra campanha buscar mais gente parecida com quem visita e compra",
        "Comparar páginas e campanhas pelo custo por visita e por venda, além do custo por lead",
      ],
    },
  ],
  faq: [
    {
      p: "Landing page imobiliária ou site da construtora: qual usar no anúncio?",
      r: "Pro anúncio, a landing page do empreendimento costuma funcionar melhor, porque mostra só o que a pessoa clicou pra ver e tem um caminho claro até o contato. O site institucional continua útil pra quem pesquisa a construtora.",
    },
    {
      p: "Preciso colocar o preço na landing page do imóvel?",
      r: "Essa decisão é da construtora. Uma faixa de preço ou condição de entrada ajuda a filtrar quem não tem o perfil; se o preço não aparece, o formulário pode perguntar a faixa de investimento.",
    },
    {
      p: "Quantos campos deve ter o formulário de uma landing page imobiliária?",
      r: "O mínimo que o corretor precisa pro primeiro contato: nome, telefone e uma ou duas perguntas de qualificação, como objetivo da compra e prazo.",
    },
  ],
  servicos: ["landing-page-e-cro", "book-de-empreendimento", "meta-ads"],
  publicado: "2026-12-19",
  atualizado: "2026-12-19",
  fontes: [
    { nome: "Lei nº 4.591/1964, art. 32, § 3º (registro da incorporação e cartório nos anúncios)", url: "https://www.planalto.gov.br/ccivil_03/leis/l4591.htm" },
    { nome: "Resolução Cofeci nº 1.065/2007 (número do Creci na publicidade)", url: "https://www.legisweb.com.br/legislacao/?id=106183" },
    { nome: "web.dev: Core Web Vitals e limites de LCP, INP e CLS", url: "https://web.dev/articles/vitals?hl=pt-br" },
    { nome: "Central de ajuda do WhatsApp: como usar o link wa.me com mensagem pronta", url: "https://faq.whatsapp.com/5913398998672934" },
  ],
};

export default post;
