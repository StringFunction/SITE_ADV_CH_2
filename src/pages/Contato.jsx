import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const info = [
  { icon: Mail, label: "E-mail", value: "contato@charlessiqueira.adv.br" },
  { icon: Phone, label: "Telefone", value: "+55 (11) 99999-0000" },
  { icon: MapPin, label: "Endereço", value: "Av. Paulista, 1000 — Bela Vista, São Paulo/SP" },
  { icon: Clock, label: "Atendimento", value: "Seg. a Sex., das 9h às 18h" },
];

function Field({ label, name, type = "text", required, placeholder }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>
      <input name={name} type={type} required={required} placeholder={placeholder}
        className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors focus:border-accent" />
    </div>
  );
}

export default function Contato() {
  const [sent, setSent] = useState(false);
  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 5000);
  }
  return (
    <>
      <section className="border-b border-border/60 bg-background">
        <div className="container-prose py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Contato</p>
          <h1 className="mt-6 max-w-3xl text-balance font-serif text-4xl leading-[1.05] md:text-6xl">
            Estamos prontos para ouvir o seu caso.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Preencha o formulário ou utilize um dos canais ao lado. Respondemos em até um dia útil, com discrição e atenção.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-prose grid gap-16 py-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <ul className="space-y-8">
              {info.map((i) => (
                <li key={i.label} className="flex gap-5">
                  <i.icon className="mt-1 size-5 text-accent" strokeWidth={1.5} />
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{i.label}</p>
                    <p className="mt-1 text-foreground">{i.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={onSubmit} className="md:col-span-7 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Nome" name="nome" required />
              <Field label="E-mail" name="email" type="email" required />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Telefone" name="telefone" />
              <Field label="Área" name="area" placeholder="Previdenciário, Empresarial, Criminal..." />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">Mensagem</label>
              <textarea name="mensagem" required rows={6}
                className="mt-3 w-full border-b border-border bg-transparent py-3 text-foreground outline-none transition-colors focus:border-accent" />
            </div>
            <button type="submit"
              className="rounded-sm bg-foreground px-8 py-4 text-xs uppercase tracking-[0.25em] text-background transition-opacity hover:opacity-90">
              Enviar mensagem
            </button>
            {sent && <p className="text-sm text-accent">Mensagem enviada. Entraremos em contato em breve.</p>}
          </form>
        </div>
      </section>
    </>
  );
}
