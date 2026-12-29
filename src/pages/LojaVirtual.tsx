// Página de criação de loja virtual, com layout próprio (as outras páginas de
// serviço usam o molde de PaginaDetalhe). Visual da /comecar: escuro, vidro e luz
// roxa. Os textos de "o que entra", etapas e perguntas vêm de src/data/servicos.ts,
// que também alimenta o schema e o llms.txt.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import {
  ArrowLeft, ArrowRight, BadgeCheck, Check, Lock, MessageCircle, PackageCheck, Plus, RefreshCw, Activity, Truck,
} from "lucide-react";
import Layout from "@/components/site/Layout";
import { CartaoResultado, Trilha } from "@/components/site/Blocos";
import { servicoPorSlug } from "@/data/servicos";
import { resultadoPorId, type Resultado } from "@/data/resultados";
import { site, wa } from "@/data/site";
import NotFound from "./NotFound";
import poltrona from "@/assets/loja/poltrona.webp";
import luminaria from "@/assets/loja/luminaria.webp";
import mesa from "@/assets/loja/mesa.webp";
import sofa from "@/assets/loja/sofa.webp";
import fotoMatheus from "@/assets/time/matheus.webp";
import fotoFrank from "@/assets/time/frank.webp";
import fotoLuciano from "@/assets/time/luciano.webp";
import fotoKairo from "@/assets/time/kairo.webp";
import "./comecar.css";
import "./loja.css";

const SLUG = "criacao-de-loja-virtual";
const ORIGEM = `servicos-${SLUG}`;

const cliqueWa = (origem: string) => () => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "click_whatsapp", origem });
};

// ── Topo: a loja num celular, com o que acontece por trás de cada compra ──
const avisos = [
  { Icone: Truck, titulo: "Frete calculado", nota: "na página do produto" },
  { Icone: RefreshCw, titulo: "Estoque sincronizado", nota: "com o sistema da empresa" },
  { Icone: PackageCheck, titulo: "Pedido pago", nota: "enviado pro ERP" },
  { Icone: Activity, titulo: "Venda registrada", nota: "no anúncio que trouxe o cliente" },
];

const Palco = () => (
  <div className="lv-palco" aria-hidden>
    <div className="lv-fone">
      <div className="lv-tela">
        <div className="lv-barra"><Lock size={10} /> sualoja.com.br</div>
        <img className="lv-foto" src={poltrona} alt="" width={640} height={640} />
        <div className="lv-miniaturas">
          {[poltrona, sofa, mesa, luminaria].map((f) => <img key={f} src={f} alt="" width={80} height={80} loading="lazy" />)}
        </div>
        <div className="px-3.5 pt-3 pb-4">
          <p className="font-semibold text-[13px] leading-tight">Poltrona Lume em bouclé</p>
          <p className="lv-preco mt-1.5">R$ 1.890</p>
          <p className="text-[10.5px] text-[#6c6775]">ou 10x de R$ 189 sem juros</p>
          <p className="lv-frete"><Truck size={13} /> Frete grátis · chega em 4 dias úteis</p>
          <span className="lv-comprar">Comprar agora</span>
        </div>
      </div>
    </div>
    {avisos.map(({ Icone, titulo, nota }, i) => (
      <div key={titulo} className={`lv-aviso lv-aviso-${i + 1}`}>
        <i><Icone size={15} /></i>
        <span>{titulo}<small>{nota}</small></span>
      </div>
    ))}
  </div>
);

// ── Prova em números. Sempre por segmento, nunca ligada a nome de cliente. ──
const numeros = [
  { valor: "R$ 20 mi", texto: "por ano num e-commerce de brinquedos que começou do zero, em 4 anos" },
  { valor: "2,1% → 3,4%", texto: "de conversão numa loja de moda, com a mesma visita" },
  { valor: "R$ 187 → R$ 221", texto: "de ticket médio na mesma loja de moda" },
  { valor: site.vendasGeradas.replace("milhões", "mi"), texto: "em vendas geradas pra clientes da Domous" },
];

// ── Onde uma loja nova perde venda, e como a Domous entrega cada ponto ──
const pontos = [
  { titulo: "Frete que aparece só no fim", texto: "O cliente monta o carrinho, descobre o frete na última tela e desiste. A gente configura transportadora, retirada na loja e regra de frete grátis, e mostra o valor já na página do produto." },
  { titulo: "Checkout com passo demais", texto: "Cada campo a mais é gente saindo. Pix, cartão parcelado e boleto num fluxo curto, testado com compra de verdade antes de abrir." },
  { titulo: "Estoque que não bate com a loja física", texto: "Vender o que não tem custa o cliente e a avaliação. O sistema da empresa continua mandando em estoque e preço, e o pedido pago volta pra ele." },
  { titulo: "Produto com uma foto e duas linhas", texto: "Quem não tira a dúvida na página pergunta no direct ou vai embora. Cada produto sai com título, descrição, variação, medidas e parcelamento." },
  { titulo: "Catálogo reprovado no Google e no Meta", texto: "Sem catálogo aprovado não existe Google Shopping nem anúncio de produto. O catálogo já sai no padrão do Merchant Center e do Meta." },
  { titulo: "Venda que ninguém sabe de onde veio", texto: "Pixel faltando ou contando em dobro faz o anúncio aprender errado. GA4, pixel e API de Conversões são conferidos pedido a pedido." },
];

// ── Conta: quanto pesa a conversão com a mesma visita ──
const reais = (n: number) => `R$ ${Math.round(n).toLocaleString("pt-BR")}`;
const pct = (n: number) => `${n.toFixed(1).replace(".", ",")}%`;
const faixa = (v: number, min: number, max: number) => ({ "--p": `${((v - min) / (max - min)) * 100}%` }) as CSSProperties;

const Conta = () => {
  const [visitas, setVisitas] = useState(10000);
  const [ticket, setTicket] = useState(187);
  const [hoje, setHoje] = useState(2.1);
  const [nova, setNova] = useState(3.4);
  const fatHoje = visitas * (hoje / 100) * ticket;
  const fatNova = visitas * (nova / 100) * ticket;
  const dif = fatNova - fatHoje;

  return (
    <div className="cm-painel grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <div className="grid gap-7 content-start">
        <label>
          <span className="lv-rotulo">Visitas na loja por mês: <b className="text-white">{visitas.toLocaleString("pt-BR")}</b></span>
          <input type="range" className="lv-faixa" min={1000} max={100000} step={1000} value={visitas} style={faixa(visitas, 1000, 100000)} onChange={(e) => setVisitas(+e.target.value)} />
        </label>
        <label>
          <span className="lv-rotulo">Ticket médio: <b className="text-white">{reais(ticket)}</b></span>
          <input type="range" className="lv-faixa" min={30} max={3000} step={1} value={ticket} style={faixa(ticket, 30, 3000)} onChange={(e) => setTicket(+e.target.value)} />
        </label>
        <label>
          <span className="lv-rotulo">Conversão de hoje: <b className="text-white">{pct(hoje)}</b></span>
          <input type="range" className="lv-faixa" min={0.3} max={6} step={0.1} value={hoje} style={faixa(hoje, 0.3, 6)} onChange={(e) => setHoje(+e.target.value)} />
        </label>
        <label>
          <span className="lv-rotulo">Conversão com a loja ajustada: <b className="text-white">{pct(nova)}</b></span>
          <input type="range" className="lv-faixa" min={0.3} max={6} step={0.1} value={nova} style={faixa(nova, 0.3, 6)} onChange={(e) => setNova(+e.target.value)} />
        </label>
      </div>
      <div>
        <dl className="lv-resultado" aria-live="polite">
          <div>
            <dt>Faturamento hoje, por mês</dt>
            <dd className="lv-valor text-3xl md:text-4xl" style={{ color: "rgba(255,255,255,0.7)" }}>{reais(fatHoje)}</dd>
          </div>
          <div>
            <dt>Com {pct(nova)} de conversão, por mês</dt>
            <dd className="lv-valor text-3xl md:text-4xl">{reais(fatNova)}</dd>
          </div>
          <div>
            <dt>Diferença em 12 meses, com a mesma visita</dt>
            <dd className="lv-valor text-4xl md:text-6xl"><span className="lv-roxo">{dif < 0 ? "- " : "+ "}{reais(Math.abs(dif) * 12)}</span></dd>
          </div>
        </dl>
        <p className="text-sm mt-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
          A conta começa com os números de uma loja de moda atendida pela Domous: a conversão foi de 2,1% pra 3,4%, e o ticket médio
          ainda subiu de R$ 187 pra R$ 221. É uma conta pra mostrar o peso de cada ponto, sem promessa de resultado.
        </p>
      </div>
    </div>
  );
};

// ── Montador de escopo: 5 perguntas que viram a mensagem do WhatsApp ──
type Opcao = { v: string; l: string; d?: string; msg: string; entra?: string };
type Pergunta = { id: string; titulo: string; opcoes: Opcao[] };

const perguntas: Pergunta[] = [
  {
    id: "situacao", titulo: "Como você vende hoje?",
    opcoes: [
      { v: "fisica", l: "Loja física, ainda não vendo online", msg: "tenho loja física e ainda não vendo online", entra: "Loja nova, montada do zero" },
      { v: "social", l: "Vendo por Instagram e WhatsApp", msg: "vendo por Instagram e WhatsApp", entra: "Loja nova, com o catálogo que hoje está no Instagram e no WhatsApp" },
      { v: "migrar", l: "Já tenho loja virtual e quero trocar ou refazer", msg: "já tenho loja virtual e quero trocar ou refazer", entra: "Migração da loja atual, com os endereços antigos redirecionados" },
    ],
  },
  {
    id: "produtos", titulo: "Quantos produtos vão pra loja?",
    opcoes: [
      { v: "50", l: "Até 50", msg: "até 50 produtos", entra: "Cadastro de até 50 produtos" },
      { v: "300", l: "De 50 a 300", msg: "de 50 a 300 produtos", entra: "Cadastro de 50 a 300 produtos" },
      { v: "1000", l: "De 300 a 1.000", msg: "de 300 a 1.000 produtos", entra: "Cadastro de 300 a 1.000 produtos" },
      { v: "mais", l: "Mais de 1.000", msg: "mais de 1.000 produtos", entra: "Carga de mais de 1.000 produtos, direto do seu sistema ou de planilha" },
    ],
  },
  {
    id: "sistema", titulo: "A empresa usa sistema de gestão (ERP)?",
    opcoes: [
      { v: "sim", l: "Uso e quero integrar com a loja", msg: "uso ERP e quero integrar", entra: "Integração com o seu sistema: estoque, preço e pedido" },
      { v: "talvez", l: "Uso, mas não sei se integra", msg: "uso ERP e não sei se integra", entra: "Checagem da integração do seu sistema antes de fechar o escopo" },
      { v: "nao", l: "Não uso sistema", msg: "não uso ERP", entra: "Estoque e pedidos controlados direto na plataforma" },
    ],
  },
  {
    id: "marketplace", titulo: "E marketplace?",
    opcoes: [
      { v: "ja", l: "Já vendo em marketplace", msg: "já vendo", entra: "Marketplaces ligados ao estoque da loja" },
      { v: "quero", l: "Quero começar junto com a loja", msg: "quero começar junto com a loja", entra: "Entrada em marketplace ligada ao estoque da loja" },
      { v: "nao", l: "Agora não", msg: "agora não" },
    ],
  },
  {
    id: "faturamento", titulo: "Quanto a empresa fatura por mês?",
    opcoes: [
      { v: "ate100", l: "Até R$ 100 mil", msg: "até R$ 100 mil por mês" },
      { v: "100a300", l: "R$ 100 a 300 mil", msg: "entre R$ 100 mil e R$ 300 mil por mês" },
      { v: "300a1mi", l: "R$ 300 mil a 1 milhão", msg: "entre R$ 300 mil e R$ 1 milhão por mês" },
      { v: "acima1mi", l: "Acima de R$ 1 milhão", msg: "acima de R$ 1 milhão por mês" },
    ],
  },
];

const sempreEntra = [
  "Vitrine desenhada pro celular, na identidade da sua marca",
  "Checkout, pagamento e frete testados com compra de verdade",
  "GA4, pixel, API de Conversões e catálogo pro Google e pro Meta",
  "Campanha de lançamento com tráfego pago",
];

const luzNaOpcao = (e: ReactPointerEvent<HTMLElement>) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>(".cm-opcao");
  if (!el) return;
  const b = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - b.left}px`);
  el.style.setProperty("--y", `${e.clientY - b.top}px`);
};

const Montador = () => {
  const [r, setR] = useState<Record<string, string>>({});
  const [passo, setPasso] = useState(0);
  const espera = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(espera.current), []);

  const fim = passo >= perguntas.length;
  const escolhidas = perguntas.map((p) => p.opcoes.find((o) => o.v === r[p.id]));
  const [situacao, produtos, sistema, marketplace, faturamento] = escolhidas;
  const mensagem = fim
    ? `Oi! Quero criar minha loja virtual. Hoje ${situacao?.msg}. Catálogo: ${produtos?.msg}. Sistema: ${sistema?.msg}. Marketplace: ${marketplace?.msg}. Faturamento: ${faturamento?.msg}. Pode me passar o orçamento?`
    : "Oi! Quero criar minha loja virtual.";
  const entra = [...escolhidas.map((o) => o?.entra).filter((t): t is string => !!t), ...sempreEntra];

  const escolher = (id: string, v: string) => {
    setR((a) => ({ ...a, [id]: v }));
    clearTimeout(espera.current);
    espera.current = setTimeout(() => setPasso((p) => p + 1), 260);
  };

  const pergunta = perguntas[passo];

  return (
    <div className="cm-painel" onPointerMove={luzNaOpcao}>
      <div className="lv-passos" aria-hidden>
        {perguntas.map((p, i) => <span key={p.id} data-ok={i < passo || fim ? "1" : "0"} />)}
      </div>

      {!fim && pergunta && (
        <div key={pergunta.id} className="cm-entra">
          <p className="text-sm mb-3" style={{ color: "var(--cm-texto-2)" }}>Pergunta {passo + 1} de {perguntas.length}</p>
          <h3 className="cm-titulo-2 mb-6">{pergunta.titulo}</h3>
          <div role="radiogroup" aria-label={pergunta.titulo} className="grid gap-3">
            {pergunta.opcoes.map((o) => (
              <button key={o.v} type="button" role="radio" aria-checked={r[pergunta.id] === o.v} onClick={() => escolher(pergunta.id, o.v)} className="cm-opcao">
                <span className="cm-opcao-titulo">{o.l}</span>
                <Check className="cm-check w-5 h-5" aria-hidden />
              </button>
            ))}
          </div>
          {passo > 0 && (
            <button type="button" onClick={() => setPasso(passo - 1)} className="cm-voltar mt-7">
              <ArrowLeft className="w-4 h-4" aria-hidden /> Voltar
            </button>
          )}
        </div>
      )}

      {fim && (
        <div className="cm-entra grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14" aria-live="polite">
          <div>
            <span className="cm-eyebrow mb-5">O escopo da sua loja</span>
            <h3 className="cm-titulo-2 mt-5 mb-5">Isso é o que entra no seu projeto.</h3>
            <ul className="lv-resumo">
              {entra.map((t) => <li key={t}><Check size={18} aria-hidden /> {t}</li>)}
            </ul>
          </div>
          <div className="lg:pt-12">
            <p className="lv-texto mb-6">
              Mande esse resumo no WhatsApp. Quem responder já sabe o tamanho da loja, e o orçamento vem fechado por escopo, com prazo por escrito.
            </p>
            <p className="rounded-2xl p-4 text-sm leading-relaxed mb-6" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid var(--cm-borda)", color: "rgba(255,255,255,0.85)" }}>
              {mensagem}
            </p>
            <a href={wa(mensagem, `${ORIGEM}-escopo`)} target="_blank" rel="noopener noreferrer" data-cta="whatsapp" data-origem={`${ORIGEM}-escopo`} onClick={cliqueWa(`${ORIGEM}-escopo`)} className="cm-botao w-full">
              <MessageCircle className="w-5 h-5" aria-hidden /> Pedir orçamento no WhatsApp
            </a>
            <button type="button" onClick={() => { setR({}); setPasso(0); }} className="cm-voltar mt-6">Responder de novo</button>
          </div>
        </div>
      )}
    </div>
  );
};

const gente = [
  { nome: "Matheus", cargo: "Gestor de e-commerce", texto: "Monta e otimiza as lojas: produtos, páginas e ofertas.", foto: fotoMatheus },
  { nome: "Frank", cargo: "Designer", texto: "Desenha a vitrine e os banners na identidade da marca.", foto: fotoFrank },
  { nome: "Luciano", cargo: "Gestor de tráfego", texto: "Sobe a campanha de lançamento, o Google Shopping e o catálogo no Meta.", foto: fotoLuciano },
  { nome: "Kairo Lucas", cargo: "Fundador e CEO", texto: "Define a estratégia da loja: oferta, preço, kits e canais.", foto: fotoKairo },
];

const plataformas = [
  {
    nome: "Shopify",
    quando: "Pra marca que quer mais liberdade de layout, muitos aplicativos ou vender também pra fora do Brasil.",
    itens: ["Loja de aplicativos grande, pra quase toda necessidade", "Temas flexíveis e checkout rápido", "Venda em mais de um país e mais de uma moeda"],
  },
  {
    nome: "Tray",
    quando: "Pra empresa que já usa ERP brasileiro e quer marketplace ligado à loja desde o começo.",
    itens: ["Integração com ERPs e meios de pagamento do Brasil", "Marketplaces ligados ao mesmo estoque", "Plataforma brasileira, com suporte em português"],
  },
];

const LojaVirtual = () => {
  const pagina = servicoPorSlug(SLUG);
  const [barra, setBarra] = useState(false);

  // Barra fixa do celular: entra depois do topo e some quando o montador aparece.
  useEffect(() => {
    const aoRolar = () => {
      const escopo = document.getElementById("escopo");
      const perto = escopo ? escopo.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      setBarra(window.scrollY > 620 && !perto);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  if (!pagina) return <NotFound />;
  const resultados = pagina.resultados.map(resultadoPorId).filter((x): x is Resultado => !!x);

  return (
    <Layout origem={ORIGEM}>
      <div className="cm lv">
        <div className="cm-fundo" aria-hidden>
          <div className="cm-luz cm-luz-1" />
          <div className="cm-luz cm-luz-2" />
          <div className="cm-grade" />
          <div className="cm-grao" />
        </div>

        {/* 1. Topo */}
        <section className="pt-28 pb-16 md:pt-36 md:pb-24">
          <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
            <div className="hero-entrada">
              <Trilha itens={[{ nome: "Início", href: "/" }, { nome: "Serviços", href: "/servicos/" }, { nome: pagina.nome, href: `/servicos/${SLUG}/` }]} />
              <p className="cm-eyebrow mb-6">Shopify e Tray</p>
              <h1 className="mb-6">Criação de loja virtual <span className="lv-roxo">pronta pra vender</span> no primeiro dia</h1>
              <p className="lv-texto md:text-lg max-w-xl mb-9">
                A Domous entrega a loja inteira: vitrine, catálogo, checkout, frete, pagamento, integração com o seu sistema e campanha de
                lançamento. Quem monta é a operação que levou um e-commerce de brinquedos do zero a R$ 20 milhões por ano.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#escopo" className="cm-botao">Montar o escopo da minha loja <ArrowRight className="w-5 h-5" aria-hidden /></a>
                <a href={wa(pagina.waTexto, ORIGEM)} target="_blank" rel="noopener noreferrer" data-cta="whatsapp" data-origem={ORIGEM} onClick={cliqueWa(ORIGEM)} className="cm-botao-2 gap-2">
                  <MessageCircle className="w-5 h-5" aria-hidden /> Falar no WhatsApp
                </a>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm" style={{ color: "var(--cm-texto-2)" }}>
                {["Loja e contas no nome da sua empresa", "Orçamento fechado por escopo", "Prazo por escrito"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><BadgeCheck size={16} style={{ color: "var(--lv-roxo-claro)" }} aria-hidden /> {t}</li>
                ))}
              </ul>
            </div>
            <Palco />
          </div>
        </section>

        {/* 2. Prova em números */}
        <section>
          <div className="section-shell">
            <dl className="lv-numeros">
              {numeros.map((n) => (
                <div key={n.valor} className="flex flex-col-reverse justify-end">
                  <dt>{n.texto}</dt>
                  <dd>{n.valor}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs mt-4" style={{ color: "rgba(255,255,255,0.4)" }}>Números reais de operações da Domous. Por confidencialidade, aparecem pelo segmento do cliente.</p>
          </div>
        </section>

        {/* 3. Onde a venda se perde */}
        <section className="lv-secao">
          <div className="section-shell">
            <div className="max-w-3xl mb-12">
              <p className="cm-eyebrow mb-5">Antes de abrir</p>
              <h2 className="mb-5">Onde uma loja nova perde venda.</h2>
              <p className="lv-texto md:text-lg">
                Subir uma loja numa plataforma leva pouco tempo. O que decide se ela vende são seis pontos que pouca gente confere antes de abrir.
                Cada um deles entra no projeto.
              </p>
            </div>
            <ol className="lv-linhas">
              {pontos.map((p, i) => (
                <li key={p.titulo}>
                  <span className="lv-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 4. Conta */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell">
            <div className="max-w-3xl mb-10">
              <p className="cm-eyebrow mb-5">Faça a conta</p>
              <h2 className="mb-5">Quanto vale um ponto de conversão na sua loja.</h2>
              <p className="lv-texto md:text-lg">
                Loja bem montada vende mais com a mesma visita, sem gastar um real a mais em anúncio. Mexa nos números e veja o tamanho da diferença.
              </p>
            </div>
            <Conta />
          </div>
        </section>

        {/* 5. O que entra */}
        <section className="lv-secao lv-divisa" id="o-que-entra">
          <div className="section-shell">
            <div className="max-w-3xl mb-12">
              <p className="cm-eyebrow mb-5">O que entra</p>
              <h2 className="mb-5">A loja inteira, do domínio à primeira venda.</h2>
              <p className="lv-texto md:text-lg">Seis frentes, um time só. Você não precisa contratar um pra fazer o layout, outro pra integrar e outro pra anunciar.</p>
            </div>
            {pagina.secoes.map((s, i) => (
              <details key={s.titulo} className="lv-entra" open={i === 0}>
                <summary>
                  <span className="lv-num w-14 shrink-0 hidden md:block">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.titulo}</h3>
                  <Plus size={22} aria-hidden />
                </summary>
                <div className="lv-entra-corpo">
                  <div>{s.paragrafos.map((p) => <p key={p.slice(0, 30)} className="lv-texto">{p}</p>)}</div>
                  <ul>{s.itens?.map((item) => <li key={item}><Check size={17} aria-hidden /> {item}</li>)}</ul>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Plataforma */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell">
            <div className="max-w-3xl mb-12">
              <p className="cm-eyebrow mb-5">Plataforma</p>
              <h2 className="mb-5">Shopify ou Tray. A gente trabalha com as duas.</h2>
              <p className="lv-texto md:text-lg">A indicação sai do seu catálogo, do sistema que a empresa usa e de onde você vende, e vai por escrito no escopo.</p>
            </div>
            <div className="lv-duas">
              {plataformas.map((p) => (
                <div key={p.nome}>
                  <h3 className="text-3xl mb-3">{p.nome}</h3>
                  <p className="lv-texto mb-6">{p.quando}</p>
                  <ul className="grid gap-3">
                    {p.itens.map((item) => (
                      <li key={item} className="flex gap-3 leading-snug" style={{ color: "rgba(255,255,255,0.9)" }}>
                        <Check size={17} className="shrink-0 mt-0.5" style={{ color: "var(--lv-roxo-claro)" }} aria-hidden /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Etapas */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell">
            <div className="max-w-3xl mb-12">
              <p className="cm-eyebrow mb-5">Como funciona</p>
              <h2 className="mb-5">Quatro etapas, com data em cada uma.</h2>
            </div>
            <ol className="passos-linha grid gap-9 lg:grid-cols-4 lg:gap-8">
              {pagina.etapas?.map((e, i) => (
                <li key={e.titulo}>
                  <span className="lv-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl mt-2 mb-2">{e.titulo}</h3>
                  <p className="lv-texto text-[15px]">{e.texto}</p>
                </li>
              ))}
            </ol>
            <div className="cm-painel mt-14 grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-12 md:items-center">
              <h3 className="text-2xl">O que a gente precisa de você</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {["Fotos, preços e informações dos produtos", "Acesso ao sistema da empresa, se tiver", "Dados da empresa pra pagamento e frete", "Uma pessoa pra aprovar cada etapa"].map((t) => (
                  <li key={t} className="flex gap-3 leading-snug" style={{ color: "rgba(255,255,255,0.9)" }}>
                    <Check size={17} className="shrink-0 mt-0.5" style={{ color: "var(--lv-roxo-claro)" }} aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Resultados */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell">
            <div className="max-w-3xl mb-12">
              <p className="cm-eyebrow mb-5">Resultados</p>
              <h2 className="mb-5">O que acontece depois que a loja abre.</h2>
              <p className="lv-texto md:text-lg">Dois e-commerces operados pela Domous. Por confidencialidade, os resultados aparecem pelo segmento.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {resultados.map((x) => <CartaoResultado key={x.id} r={x} />)}
            </div>
            <a href="/cases/" className="cm-voltar mt-8">Ver todos os resultados <ArrowRight className="w-4 h-4" aria-hidden /></a>
          </div>
        </section>

        {/* 9. Quem faz */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div>
              <p className="cm-eyebrow mb-5">Time</p>
              <h2 className="mb-5">Quem monta a sua loja.</h2>
              <p className="lv-texto md:text-lg">
                Loja, design, anúncio e estratégia no mesmo time de 10 pessoas, em João Pessoa. Quem cadastra o produto fala com quem anuncia, então o
                catálogo já sai pronto pra campanha.
              </p>
              <a href="/sobre/" className="cm-voltar mt-6">Conhecer a Domous <ArrowRight className="w-4 h-4" aria-hidden /></a>
            </div>
            <ul className="lv-gente">
              {gente.map((g) => (
                <li key={g.nome}>
                  <img src={g.foto} alt={`${g.nome}, ${g.cargo} da Domous`} width={112} height={112} loading="lazy" decoding="async" />
                  <div>
                    <p className="font-semibold text-white">{g.nome} <span className="font-normal text-sm" style={{ color: "var(--lv-roxo-claro)" }}>· {g.cargo}</span></p>
                    <p className="text-[15px] mt-1" style={{ color: "var(--cm-texto-2)" }}>{g.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. Montador de escopo */}
        <section className="lv-secao lv-divisa scroll-mt-20" id="escopo">
          <div className="section-shell">
            <div className="max-w-3xl mb-10">
              <p className="cm-eyebrow mb-5">Orçamento</p>
              <h2 className="mb-5">Monte o escopo da sua loja em 5 perguntas.</h2>
              <p className="lv-texto md:text-lg">No fim você vê o que entra no seu projeto e manda tudo pro WhatsApp da Domous já resumido.</p>
            </div>
            <div className="max-w-4xl"><Montador /></div>
          </div>
        </section>

        {/* 11. Perguntas */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <div>
              <p className="cm-eyebrow mb-5">Perguntas</p>
              <h2>Antes de conversar, tire suas dúvidas.</h2>
            </div>
            <div>
              {pagina.faq.map((f) => (
                <details key={f.p} className="lv-faq">
                  <summary><h3>{f.p}</h3><Plus size={20} aria-hidden /></summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Depois da loja */}
        <section className="lv-secao lv-divisa">
          <div className="section-shell">
            <h2 className="mb-10 max-w-2xl">Depois que a loja abre.</h2>
            <ul className="lv-linhas">
              {[
                { t: "Assessoria de e-commerce", d: "Produto novo, kit, banner, data sazonal e conversão do site, mês a mês.", h: "/servicos/ecommerce/" },
                { t: "Google Ads", d: "Google Shopping e Performance Max em cima do catálogo da loja.", h: "/servicos/google-ads/" },
                { t: "Meta Ads", d: "Anúncio de catálogo e criativo novo todo mês no Instagram e no Facebook.", h: "/servicos/meta-ads/" },
              ].map((x, i) => (
                <li key={x.h}>
                  <span className="lv-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3><a href={x.h} className="hover:underline underline-offset-4">{x.t} <ArrowRight className="inline w-4 h-4 ml-1" aria-hidden /></a></h3>
                  <p>{x.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        {/* 13. Fechamento */}
        <section className="pb-20 md:pb-28">
          <div className="section-shell">
            <div className="cm-painel text-center md:py-16">
              <h2 className="mb-5 max-w-3xl mx-auto">Sua loja pode abrir <span className="lv-roxo">já vendendo.</span></h2>
              <p className="lv-texto md:text-lg max-w-2xl mx-auto mb-9">Responda 5 perguntas e receba o orçamento da sua loja no WhatsApp, fechado por escopo e com prazo por escrito.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="#escopo" className="cm-botao">Montar o escopo da minha loja <ArrowRight className="w-5 h-5" aria-hidden /></a>
                <a href={wa(pagina.waTexto, `${ORIGEM}-final`)} target="_blank" rel="noopener noreferrer" data-cta="whatsapp" data-origem={`${ORIGEM}-final`} onClick={cliqueWa(`${ORIGEM}-final`)} className="cm-botao-2 gap-2">
                  <MessageCircle className="w-5 h-5" aria-hidden /> Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="lv-fixa cm" style={{ minHeight: 0, background: "none" }} data-on={barra ? "1" : "0"}>
        <a href="#escopo" className="cm-botao">Montar o escopo da minha loja</a>
      </div>
    </Layout>
  );
};

export default LojaVirtual;
