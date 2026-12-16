import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUp, Heart } from "lucide-react";
import { familia, fotoUrl, totalPessoas, type Pessoa } from "@/data/familia";

function Garland({ ending = false }: { ending?: boolean }) {
  return (
    <div className={`garland ${ending ? "garland-ending" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none"><path d="M-20 15 Q720 210 1460 15" /></svg>
      {Array.from({ length: 13 }, (_, i) => {
        const position = (i + 0.5) / 13;
        return <span className="hanging-light" key={i} style={{ left: `${position * 100}%`, top: `${18 + 88 * Math.sin(position * Math.PI)}px`, transform: `rotate(${(0.5 - position) * 45}deg)` }}><span className="light-cap" /><span className="light-glass" /></span>;
      })}
    </div>
  );
}

function Polaroid({ nome, foto, className = "", priority = false }: { nome: string; foto: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, [foto]);
  return <figure className={`polaroid ${className}`}>
    <div className="photo-window">
      {failed ? <div className="photo-initial" role="img" aria-label={`Foto de ${nome} indisponível`}>{nome.charAt(0)}</div> : <img ref={imageRef} src={fotoUrl(foto)} alt={nome} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} width="400" height="500" onError={() => setFailed(true)} />}
    </div>
    <figcaption>{nome}</figcaption>
  </figure>;
}

function FamilyPerson({ pessoa, index, lit }: { pessoa: Pessoa; index: number; lit: boolean }) {
  return <article className={`family-person ${index % 2 ? "reversed" : ""} ${lit ? "is-lit" : ""}`} data-person={pessoa.foto} data-testid={`pessoa-${pessoa.foto}`} style={{ "--tilt": `${index % 2 ? 3 : -3}deg` } as CSSProperties}>
    <span className="person-wire" aria-hidden="true" />
    <span className="person-light" aria-hidden="true"><span className="light-cap" /><span className="light-glass" /></span>
    <div className="person-photo"><span className="clothespin" aria-hidden="true" /><Polaroid nome={pessoa.nome} foto={pessoa.foto} /></div>
    <div className="person-message"><span className="little-star" aria-hidden="true">✧</span><h3>{pessoa.nome}</h3><p>{pessoa.texto}</p><span className="message-rule" aria-hidden="true" /></div>
  </article>;
}

export default function App() {
  const mainRef = useRef<HTMLElement>(null);
  const [lights, setLights] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const all = familia.flatMap((group) => group.pessoas.map((person) => person.foto));
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLights(new Set(all));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const name = (entry.target as HTMLElement).dataset["person"];
        if (name) setLights((previous) => new Set([...previous, name]));
        if ((entry.target as HTMLElement).dataset["ending"]) setLights(new Set(all));
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.22 });
    mainRef.current?.querySelectorAll("[data-person], [data-ending]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  let personIndex = 0;
  return <main ref={mainRef} id="inicio" className="christmas-page">
    <header className="page-header"><a href="#inicio" className="header-wordmark"><Heart size={15} strokeWidth={1.5} /> Um Natal em família</a><span>COM CARINHO, DUDU</span></header>
    <section className="opening" aria-labelledby="page-title">
      <Garland />
      <div className="opening-content">
        <div className="opening-message"><span className="year-label"><span /> NATAL 2026 <span /></span><h1 id="page-title">Novena da<br />Família<br /><span>Andradinhos</span></h1><p>Role a tela e acenda uma luz<br className="desktop-break" /> para cada um de nós.</p><a className="begin-link" href="#irmas">Vamos acender nossas luzes <ArrowDown size={18} /></a></div>
        <div className="opening-photos" aria-label="Recordações da família"><Polaroid nome="Cristina" foto="cristina.jpg" className="opening-photo first" priority /><Polaroid nome="Cláudia" foto="claudia.jpg" className="opening-photo second" priority /><Polaroid nome="Ana Paula" foto="ana-paula.jpg" className="opening-photo third" priority /><span className="photo-note">Nossa família, nossa luz.</span></div>
      </div>
      <a href="#irmas" className="scroll-cue" aria-label="Rolar para Irmãs"><span>UM CARINHO A CADA PASSO</span><ArrowDown size={19} /></a>
    </section>
    <nav className="family-nav" aria-label="Grupos da família">{familia.map((grupo) => <a key={grupo.id} href={`#${grupo.id}`}>{grupo.nome}<span>{String(grupo.pessoas.length).padStart(2, "0")}</span></a>)}<span className="nav-note">21 pessoas. Uma só família.</span></nav>
    <div className="family-story"><span className="central-wire" aria-hidden="true" />{familia.map((grupo, groupIndex) => <section className="family-group" id={grupo.id} key={grupo.id} aria-labelledby={`titulo-${grupo.id}`}><div className="group-heading"><span className="group-number">{String(groupIndex + 1).padStart(2, "0")}</span><h2 id={`titulo-${grupo.id}`}>{grupo.nome}</h2><span className="heading-star" aria-hidden="true">✧</span></div>{grupo.pessoas.map((pessoa) => <FamilyPerson key={pessoa.foto} pessoa={pessoa} index={personIndex++} lit={lights.has(pessoa.foto)} />)}</section>)}</div>
    <section className="closing" data-ending="true" aria-labelledby="closing-title"><Garland ending /><div className="closing-heart" aria-hidden="true"><Heart size={32} strokeWidth={1} /></div><span className="year-label">TODAS AS NOSSAS LUZES, JUNTAS</span><h2 id="closing-title">Que neste Natal a gente{" "}<br />se valorize cada vez mais.</h2><p>Feliz Natal!</p><span className="signature">Com carinho, Dudu.</span><a href="#inicio" className="back-top">Voltar ao início <ArrowUp size={16} /></a></section>
    <footer className="page-footer"><span>FAMÍLIA ANDRADINHOS</span><Heart size={13} strokeWidth={1.5} /><span>NATAL 2026</span></footer>
    {ready && <div className="light-counter" role="status" aria-label={`${lights.size} de ${totalPessoas} luzes acesas`}><span className="counter-light" /><span>{String(lights.size).padStart(2, "0")} <span className="counter-divider">/ {totalPessoas}</span></span><span className="counter-label">luzes acesas</span></div>}
  </main>;
}
