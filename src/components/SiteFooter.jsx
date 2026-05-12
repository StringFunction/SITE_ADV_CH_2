import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="container-prose grid gap-10 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl">Charles Siqueira</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Advocacia</p>
          <p className="mt-6 max-w-xs text-sm text-muted-foreground">
            Atuação técnica e estratégica em direito previdenciário, empresarial e criminal.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Navegação</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link to="/" className="hover:text-accent">Início</Link></li>
            <li><Link to="/sobre" className="hover:text-accent">Sobre</Link></li>
            <li><Link to="/contato" className="hover:text-accent">Contato</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contato</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>contato@charlessiqueira.adv.br</li>
            <li>+55 (11) 99999-0000</li>
            <li>Av. Paulista, 1000 — São Paulo</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container-prose flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Charles Siqueira Advocacia. Todos os direitos reservados.</p>
          <p>OAB/SP 000.000</p>
        </div>
      </div>
    </footer>
  );
}
