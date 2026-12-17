import type { Post } from "../tipos";

const post: Post = {
  slug: "dashboard-de-marketing",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "dashboard de marketing",
  titulo: "Dashboard de marketing: as métricas que o dono precisa ver | Domous",
  h1: "Dashboard de marketing: as métricas que o dono precisa ver",
  descricao:
    "Dashboard de marketing pro dono: as cinco métricas ligadas a venda, de onde vem cada número, de quanto em quanto tempo atualizar e o que deixar de fora.",
  resposta:
    "Um dashboard de marketing é um painel que junta num lugar só os números que mostram se o marketing está trazendo cliente. Pro dono, ele precisa de poucas métricas ligadas a venda: investimento, conversas ou leads reais, vendas, custo por cliente (CAC) e receita atribuída. Cada número precisa ter uma fonte clara, uma frequência de atualização combinada e ficar longe de alcance e curtida, que não pagam a conta.",
  secoes: [
    {
      titulo: "O que é um dashboard de marketing e pra quem ele serve?",
      paragrafos: [
        "Dashboard de marketing é um painel visual que reúne os indicadores do marketing numa tela só, com link fixo, sem precisar pedir relatório pra ninguém.",
        "O problema é que a maioria dos painéis é feita pra quem opera a campanha. Tem impressão, clique, CPM, frequência, taxa de rejeição. Tudo isso serve pro gestor de tráfego ajustar anúncio, e quase nada responde a pergunta que o dono faz: o dinheiro que eu coloquei voltou?",
        "Aqui a gente fala do painel do dono. Ele cabe numa tela, se lê em dois minutos e ajuda a decidir onde colocar a próxima verba.",
      ],
    },
    {
      titulo: "Quais métricas colocar no painel do dono?",
      paragrafos: [
        "A gente usa cinco, sempre na mesma ordem, porque elas contam a história do real investido até o real que voltou:",
      ],
      itens: [
        "Investimento: quanto foi gasto em mídia no período, somando todos os canais (Meta Ads, Google Ads, TikTok)",
        "Conversas ou leads reais: quantas pessoas chegaram de fato no WhatsApp, no formulário ou na ligação, contadas do lado da empresa",
        "Vendas: quantos desses contatos compraram no período",
        "Custo por cliente (CAC): investimento dividido pelo número de clientes novos",
        "Receita atribuída: quanto essas vendas somaram em faturamento",
      ],
    },
    {
      titulo: "De onde vem cada número?",
      paragrafos: [
        "Painel bom mostra a fonte de cada métrica. Quando o dono sabe de onde o número saiu, ele confia no número e para de discutir planilha em reunião.",
        "O investimento vem das próprias plataformas de anúncio. O Looker Studio, do Google, tem conector próprio pro Google Ads; pro Meta Ads, o caminho costuma ser um conector de parceiro ou uma planilha alimentada pela exportação do Gerenciador.",
        "Conversas, vendas e receita precisam vir do lado da empresa: do CRM, do sistema de vendas ou, no mínimo, de uma planilha que o comercial preenche com a origem de cada contato. A conversa que o Meta reporta pode ser diferente da conversa que chega no WhatsApp, e o painel do dono usa a que chegou.",
        "Pra ligar a venda ao anúncio, a origem do lead precisa ser registrada desde o primeiro contato. Parâmetros UTM nos links e uma pergunta simples no atendimento (\"como você conheceu a gente?\") já ajudam muito.",
      ],
    },
    {
      titulo: "De quanto em quanto tempo atualizar?",
      paragrafos: [
        "Depende da métrica. Investimento e conversas mudam todo dia e podem atualizar sozinhos, direto das plataformas e do CRM.",
        "Vendas e receita costumam andar no ritmo do comercial. Numa loja de móveis de João Pessoa, a venda pode sair no mesmo dia da conversa. Numa construtora, entre o primeiro contato e a assinatura podem passar semanas ou meses. Por isso o painel precisa deixar claro o período que cada número cobre.",
        "Uma regra que funciona pra gente: o painel atualiza sozinho, o dono olha uma vez por semana e o time discute a leitura numa conversa curta. Relatório que chega no fim do mês já chega tarde pra mudar alguma coisa.",
      ],
    },
    {
      titulo: "O que deixar de fora?",
      paragrafos: [
        "Alcance, impressão, curtida e seguidor ficam fora do painel do dono. Eles podem estar no painel de quem opera, porque ajudam a ajustar criativo e público. Pro dono, eles só tiram atenção do que importa.",
        "Também fica de fora qualquer número sem fonte. Se ninguém sabe dizer de onde veio o ROAS da apresentação, ele não entra até alguém conseguir explicar.",
        "E cuidado com benchmark de internet. \"O CAC ideal do seu setor é tanto\" quase nunca vale pro teu negócio, com teu ticket e tua margem. A meta de custo por cliente sai das tuas contas, antes de investir o primeiro real.",
      ],
    },
    {
      titulo: "Como montar o primeiro dashboard em 5 passos",
      paragrafos: [],
      itens: [
        "Defina a meta de custo por cliente a partir do ticket médio e da margem",
        "Combine com o comercial como registrar a origem de cada contato e de cada venda",
        "Escolha a ferramenta: uma planilha resolve no começo, e o Looker Studio ou um painel sob medida entram quando houver mais canais",
        "Monte a tela com as cinco métricas, a fonte de cada uma e o período",
        "Marque uma leitura semanal e anote o que foi decidido a partir do painel",
      ],
    },
  ],
  faq: [
    {
      p: "Qual a diferença entre dashboard e relatório de marketing?",
      r: "O dashboard é um painel vivo, com link fixo, que atualiza sozinho e mostra a situação de agora. O relatório é uma foto de um período, geralmente com texto explicando o que aconteceu e o que fazer.",
    },
    {
      p: "Quais ferramentas usar pra fazer um dashboard de marketing?",
      r: "Dá pra começar numa planilha do Google ou do Excel. Com mais canais, o Looker Studio, do Google, e conectores de parceiros pra Meta Ads ajudam a automatizar, e o CRM entra pra trazer vendas e receita.",
    },
    {
      p: "Quantas métricas um dashboard de marketing deve ter?",
      r: "Pro dono, poucas: a gente usa cinco (investimento, conversas, vendas, CAC e receita atribuída). O painel de quem opera a campanha pode ter mais, separado do painel de decisão.",
    },
  ],
  servicos: ["mensuracao-e-painel", "consultoria-de-marketing-e-vendas"],
  publicado: "2026-12-17",
  atualizado: "2026-12-17",
  fontes: [
    { nome: "Central de Ajuda do Looker Studio: conectar-se ao Google Ads", url: "https://docs.cloud.google.com/looker/docs/studio/connect-to-google-ads?hl=pt-br" },
  ],
};

export default post;
