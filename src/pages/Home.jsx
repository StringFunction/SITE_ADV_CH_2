import { Link } from "react-router-dom";
import { ArrowUpRight, Scale, Building2, Shield, Briefcase } from "lucide-react";
import hero from "../assets/hero.jpg";

const areas = [
  { icon: Shield, title: "Direito Previdenciário", desc: "Aposentadorias, revisões, benefícios por incapacidade, BPC/LOAS e planejamento previdenciário com análise técnica completa." },
  { icon: Building2, title: "Direito Empresarial", desc: "Constituição de empresas, contratos, recuperação judicial, contencioso e consultoria estratégica para negócios." },
  { icon: Scale, title: "Direito Criminal", desc: "Defesa em todas as fases do processo penal, audiências de custódia, tribunal do júri e crimes empresariais." },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={hero} alt="Colunas clássicas ao entardecer" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
        <div className="container-prose flex min-h-[88vh] flex-col justify-center py-24 text-background">
          <p className="text-xs uppercase tracking-[0.4em] text-background/70">Charles Siqueira · Advocacia</p>
          <h1 className="mt-8 max-w-3xl text-balance font-serif text-5xl font-light leading-[1.05] md:text-7xl">
            Defesa técnica, discreta e estratégica.
          </h1>
          <p className="mt-8 max-w-xl text-base text-background/80 md:text-lg">
            Atuação em direito previdenciário, empresarial e criminal — com a profundidade que cada caso exige.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link to="/contato" className="inline-flex items-center gap-2 rounded-sm bg-background px-7 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition-transform hover:-translate-y-0.5">
              Falar com o escritório <ArrowUpRight className="size-4" />
            </Link>
            <Link to="/sobre" className="inline-flex items-center gap-2 rounded-sm border border-background/50 px-7 py-4 text-xs uppercase tracking-[0.25em] text-background hover:bg-background/10">
              Conhecer o escritório
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border/60 bg-background">
        <div className="container-prose grid gap-12 py-24 md:grid-cols-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground md:col-span-3">O escritório</p>
          <div className="md:col-span-9">
            <h2 className="text-balance font-serif text-3xl leading-tight md:text-5xl">
              Um trabalho jurídico construído sobre técnica, ética e proximidade com o cliente.
            </h2>
            <p className="mt-8 max-w-2xl text-muted-foreground">
              Acreditamos que cada demanda exige escuta atenta, leitura precisa do contexto e uma estratégia desenhada sob medida. Não trabalhamos com soluções genéricas — trabalhamos com pessoas e decisões.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-prose py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Áreas de atuação</p>
              <h2 className="mt-4 font-serif text-3xl md:text-4xl">Especialidades</h2>
            </div>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-border md:grid-cols-3">
            {areas.map((a) => (
              <article key={a.title} className="group bg-background p-10 transition-colors hover:bg-card">
                <a.icon className="size-7 text-accent" strokeWidth={1.25} />
                <h3 className="mt-8 font-serif text-2xl">{a.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
                <div className="mt-10 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-foreground">
                  <Briefcase className="size-3.5" /> Saiba mais
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-prose grid gap-10 py-24 md:grid-cols-12 md:items-end">
          <h2 className="text-balance font-serif text-3xl leading-tight md:col-span-8 md:text-5xl">
            Cada caso merece a atenção de quem entende o peso de uma decisão.
          </h2>
          <div className="md:col-span-4 md:text-right">
            <Link to="/contato" className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 text-xs uppercase tracking-[0.25em] text-accent-foreground hover:opacity-90">
              Agendar consulta <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
