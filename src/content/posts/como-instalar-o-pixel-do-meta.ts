import type { Post } from "../tipos";

const post: Post = {
  slug: "como-instalar-o-pixel-do-meta",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "como instalar pixel do meta",
  titulo: "Como instalar pixel do Meta no site: passo a passo, teste e erros comuns | Domous",
  h1: "Como instalar pixel do Meta no site: passo a passo, teste e erros comuns",
  descricao:
    "Como instalar pixel do Meta no site: criar no Gerenciador de Eventos, colar o código, usar Tag Manager ou plataforma, testar eventos e evitar disparo duplicado.",
  resposta:
    "Pra instalar o pixel do Meta, você cria o pixel no Gerenciador de Eventos, instala o código base em todas as páginas do site (colando no head, pelo Google Tag Manager ou pela integração da sua plataforma) e depois configura os eventos que importam, como Lead, Contact e Purchase. Por fim, testa no próprio Gerenciador de Eventos e na extensão Meta Ads Data Advisor, nome novo do Pixel Helper. Use um caminho só de instalação pra não contar o mesmo evento duas vezes.",
  secoes: [
    {
      titulo: "Pra que serve o pixel e por que instalar antes de anunciar?",
      paragrafos: [
        "O pixel é um trecho de código que roda no navegador de quem visita o seu site e conta pro Meta o que aconteceu: visitou a página, viu o produto, preencheu o formulário, clicou no WhatsApp, comprou. Com essa informação, a campanha consegue buscar gente parecida com quem fez a ação que você quer.",
        "Ele também alimenta os públicos de remarketing, como quem visitou a página de um imóvel e não chamou o corretor. Sem pixel, o anúncio para no clique e você fica sem saber o que veio depois. Por isso a gente instala e testa antes de colocar o primeiro real em campanha de conversão.",
      ],
    },
    {
      titulo: "Passo 1: criar o pixel no Gerenciador de Eventos",
      paragrafos: [
        "Tudo começa no Gerenciador de Eventos, dentro do portfólio empresarial (o antigo Business Manager). Você precisa de acesso de administrador à conta de anúncios.",
      ],
      itens: [
        "Abra o Gerenciador de Eventos e escolha a opção de conectar uma nova fonte de dados",
        "Selecione Web como tipo de fonte e escolha o Pixel da Meta",
        "Dê um nome fácil de reconhecer, como o nome da empresa e do site",
        "Anote o ID do pixel, que aparece logo abaixo do nome e é o que muitas plataformas pedem",
      ],
    },
    {
      titulo: "Passo 2: escolher um jeito de instalar o código base",
      paragrafos: [
        "O código base registra a visualização de página (PageView) toda vez que alguém abre uma página. A documentação da Meta recomenda colocá-lo entre as tags de abertura e fechamento do head, em todas as páginas que você quer medir. Existem três caminhos, e você escolhe um:",
      ],
      itens: [
        "Integração da plataforma: Shopify, Nuvemshop, WordPress com plugin e vários construtores de site conectam o pixel colando o ID ou fazendo login com a conta do Facebook. É o caminho mais simples pra loja virtual",
        "Google Tag Manager: se o site já usa o Tag Manager, dá pra instalar o pixel com o modelo de tag da galeria de modelos. Confira quem publicou o modelo antes de usar, porque existem versões não oficiais",
        "Manual: copie o código base no Gerenciador de Eventos e peça pro desenvolvedor colar no head de todas as páginas. Se o site tem versão mobile separada, o código vai nas duas",
      ],
    },
    {
      titulo: "Passo 3: configurar os eventos que mostram venda",
      paragrafos: [
        "Com o código base, o Meta sabe que alguém visitou o site. Pra saber que a pessoa virou contato ou cliente, você precisa dos eventos padrão. A Meta tem uma lista fechada deles, e os mais usados por quem vende pelo WhatsApp são:",
      ],
      itens: [
        "Lead: formulário enviado ou cadastro feito",
        "Contact: clique no botão do WhatsApp, no telefone ou no e-mail",
        "ViewContent: visita à página de um produto ou imóvel",
        "Schedule: agendamento de visita, consulta ou reunião",
        "Purchase: compra concluída, que exige os parâmetros de valor e moeda (value e currency)",
      ],
    },
    {
      titulo: "Como os eventos disparam na prática?",
      paragrafos: [
        "Um evento pode disparar quando a página carrega, como na página de obrigado depois do formulário, ou quando a pessoa clica em algo, como o botão do WhatsApp. Em loja virtual, a integração da plataforma costuma enviar os eventos de compra sozinha. Em site institucional, quase sempre é preciso configurar no Tag Manager ou no código.",
        "Um exemplo de João Pessoa: uma construtora com site de lançamento marca ViewContent na página do empreendimento, Contact no clique do WhatsApp e Schedule na confirmação da visita ao decorado. Assim a campanha aprende com quem marcou visita, e o relatório mostra quanto custou cada agendamento.",
      ],
    },
    {
      titulo: "Como testar se o pixel está funcionando?",
      paragrafos: [
        "Depois de instalar, teste antes de subir a campanha. São duas ferramentas da própria Meta:",
      ],
      itens: [
        "Testar eventos, no Gerenciador de Eventos: você coloca o endereço do site, navega por ele e confere se cada evento chega na hora",
        "Meta Ads Data Advisor, a extensão gratuita pra Chrome e Edge que antes se chamava Meta Pixel Helper: mostra quantos eventos dispararam na página e aponta erro, como parâmetro faltando ou pixel duplicado",
        "Faça a ação de verdade: envie o formulário, clique no WhatsApp, finalize um pedido de teste. Abrir a página não basta pra validar Lead ou Purchase",
        "Desligue o bloqueador de anúncios no navegador durante o teste, porque ele impede a extensão de ver o pixel",
      ],
    },
    {
      titulo: "Quais erros mais atrapalham e por que somar a API de Conversões?",
      paragrafos: [
        "O erro mais comum que a gente encontra é o disparo duplicado: o pixel foi instalado pela integração da plataforma e também colado na mão, ou está duas vezes no mesmo template. A Nuvemshop, por exemplo, avisa na própria central de ajuda pra não usar os dois métodos ao mesmo tempo. Com evento contado em dobro, a campanha aprende errado e o custo por cliente parece menor do que é.",
        "Outros erros frequentes: Purchase sem valor, evento de Lead colocado em todas as páginas do site, e pixel de outra conta esquecido no site por uma agência antiga.",
        "Mesmo bem instalado, o pixel depende do navegador, e bloqueador e restrição de privacidade fazem parte dos eventos se perder. Por isso a Meta recomenda usar a API de Conversões junto com o pixel, mandando os mesmos eventos pelo servidor. Nesse caso, os dois lados precisam enviar o mesmo nome de evento e o mesmo ID de evento, pra Meta descartar a cópia. A gente explica isso em detalhe no post sobre a API de Conversões do Meta.",
      ],
    },
  ],
  faq: [
    {
      p: "Onde colocar o código do pixel do Meta?",
      r: "A Meta recomenda colar o código base entre as tags de abertura e fechamento do head, em todas as páginas do site. Em plataformas como Shopify e Nuvemshop, basta conectar a conta ou colar o ID do pixel no painel.",
    },
    {
      p: "Como saber se o pixel do Meta está funcionando?",
      r: "Use a ferramenta Testar eventos no Gerenciador de Eventos e a extensão Meta Ads Data Advisor, antiga Meta Pixel Helper. Faça a ação real no site, como enviar o formulário, e confira se o evento aparece.",
    },
    {
      p: "Posso instalar o pixel pela plataforma e pelo código ao mesmo tempo?",
      r: "Melhor escolher um caminho só. Instalar pelos dois faz o Meta receber o mesmo evento duas vezes, o que bagunça a otimização e o relatório.",
    },
    {
      p: "O pixel mede a venda que fecha no WhatsApp?",
      r: "Sozinho, ele mede até o clique no botão do WhatsApp. Pra contar a venda que fecha na conversa, a empresa precisa mandar esse evento do CRM pro Meta pela API de Conversões.",
    },
  ],
  servicos: ["mensuracao-e-painel", "meta-ads"],
  publicado: "2026-11-29",
  atualizado: "2026-11-29",
  fontes: [
    { nome: "Meta for Developers: primeiros passos com o Pixel da Meta", url: "https://developers.facebook.com/docs/meta-pixel/get-started" },
    { nome: "Meta for Developers: referência de eventos padrão do Pixel", url: "https://developers.facebook.com/docs/meta-pixel/reference" },
    { nome: "Meta for Developers: rastreamento de conversões com o Pixel", url: "https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking" },
    { nome: "Meta for Developers: Meta Ads Data Advisor", url: "https://developers.facebook.com/documentation/meta-pixel/support/meta-ads-data-advisor" },
    { nome: "Meta for Developers: eventos duplicados entre Pixel e API de Conversões", url: "https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events" },
    { nome: "Central de Atendimento Nuvemshop: como criar e instalar o pixel do Facebook", url: "https://atendimento.nuvemshop.com.br/pixel-do-facebook/como-criar-e-instalar-o-pixel-do-facebook" },
  ],
};

export default post;
