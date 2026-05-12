import { Link } from "react-router-dom";
import { GraduationCap, Scale, Building2, Users, ArrowUpRight } from "lucide-react";
import charles from "../assets/charles.jpg";

const valores = [
  { t: "Técnica", d: "Fundamentação rigorosa, atualização constante e estratégia construída sobre conhecimento aprofundado." },
  { t: "Ética", d: "Transparência absoluta com o cliente, do diagnóstico inicial à conclusão de cada caso." },
  { t: "Proximidade", d: "Atendimento direto, escuta atenta e comunicação clara em cada etapa do processo." },
];

const trajetoria = [
  { ano: "2013", titulo: "Graduação em Direito — FGF", desc: "Bacharel em Direito pela Faculdade Integrada da Grande Fortaleza. Inscrito na OAB/CE no mesmo ano, com atuação em Direito Penal e Processual Penal." },
  { ano: "2013 – 2014", titulo: "Secretaria de Justiça e Cidadania — SEJUS/CE", desc: "Atuação como advogado na Secretaria de Justiça e Cidadania do Estado do Ceará." },
  { ano: "2014 – 2017", titulo: "Procuradoria Geral de Justiça — MP/CE", desc: "Assessor Jurídico Especial junto ao Ministério Público do Estado do Ceará, com atuação em matéria criminal." },
  { ano: "2016", titulo: "JURDECON — Programa Estadual de Defesa do Consumidor", desc: "Convocado como assessor jurídico na Junta Recursal, atuando em pareceres, minutas e despachos em recursos administrativos." },
  { ano: "2017", titulo: "Doutorado em Direito Penal — UBA", desc: "Aceito como aluno do programa de Doutorado em Direito Penal pela Universidade de Buenos Aires, Argentina." },
  { ano: "2019 – 2022", titulo: "Mestrado em Criminologia — UCES", desc: "Mestrado na Universidad de Ciencias Empresariales y Sociales, em Buenos Aires, com dois semestres cursados na Argentina." },
  { ano: "Hoje", titulo: "Advocacia criminal e consultoria empresarial", desc: "Atuação como criminalista e consultor jurídico no âmbito empresarial, além de pesquisador em Direitos Humanos, Novos Direitos, Direitos Homoafetivos, Direito Penal e Crimes Informáticos." },
];

const destaques = [
  { icon: Scale, label: "OAB/CE", value: "Inscrito desde 2013" },
  { icon: GraduationCap, label: "Pós-graduação", value: "Doutorado UBA · Mestrado UCES" },
  { icon: Building2, label: "Experiência", value: "MP/CE · SEJUS · JURDECON" },
  { icon: Users, label: "Atuação Pro Bono", value: "Previdência Social · baixa renda" },
];

export default function Sobre() {
  return (
    <>
      <section className="border-b border-border/60 bg-background">
        <div className="container-prose py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Sobre</p>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl leading-[1.05] md:text-6xl">
            Um escritório feito de causas, não de números.
          </h1>
          <p className="mt-8 max-w-2xl text-muted-foreground md:text-lg">
            Trajetória construída entre o Ministério Público, a advocacia criminal e a pesquisa acadêmica — sempre com olhar atento ao impacto humano de cada decisão.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-prose grid gap-16 py-24 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div className="sticky top-28">
              <div className="relative">
                <img src={charles} alt="Charles Siqueira, advogado" loading="lazy"
                  className="w-full rounded-sm object-cover grayscale transition-all duration-700 hover:grayscale-0"
                  style={{ boxShadow: "var(--shadow-elegant)" }} />
                <div className="absolute -bottom-6 -right-6 hidden h-24 w-24 border-r-2 border-b-2 border-accent md:block" />
              </div>
              <div className="mt-10 border-l-2 border-accent pl-5">
                <p className="font-serif text-2xl leading-tight">Charles Siqueira</p>
                <p className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">Advogado · OAB/CE</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-7">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Perfil</p>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl">Advogado fundador</h2>
            <div className="mt-8 space-y-5 text-muted-foreground md:text-lg md:leading-relaxed">
              <p>Advogado com atuação consolidada em direito previdenciário, empresarial e criminal, Charles Siqueira fundou o escritório com a convicção de que cada caso é uma história — e merece ser tratado como tal.</p>
              <p>Pós-graduado em Direito e com mais de uma década de experiência em contencioso e consultoria, conduz pessoalmente os casos mais sensíveis do escritório, garantindo que técnica e atenção caminhem lado a lado.</p>
              <p>A atuação combina a precisão do conhecimento jurídico com a sensibilidade necessária para compreender o impacto humano e econômico de cada decisão.</p>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2">
              {destaques.map((d) => (
                <div key={d.label} className="bg-background p-6">
                  <d.icon className="size-5 text-accent" strokeWidth={1.25} />
                  <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{d.label}</p>
                  <p className="mt-1 text-sm text-foreground">{d.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-background">
        <div className="container-prose py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Trajetória</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Uma carreira entre instituições, academia e a advocacia.</h2>
              <p className="mt-6 max-w-md text-muted-foreground">Da Procuradoria-Geral de Justiça à pesquisa em Buenos Aires — uma formação que sustenta cada parecer e cada defesa.</p>
            </div>
            <ol className="md:col-span-8">
              {trajetoria.map((t) => (
                <li key={t.titulo} className="relative grid gap-2 border-l border-border py-8 pl-8 md:grid-cols-[120px_1fr] md:gap-8 md:pl-10">
                  <span className="absolute left-0 top-10 -translate-x-1/2 size-2.5 rounded-full bg-accent ring-4 ring-background" />
                  <span className="text-xs uppercase tracking-[0.25em] text-accent">{t.ano}</span>
                  <div>
                    <h3 className="font-serif text-xl leading-snug">{t.titulo}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-background">
        <div className="container-prose py-20">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Pesquisa</p>
              <h2 className="mt-4 font-serif text-3xl">Linhas de estudo e palestras</h2>
            </div>
            <div className="md:col-span-8">
              <ul className="grid gap-4 sm:grid-cols-2">
                {["Direitos Humanos","Novos Direitos","Direitos Homoafetivos","Direito Penal","Crimes Informáticos","Procriação assistida e homoparentalidade","Sistema penitenciário cearense","Atendimento Pro Bono — Previdência Social"].map((tema) => (
                  <li key={tema} className="flex items-start gap-3 border-t border-border pt-4 text-sm text-foreground">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {tema}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container-prose py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Valores</p>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl md:text-4xl">O que orienta o nosso trabalho</h2>
          <div className="mt-16 grid gap-px overflow-hidden rounded-sm bg-border md:grid-cols-3">
            {valores.map((v, i) => (
              <div key={v.t} className="bg-background p-10">
                <span className="text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-6 font-serif text-2xl">{v.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container-prose flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-center">
          <h2 className="max-w-xl font-serif text-2xl md:text-3xl">Vamos conversar sobre o seu caso?</h2>
          <Link to="/contato" className="inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-4 text-xs uppercase tracking-[0.25em] text-accent-foreground hover:opacity-90">
            Entrar em contato <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
