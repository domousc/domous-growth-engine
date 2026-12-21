import type { Post } from "../tipos";

const post: Post = {
  slug: "funil-de-vendas-whatsapp",
  tipo: "guia",
  nivel: "brasil",
  palavraChave: "funil de vendas whatsapp",
  titulo: "Funil de vendas WhatsApp: as 5 etapas e como medir cada passagem | Domous",
  h1: "Funil de vendas WhatsApp: as 5 etapas e como medir cada passagem",
  descricao:
    "Funil de vendas WhatsApp em 5 etapas: conversa, qualificado, orçamento, negociação e venda. Como montar com etiquetas ou CRM, fazer follow-up e medir.",
  resposta:
    "Um funil de vendas WhatsApp organiza cada conversa numa etapa: conversa nova, qualificado, orçamento enviado, negociação e venda (ou perdido). Pra montar, você marca cada contato com uma etiqueta no WhatsApp Business ou uma etapa no CRM, define o que o vendedor faz em cada uma e conta toda semana quantas conversas passaram de uma etapa pra outra. É essa contagem que mostra onde a venda está travando.",
  secoes: [
    {
      titulo: "O que é um funil de vendas no WhatsApp?",
      paragrafos: [
        "É o caminho que uma pessoa faz desde a primeira mensagem até a compra, dividido em etapas que o time consegue enxergar. Toda empresa que vende pelo WhatsApp já tem esse caminho, mesmo sem nome. A diferença é que, sem etapas marcadas, ninguém sabe quantas conversas estão paradas no orçamento ou quantas morreram depois da primeira resposta.",
        "Com o funil desenhado, o dono para de perguntar \"como estão as vendas?\" e passa a perguntar \"por que só uma parte dos orçamentos virou negociação esta semana?\". Essa segunda pergunta tem resposta e tem ação.",
      ],
    },
    {
      titulo: "Quais são as etapas do funil de vendas no WhatsApp?",
      paragrafos: [
        "A gente usa cinco etapas mais uma de saída. Dá pra adaptar os nomes ao teu negócio, mas cada etapa precisa ter uma regra clara de entrada, senão cada vendedor marca de um jeito.",
      ],
      itens: [
        "Conversa: a pessoa mandou mensagem. Entra aqui todo contato novo, de anúncio, Instagram, Google ou indicação",
        "Qualificado: a pessoa respondeu as perguntas básicas e tem perfil pra comprar (precisa do produto, está na região de entrega, tem prazo e orçamento compatíveis)",
        "Orçamento: o vendedor mandou preço, condição ou proposta por escrito",
        "Negociação: a pessoa respondeu ao orçamento com dúvida, contraproposta ou pedido de visita",
        "Venda: pagamento feito ou contrato assinado",
        "Perdido: a pessoa disse não, comprou do concorrente ou passou da última tentativa de follow-up sem responder. Sempre com o motivo anotado",
      ],
    },
    {
      titulo: "Etiqueta ou CRM: onde montar o funil?",
      paragrafos: [
        "Pra operação pequena, com um ou dois vendedores no mesmo número, as etiquetas do WhatsApp Business resolvem. A central de ajuda do WhatsApp fala em até 20 etiquetas por conta, com nome e cor que você escolhe. Cinco etiquetas de etapa e algumas de origem (anúncio do Meta, Google, indicação) cabem com folga. O WhatsApp está trocando as etiquetas por listas aos poucos, então no teu celular o nome do menu pode ser outro.",
        "O limite da etiqueta é que ela não conta nada sozinha. Alguém precisa lembrar de mudar a marcação a cada etapa e, no fim da semana, contar à mão quantas conversas estão em cada lista. Funciona, mas depende de disciplina.",
        "Quando o time cresce, quando vários vendedores atendem o mesmo número ou quando a empresa investe em anúncio, o CRM ligado à API oficial do WhatsApp vira o caminho. Ele mostra o funil em colunas, registra a data de cada mudança de etapa e guarda a origem do contato. A gente explica o que ele precisa ter no guia de CRM pra WhatsApp.",
      ],
    },
    {
      titulo: "Que follow-up fazer em cada etapa?",
      paragrafos: [
        "Cada etapa tem uma tarefa diferente pro vendedor. Combinar isso antes evita que o follow-up vire a mesma mensagem de \"e aí, conseguiu ver?\" repetida.",
      ],
      itens: [
        "Conversa: responder rápido e fazer as perguntas de qualificação. Lead esfria rápido, e a velocidade de resposta pesa tanto quanto a campanha",
        "Qualificado: mandar o orçamento no mesmo dia, de preferência com foto ou vídeo do produto real",
        "Orçamento: retomar com um motivo novo, como uma dúvida comum de quem compra aquele produto ou o depoimento de outro cliente",
        "Negociação: tirar a última objeção (prazo, frete, forma de pagamento) e propor um próximo passo concreto, como visita ou reserva",
        "Perdido: registrar o motivo e, se fizer sentido, deixar a pessoa no público de remarketing, sem mandar mais mensagem",
      ],
    },
    {
      titulo: "Como medir a passagem entre as etapas?",
      paragrafos: [
        "Toda segunda-feira, conta quantas conversas entraram em cada etapa na semana anterior e divide uma pela outra. Quantos dos contatos novos viraram qualificados? Quantos qualificados receberam orçamento? Quantos orçamentos viraram venda? Essas são as taxas de passagem do teu funil.",
        "A taxa de passagem muda com o produto, o ticket e a origem do contato, por isso a comparação mais útil é a do teu funil com ele mesmo, semana a semana. Se a passagem de orçamento pra negociação cai, o problema está no preço, na proposta ou no follow-up. Se a passagem de conversa pra qualificado cai, olha primeiro o anúncio e o público.",
        "Pra quem anuncia, vale dar um passo a mais: mandar as etapas do funil de volta pra Meta. A API de Conversões pra conversas aceita, entre outros, os eventos LeadSubmitted, QualifiedLead e Purchase. Quando o CRM envia esses eventos, a campanha aprende com quem qualificou e comprou, e você enxerga o custo por cliente por anúncio, além do custo por conversa.",
      ],
    },
    {
      titulo: "Um exemplo de João Pessoa",
      paragrafos: [
        "Pensa numa loja de móveis planejados em João Pessoa que anuncia no Instagram pra quem mora em Manaíra, Cabo Branco e Altiplano. A conversa chega pelo anúncio de mensagem, o vendedor pergunta qual ambiente a pessoa quer montar e se o imóvel já está pronto. Quem responde entra em qualificado. Quem recebe o projeto com valor entra em orçamento. Quem marca visita ao showroom entra em negociação.",
        "No fim do mês, o dono vê quantas conversas cada bairro trouxe, em que etapa a maioria parou e quanto custou cada venda. Se muita gente para no orçamento, o próximo teste é a proposta. Se pouca gente qualifica, o próximo teste é o anúncio.",
      ],
    },
  ],
  faq: [
    {
      p: "Dá pra fazer funil de vendas no WhatsApp Business gratuito?",
      r: "Dá. Com etiquetas (ou listas, nas versões mais novas) você marca a etapa de cada conversa e conta no fim da semana. Pra vários vendedores no mesmo número e medição por anúncio, o CRM com a API oficial é o caminho.",
    },
    {
      p: "Quantas etapas deve ter um funil de vendas no WhatsApp?",
      r: "A gente recomenda cinco etapas mais a de perdido: conversa, qualificado, orçamento, negociação e venda. Menos que isso esconde onde a venda trava; mais que isso costuma confundir o time na hora de marcar.",
    },
    {
      p: "Qual a diferença entre funil de vendas e CRM?",
      r: "O funil é o desenho das etapas que o cliente percorre até comprar. O CRM é a ferramenta que guarda esse funil, registra cada mudança de etapa e mostra os números.",
    },
    {
      p: "Como saber qual anúncio trouxe a venda do WhatsApp?",
      r: "Marca a origem de cada conversa com etiqueta ou no CRM e, se possível, envia os eventos de qualificação e compra pela API de Conversões da Meta. Assim a venda volta pra campanha que trouxe o contato.",
    },
  ],
  servicos: ["crm-ia-whatsapp", "consultoria-de-marketing-e-vendas", "mensuracao-e-painel"],
  publicado: "2026-12-21",
  atualizado: "2026-12-21",
  fontes: [
    { nome: "Central de ajuda do WhatsApp: como usar as etiquetas", url: "https://faq.whatsapp.com/3398508707096369/?locale=pt_BR&cms_platform=android" },
    { nome: "Central de ajuda do WhatsApp: como usar as listas", url: "https://faq.whatsapp.com/2861038884085362/?cms_platform=android&locale=pt_BR" },
    { nome: "Meta for Developers: API de Conversões para mensagens comerciais", url: "https://developers.facebook.com/docs/marketing-api/conversions-api/business-messaging" },
  ],
};

export default post;
