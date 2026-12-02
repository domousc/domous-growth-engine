// Páginas avulsas: quanto custa, resultados, sobre e o guia.
import kairo from "@/assets/kairo-hero.webp";
import Layout from "@/components/site/Layout";
import Clientes from "@/components/site/Clientes";
import { Perguntas, Resultados, Secoes, Topo } from "@/components/site/Blocos";
import ContaRapida from "@/components/site/ContaRapida";
import MonteMensagem from "@/components/site/MonteMensagem";
import PainelExemplo from "@/components/site/PainelExemplo";
import QuemCuida from "@/components/site/QuemCuida";
import { guia, joaoPessoa, quantoCusta, resultadosPagina, sobre } from "@/data/paginas";
import { site } from "@/data/site";

export const QuantoCusta = () => (
  <Layout origem="quanto-custa">
    <Topo
      trilha={[{ nome: "Início", href: "/" }, { nome: "Quanto custa", href: "/quanto-custa/" }]}
      h1={quantoCusta.h1}
      resposta={quantoCusta.resposta}
      origem="quanto-custa"
      waTexto="Oi! Quero entender quanto custa trabalhar com a Domous."
    />
    <Secoes secoes={quantoCusta.secoes} />
    <Perguntas faq={quantoCusta.faq} />
    <ContaRapida origem="quanto-custa-conta" />
    <MonteMensagem origem="quanto-custa-final" titulo="Quer o valor pro teu caso? Monta tua mensagem" />
  </Layout>
);


export const Cases = () => (
  <Layout origem="cases">
    <Topo
      trilha={[{ nome: "Início", href: "/" }, { nome: "Resultados", href: "/cases/" }]}
      h1={resultadosPagina.h1}
      resposta={resultadosPagina.resposta}
      origem="cases"
    />
    <Resultados titulo="Números por segmento" />
    <Clientes titulo="Algumas empresas que já passaram pela Domous" />
    <PainelExemplo />
    <MonteMensagem origem="cases-final" titulo="Quer um resultado desses no teu negócio?" />
  </Layout>
);

export const Sobre = () => (
  <Layout origem="sobre">
    <Topo
      trilha={[{ nome: "Início", href: "/" }, { nome: "Sobre", href: "/sobre/" }]}
      h1={sobre.h1}
      resposta={sobre.resposta}
      origem="sobre"
    />
    <Secoes secoes={sobre.secoes} />
    <section className="pb-16 md:pb-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-md">
        <figure>
          <img src={kairo} alt="Kairo Lucas, fundador e CEO da Domous" width={1279} height={1920} loading="lazy" className="w-full rounded-3xl object-cover aspect-[4/5]" />
          <figcaption className="mt-3 text-sm text-muted-foreground">
            <a className="text-primary font-semibold" href="/sobre/kairo-lucas/">Kairo Lucas</a>, fundador e CEO. <a className="text-primary font-semibold" href={site.instagramKairo}>@kairolucas</a>
          </figcaption>
        </figure>
      </div>
    </section>
    <Clientes />
    <MonteMensagem origem="sobre-final" />
  </Layout>
);

export const Guia = () => (
  <Layout origem="guia">
    <Topo
      trilha={[
        { nome: "Início", href: "/" },
        { nome: "Como escolher uma agência de tráfego pago", href: "/como-escolher-agencia-de-trafego-pago/" },
      ]}
      h1={guia.h1}
      resposta={guia.resposta}
      origem="guia"
    />
    <Secoes secoes={guia.secoes} />
    <MonteMensagem origem="guia-final" titulo="Quer fazer essas perguntas pra Domous?" />
  </Layout>
);

export const JoaoPessoa = () => (
  <Layout origem="joao-pessoa">
    <Topo
      trilha={[
        { nome: "Início", href: "/" },
        { nome: "Agência de tráfego pago em João Pessoa", href: "/agencia-de-trafego-pago-em-joao-pessoa/" },
      ]}
      h1={joaoPessoa.h1}
      resposta={joaoPessoa.resposta}
      origem="joao-pessoa"
      waTexto="Oi! Sou de João Pessoa e quero entender como a Domous trabalha."
    />
    <Secoes secoes={joaoPessoa.secoes} />
    <section className="pb-12 md:pb-16">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-card">
          <p className="eyebrow mb-3">Google</p>
          <h2 className="text-2xl md:text-3xl mb-3">Nota 5,0 no Perfil da Empresa no Google</h2>
          <p className="text-muted-foreground leading-relaxed mb-5">
            As avaliações são de clientes da Domous e ficam públicas no Google, com o endereço, o horário e o caminho até o escritório no Cabo Branco.
          </p>
          <a href={site.perfilGoogle} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
            Ver as avaliações no Google
          </a>
        </div>
      </div>
    </section>
    <Resultados ids={joaoPessoa.resultados} titulo="Resultados por segmento" />
    <QuemCuida />
    <Clientes titulo="Algumas empresas que já passaram pela Domous" />
    <Perguntas faq={joaoPessoa.faq} />
    <MonteMensagem origem="joao-pessoa-final" />
  </Layout>
);
