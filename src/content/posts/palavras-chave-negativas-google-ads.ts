import type { Post } from "../tipos";

const post: Post = {
  slug: "palavras-chave-negativas-google-ads",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "palavras-chave negativas google ads",
  titulo: "Palavras-chave negativas no Google Ads: como montar a lista certa | Domous",
  h1: "Palavras-chave negativas no Google Ads: como montar a lista certa",
  descricao:
    "Palavras-chave negativas no Google Ads: os três tipos de correspondência, lista compartilhada, relatório de termos de pesquisa e exemplos de João Pessoa.",
  resposta:
    "Palavras-chave negativas no Google Ads são termos que você cadastra pra impedir que o anúncio apareça em buscas que não têm chance de virar cliente, como \"vaga\", \"curso\" ou \"grátis\". Elas podem ser de correspondência ampla, de frase ou exata, ficam no grupo de anúncios, na campanha, numa lista compartilhada ou na conta, e a melhor fonte pra encontrá-las é o relatório de termos de pesquisa, aberto toda semana.",
  secoes: [
    {
      titulo: "O que são palavras-chave negativas e por que elas importam?",
      paragrafos: [
        "Quando você anuncia na Pesquisa do Google, a palavra-chave diz em que busca o anúncio pode aparecer. A negativa faz o contrário: diz em que busca ele não deve aparecer.",
        "Na prática, ela protege a verba. Uma clínica de estética que anuncia \"limpeza de pele\" não quer pagar clique de quem busca \"limpeza de pele caseira\" ou \"curso de limpeza de pele\". Cada clique desses custa dinheiro e não traz conversa no WhatsApp.",
        "A gente trata negativa como parte do trabalho semanal de qualquer conta de Google Ads. Ela começa no primeiro dia da campanha e nunca fica pronta, porque as pessoas inventam buscas novas o tempo todo.",
      ],
    },
    {
      titulo: "Quais são os tipos de correspondência negativa?",
      paragrafos: [
        "A Central de Ajuda do Google Ads descreve três tipos. Eles funcionam de um jeito diferente das palavras-chave comuns, e é aí que muita conta erra.",
      ],
      itens: [
        "Negativa de correspondência ampla (escrita sem símbolo, ex.: curso gratuito): bloqueia a busca que tiver todas as palavras, em qualquer ordem. Bloqueia \"gratuito curso de inglês\", mas deixa passar \"curso de inglês\"",
        "Negativa de frase (entre aspas, ex.: \"curso gratuito\"): bloqueia a busca que tiver as palavras na mesma ordem, mesmo com outras palavras antes ou depois",
        "Negativa exata (entre colchetes, ex.: [curso gratuito]): bloqueia só a busca que for exatamente aquela, sem nenhuma palavra a mais",
      ],
    },
    {
      titulo: "Por que a negativa não pega plural nem sinônimo?",
      paragrafos: [
        "Segundo a ajuda do Google, as palavras-chave negativas não correspondem a variantes aproximadas. Se você negativar \"vaga\", a busca \"vagas de emprego\" continua liberada. Plural, sinônimo e variação precisam entrar um por um.",
        "O mesmo vale pra acento: \"cafe\" e \"café\" contam como duas negativas diferentes. Já maiúscula e erro de digitação o Google trata sozinho.",
        "Por isso a gente sempre cadastra as formas mais comuns de cada termo: vaga e vagas, emprego e empregos, grátis, gratis e gratuito.",
      ],
    },
    {
      titulo: "Onde colocar a negativa: grupo, campanha, lista ou conta?",
      paragrafos: [
        "A negativa pode morar em quatro lugares, e cada um tem uma função.",
      ],
      itens: [
        "Grupo de anúncios: pra separar temas dentro da mesma campanha. Ex.: no grupo de \"implante dentário\", negativar \"clareamento\" pra essa busca cair no grupo certo",
        "Campanha: pra termos que não servem só naquela campanha",
        "Lista compartilhada: um conjunto de negativas que você cria uma vez e aplica em várias campanhas. Pelas regras de limite do Google Ads, cada conta pode ter até 20 listas, com até 5.000 palavras em cada uma",
        "Conta: negativas aplicadas automaticamente ao inventário de Pesquisa e Shopping das campanhas da conta, incluindo a Performance Max",
      ],
    },
    {
      titulo: "Como achar novas negativas no relatório de termos de pesquisa?",
      paragrafos: [
        "O relatório de termos de pesquisa mostra as buscas reais que acionaram o seu anúncio. É a fonte mais honesta de negativa, porque mostra o que as pessoas digitaram de verdade.",
        "O caminho que a ajuda do Google indica: em Campanhas, abra Insights e relatórios e clique em Termos de pesquisa. Marque os termos que não servem, clique em adicionar como palavra-chave negativa e escolha o destino (grupo, campanha ou lista).",
        "Um detalhe: quando você adiciona pelo relatório, a negativa entra como exata. Se quiser bloquear a ideia inteira, troque pra frase ou ampla antes de salvar.",
        "A rotina que a gente segue: abrir o relatório toda semana, ordenar por custo, olhar primeiro os termos que gastaram e não converteram, e perguntar de cada um: essa pessoa poderia virar cliente? Se a resposta for não, vira negativa.",
      ],
    },
    {
      titulo: "Exemplos de negativas pra negócio local de João Pessoa",
      paragrafos: [
        "Algumas negativas aparecem em quase toda conta local, seja de clínica, loja de móveis ou construtora:",
      ],
      itens: [
        "Emprego e estudo: vaga, vagas, emprego, empregos, salário, curso, faculdade, estágio",
        "Faça você mesmo: como fazer, caseiro, sozinho, passo a passo, tutorial",
        "Sem intenção de compra: grátis, gratis, gratuito, pdf, modelo",
        "Fora da sua área: nomes de cidades que você não atende. Uma loja que só entrega na Grande João Pessoa pode negativar Campina Grande, Natal ou Recife, se esses nomes aparecerem no relatório",
        "Produto que você não vende: uma loja de móveis planejados pode negativar \"usado\", \"aluguel\" e \"conserto\"",
      ],
    },
    {
      titulo: "Quais erros evitar com palavras-chave negativas?",
      paragrafos: [
        "O erro mais caro é negativar demais. A própria ajuda do Google avisa que negativa em excesso faz o anúncio alcançar menos clientes. Antes de negativar uma palavra solta em correspondência ampla, pense em todas as buscas boas que ela pode bloquear. Negativar \"preço\" numa clínica, por exemplo, corta justamente quem está perto de comprar.",
        "O segundo é criar a lista e esquecer. Termo novo aparece toda semana, principalmente em campanha com correspondência ampla ou Performance Max.",
        "O terceiro é negativar sem olhar a venda. Um termo que parece estranho às vezes traz cliente. Por isso a gente cruza o relatório com as conversões e com o que chegou de fato no WhatsApp antes de decidir.",
      ],
    },
  ],
  faq: [
    {
      p: "Qual a diferença entre palavra-chave negativa ampla, de frase e exata?",
      r: "A ampla bloqueia a busca que tiver todas as palavras, em qualquer ordem. A de frase bloqueia quando as palavras aparecem na mesma ordem, e a exata bloqueia só aquela busca, sem palavra a mais.",
    },
    {
      p: "Dá pra usar palavras-chave negativas na Performance Max?",
      r: "Dá. Segundo a ajuda do Google, a Performance Max aceita negativas no nível da campanha e por listas, e elas valem só pro inventário de Pesquisa e Shopping.",
    },
    {
      p: "De quanto em quanto tempo revisar as negativas?",
      r: "A gente revisa o relatório de termos de pesquisa toda semana. Em conta com pouca verba, a cada duas semanas já ajuda, desde que a revisão nunca pare.",
    },
    {
      p: "Negativar o nome do concorrente é uma boa ideia?",
      r: "Depende da estratégia. Se você não quer aparecer pra quem procura a outra marca, negative. Se quer disputar esse cliente, deixe liberado e acompanhe o custo por cliente dessas buscas.",
    },
  ],
  servicos: ["google-ads", "trafego-pago", "negocios-locais"],
  publicado: "2026-12-16",
  atualizado: "2026-12-16",
  fontes: [
    { nome: "Ajuda do Google Ads: Sobre as palavras-chave negativas", url: "https://support.google.com/google-ads/answer/2453972?hl=pt-BR" },
    { nome: "Ajuda do Google Ads: ideias de negativas no relatório de termos de pesquisa", url: "https://support.google.com/google-ads/answer/7102466?hl=pt-BR" },
    { nome: "Ajuda do Google Ads: limites da conta (listas de negativas)", url: "https://support.google.com/google-ads/answer/6372658" },
    { nome: "Ajuda do Google Ads: palavras-chave negativas na Performance Max", url: "https://support.google.com/google-ads/answer/15726455?hl=pt-BR" },
  ],
};

export default post;
