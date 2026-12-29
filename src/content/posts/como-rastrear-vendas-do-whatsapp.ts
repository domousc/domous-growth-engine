import type { Post } from "../tipos";

const post: Post = {
  slug: "como-rastrear-vendas-do-whatsapp",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "rastrear vendas whatsapp",
  titulo: "Rastrear vendas do WhatsApp: como ligar cada venda ao anúncio certo | Domous",
  h1: "Rastrear vendas do WhatsApp: como ligar cada venda ao anúncio certo",
  descricao:
    "Como rastrear vendas do WhatsApp até a campanha: origem da conversa, etiqueta, CRM, API de Conversões da Meta e um painel com custo por venda por anúncio.",
  resposta:
    "Pra rastrear vendas do WhatsApp, você precisa guardar a origem de cada conversa no momento em que ela chega, marcar no CRM quando essa conversa vira venda e devolver essa venda pra plataforma de anúncio. No Meta, isso é feito pela API de Conversões pra mensagens, usando o identificador de clique que o anúncio de WhatsApp envia na primeira mensagem. Com isso no lugar, dá pra ver custo por venda por campanha num painel.",
  secoes: [
    {
      titulo: "Por que é tão difícil rastrear venda que fecha no WhatsApp?",
      paragrafos: [
        "No site, o pixel acompanha o visitante até a página de obrigado. No WhatsApp, a venda acontece numa conversa, às vezes dias depois do clique, com o vendedor mandando proposta, áudio e link de pagamento. Nada disso passa pelo navegador, então a plataforma de anúncio não fica sabendo que a venda aconteceu.",
        "O resultado é conhecido de quem opera tráfego: o painel mostra conversas iniciadas, o comercial fala em vendas, e ninguém consegue dizer qual campanha trouxe o cliente que pagou. Aí a verba vai pro anúncio com conversa mais barata, que nem sempre é o anúncio que vende.",
      ],
    },
    {
      titulo: "Passo 1: guardar a origem de cada conversa",
      paragrafos: [
        "Tudo começa na primeira mensagem. Se a origem não for registrada ali, depois fica impossível recuperar. Existem três jeitos, do mais simples ao mais completo:",
      ],
      itens: [
        "Mensagem pronta com código. No link do WhatsApp (wa.me) dá pra colocar um texto que já vem escrito pro cliente, como \"Oi, vi o anúncio do sofá retrátil\". Cada campanha tem um texto diferente, e o atendimento sabe de onde veio a conversa só de ler",
        "Link com UTM antes do WhatsApp. Pra anúncio do Google, e-mail ou bio, o clique passa por uma página com UTM, que grava a origem e só então abre o WhatsApp",
        "Referral do anúncio de clique pro WhatsApp. Quando a pessoa chega por um anúncio de WhatsApp do Meta e a empresa usa a API oficial do WhatsApp Business, a primeira mensagem vem com um bloco chamado referral, que traz o ID do anúncio e o identificador do clique (ctwa_clid). A ferramenta de atendimento precisa guardar isso junto da conversa",
      ],
    },
    {
      titulo: "Passo 2: etiquetar e registrar no CRM",
      paragrafos: [
        "Origem guardada, o próximo passo é acompanhar a conversa até o fim. Em operação pequena, isso pode ser etiqueta no WhatsApp Business (\"lead\", \"orçamento enviado\", \"vendeu\") e uma planilha diária. Funciona, mas depende de disciplina do time e quebra quando o volume cresce.",
        "Num CRM integrado ao WhatsApp, cada conversa vira um card com a origem já preenchida, e o vendedor só move o card de etapa: lead qualificado, proposta, venda, com o valor. É esse registro de etapa e valor que alimenta tudo o que vem depois. Sem ele, não há o que mandar pro anúncio.",
        "Um exemplo em João Pessoa: uma loja de móveis que vende pelo WhatsApp consegue ver, no fim do mês, quantas vendas e quanto faturamento vieram da campanha de sofás e quantos vieram da campanha de colchões, mesmo que o fechamento tenha sido na loja física, desde que o vendedor marque a venda no card.",
      ],
    },
    {
      titulo: "Passo 3: devolver a venda pro Meta com a API de Conversões",
      paragrafos: [
        "A Meta tem uma versão da API de Conversões feita pra mensagens. Nela, o evento é enviado com a origem \"business_messaging\" e o canal \"whatsapp\", junto do ctwa_clid que veio na primeira mensagem. Segundo a documentação da Meta, a recomendação é mandar o ctwa_clid sempre que você tiver.",
        "Os nomes de evento aceitos nessa versão são próprios. A lista da documentação inclui, entre outros, LeadSubmitted (lead), QualifiedLead (lead qualificado) e Purchase (compra), e a própria Meta diz que esses eventos devem representar o que acontece dentro da conversa. Na prática, o CRM dispara QualifiedLead quando o vendedor marca o lead como bom e Purchase com o valor quando marca a venda.",
        "Dois cuidados que a documentação traz: a Meta não faz a deduplicação desses eventos por você, então o sistema não pode mandar a mesma venda duas vezes. E anúncios exibidos no Status do WhatsApp chegam sem o ctwa_clid, então essas conversas precisam de outro jeito de identificar a origem.",
        "O ganho vai além do relatório. Com as vendas voltando, a Meta diz que a API de Conversões dá acesso à otimização por compra nos anúncios de clique pro WhatsApp e pro Messenger. A campanha passa a buscar gente parecida com quem comprou.",
      ],
    },
    {
      titulo: "Passo 4: montar o painel de custo por venda",
      paragrafos: [
        "Com origem, etapa e valor registrados, o painel junta a verba de cada campanha com o que o CRM diz que ela trouxe. As colunas que a gente olha toda semana:",
      ],
      itens: [
        "Verba investida por campanha e por anúncio",
        "Conversas que o Meta reporta e conversas que de fato chegaram no WhatsApp",
        "Leads qualificados e custo por lead qualificado",
        "Vendas, faturamento e custo por venda (CAC da campanha)",
        "Receita dividida pela verba, por campanha",
      ],
    },
    {
      titulo: "Quais erros mais atrapalham o rastreamento?",
      paragrafos: [
        "O mais comum é a ferramenta de atendimento descartar o referral. Tem integração que recebe a mensagem e joga fora o bloco de origem antes de entregar pro CRM. Vale testar: clique no próprio anúncio, mande mensagem e veja se o ID do anúncio apareceu no card.",
        "O segundo é usar o WhatsApp Business do celular pra conversas de anúncio. O app é ótimo pra começar, só que o referral com ctwa_clid chega pela API oficial, por meio de uma ferramenta conectada a ela.",
        "O terceiro é o vendedor não marcar a venda. Nenhuma integração resolve isso. A regra precisa ser simples: venda só conta na comissão se estiver no CRM com valor. Quando a marcação vira rotina, o rastreamento começa a valer.",
      ],
    },
  ],
  faq: [
    {
      p: "Dá pra rastrear vendas do WhatsApp sem a API oficial?",
      r: "Dá, de forma manual: mensagem pronta com código por campanha, etiqueta no WhatsApp Business e planilha de vendas. Você consegue saber qual campanha vendeu, mas não devolve a venda pro Meta de forma automática.",
    },
    {
      p: "O que é o ctwa_clid?",
      r: "É o identificador único do clique num anúncio de clique pro WhatsApp. Ele chega na primeira mensagem da conversa, dentro do bloco referral, e é o que permite à Meta ligar a venda ao anúncio.",
    },
    {
      p: "Como saber qual anúncio do Google trouxe a conversa no WhatsApp?",
      r: "O jeito mais usado é levar o clique pra uma página com UTM antes de abrir o WhatsApp, ou usar uma mensagem pronta diferente por campanha. Depois, a venda pode voltar pro Google Ads como conversão offline.",
    },
  ],
  servicos: ["mensuracao-e-painel", "crm-ia-whatsapp", "automacao-e-integracoes"],
  publicado: "2026-12-29",
  atualizado: "2026-12-29",
  fontes: [
    { nome: "Meta for Developers: API de Conversões para mensagens comerciais", url: "https://developers.facebook.com/docs/marketing-api/conversions-api/business-messaging" },
    { nome: "WhatsApp Business Platform: webhook de mensagens e objeto referral", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/reference/messages/text" },
  ],
};

export default post;
