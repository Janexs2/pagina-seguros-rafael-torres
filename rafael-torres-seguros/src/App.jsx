import { useState, useEffect, useRef } from "react";
import {
  Shield, Star, ChevronDown, ChevronUp, Phone, MessageCircle,
  CheckCircle2, Award, Users, Clock, Car, Heart, Building2,
  Briefcase, ArrowRight, Menu, X, Lock, FileText, BadgeCheck
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5500000000000?text=Olá%2C%20gostaria%20de%20solicitar%20uma%20cotação%20personalizada";
const CORRETOR_NOME = "Rafael Torres";
const REGISTRO_SUSEP = "18.456.200";
const CIDADE = "São Paulo, SP";

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`
    }}>
      {children}
    </div>
  );
}

const products = [
  { icon: Car, title: "Seguro Auto", desc: "Proteção completa para seu veículo — colisão, furto, danos a terceiros e assistência 24h em todo o território nacional.", color: "#1a3a5c" },
  { icon: Heart, title: "Seguro de Vida", desc: "Garanta tranquilidade para sua família com coberturas flexíveis: morte, invalidez, doenças graves e diária hospitalar.", color: "#1a3a5c" },
  { icon: Building2, title: "Saúde Empresarial", desc: "Planos corporativos com ampla rede credenciada, gestão de sinistros dedicada e condições diferenciadas para sua empresa.", color: "#1a3a5c" },
  { icon: Briefcase, title: "Seguro Patrimonial", desc: "Residências, escritórios e estabelecimentos comerciais protegidos contra incêndio, roubo, alagamento e responsabilidade civil.", color: "#1a3a5c" },
];

const diferenciais = [
  { icon: BadgeCheck, title: "Consultoria Imparcial", desc: "Analiso as melhores opções do mercado sem vínculo exclusivo com uma única seguradora." },
  { icon: Clock, title: "Atendimento Ágil", desc: "Respostas em até 4 horas úteis. Cotações entregues com análise comparativa detalhada." },
  { icon: Users, title: "Acompanhamento Contínuo", desc: "Suporte antes, durante e após o sinistro — você nunca fica sozinho no momento mais crítico." },
  { icon: Award, title: "Experiência Comprovada", desc: "Mais de 12 anos atuando no mercado de seguros com histórico de clientes satisfeitos." },
];

const depoimentos = [
  { nome: "Mariana C.", cargo: "Diretora Financeira", texto: "O Rafael mapeou todas as nossas necessidades corporativas e entregou uma proposta que reduziu nossos custos em 18% sem abrir mão de cobertura.", stars: 5 },
  { nome: "Eduardo P.", cargo: "Empresário", texto: "Após um sinistro complicado, tive suporte total em cada etapa. A experiência fez toda a diferença — recomendo sem hesitar.", stars: 5 },
  { nome: "Camila R.", cargo: "Médica", texto: "Finalmente entendi meu seguro de vida. A consultoria foi clara, sem jargões, e o plano ficou exatamente adequado ao meu perfil.", stars: 5 },
];

const faqs = [
  { q: "Como funciona o processo de cotação?", a: "Após o contato inicial, coletamos informações sobre seu perfil e necessidades. Em até 24 horas úteis, apresentamos um comparativo com as melhores opções do mercado, com análise de custo-benefício." },
  { q: "Vocês trabalham com quais seguradoras?", a: "Atuamos como corretora independente, trabalhando com as principais seguradoras do Brasil. Isso garante imparcialidade na indicação da melhor solução para cada cliente." },
  { q: "O que acontece se eu precisar acionar o seguro?", a: "Prestamos suporte completo no processo de sinistro — desde o registro até o acompanhamento da indenização. Você não precisa lidar sozinho com a burocracia." },
  { q: "Posso contratar seguro para minha empresa?", a: "Sim. Temos soluções específicas para pessoas jurídicas: saúde empresarial, patrimonial, responsabilidade civil e seguros de vida em grupo." },
  { q: "Os dados fornecidos estão seguros?", a: "Todas as informações são tratadas com sigilo absoluto, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)." },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "1.25rem 0", background: "none", border: "none", cursor: "pointer",
        color: "#fff", fontSize: "1rem", fontWeight: 500, textAlign: "left", gap: "1rem"
      }}>
        <span>{q}</span>
        {open ? <ChevronUp size={18} style={{ flexShrink: 0, color: "#c9a84c" }} /> : <ChevronDown size={18} style={{ flexShrink: 0, color: "#c9a84c" }} />}
      </button>
      {open && (
        <p style={{ color: "rgba(255,255,255,0.72)", lineHeight: 1.75, paddingBottom: "1.25rem", margin: 0, fontSize: "0.95rem" }}>{a}</p>
      )}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: scrolled ? "rgba(10,24,48,0.97)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(201,168,76,0.18)" : "none",
    transition: "all 0.3s ease",
    padding: "0 2rem",
  };

  return (
    <div style={{ fontFamily: "'Crimson Pro', Georgia, 'Times New Roman', serif", background: "#0a1830", color: "#fff", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #0a1830; }
        .dm { font-family: 'DM Sans', system-ui, sans-serif; }
        .gold { color: #c9a84c; }
        .gold-border { border-color: #c9a84c; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: linear-gradient(135deg, #c9a84c 0%, #e8c96a 50%, #c9a84c 100%);
          color: #0a1830; padding: 0.9rem 2rem; border-radius: 4px;
          font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 0.95rem;
          border: none; cursor: pointer; text-decoration: none;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          letter-spacing: 0.01em;
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(201,168,76,0.35); }
        .btn-outline {
          display: inline-flex; align-items: center; gap: 0.5rem;
          background: transparent; color: #c9a84c;
          padding: 0.85rem 1.75rem; border-radius: 4px;
          font-family: 'DM Sans', sans-serif; font-weight: 400; font-size: 0.95rem;
          border: 1px solid rgba(201,168,76,0.55); cursor: pointer; text-decoration: none;
          transition: all 0.2s ease;
        }
        .btn-outline:hover { background: rgba(201,168,76,0.08); border-color: #c9a84c; }
        .card-product {
          background: rgba(255,255,255,0.035);
          border: 1px solid rgba(201,168,76,0.15);
          border-radius: 8px; padding: 2rem;
          transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
        }
        .card-product:hover { transform: translateY(-4px); border-color: rgba(201,168,76,0.4); background: rgba(255,255,255,0.06); }
        .section-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase;
          color: #c9a84c; margin-bottom: 0.75rem;
        }
        .divider-gold {
          width: 48px; height: 2px;
          background: linear-gradient(90deg, #c9a84c, rgba(201,168,76,0.2));
          margin: 1.25rem 0;
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a1830; }
        ::-webkit-scrollbar-thumb { background: rgba(201,168,76,0.3); border-radius: 3px; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .products-grid { grid-template-columns: 1fr !important; }
          .diff-grid { grid-template-columns: 1fr 1fr !important; }
          .depo-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={navStyle}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Shield size={22} style={{ color: "#c9a84c" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "1rem", letterSpacing: "0.02em" }}>
              Rafael Torres <span style={{ color: "#c9a84c", fontWeight: 300 }}>Seguros</span>
            </span>
          </div>
          <div className="dm" style={{ display: "flex", gap: "2rem", alignItems: "center", fontSize: "0.875rem" }}>
            {[["#produtos", "Produtos"], ["#diferenciais", "Diferenciais"], ["#depoimentos", "Depoimentos"], ["#faq", "FAQ"]].map(([href, label]) => (
              <a key={href} href={href} style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#c9a84c"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                className="nav-link desktop-only"
              >{label}</a>
            ))}
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "0.6rem 1.25rem", fontSize: "0.85rem" }}>
              <MessageCircle size={15} /> Solicitar Cotação
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 80 }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(26,58,92,0.6) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "15%", right: "8%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(26,58,92,0.4) 0%, transparent 70%)" }} />

        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "4rem 2rem", width: "100%", position: "relative", zIndex: 2 }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            <div>
              <p className="section-label">Corretor de Seguros — SUSEP {REGISTRO_SUSEP}</p>
              <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", lineHeight: 1.12, fontWeight: 300, marginBottom: "1.5rem", letterSpacing: "-0.01em" }}>
                Proteção que se encaixa na <em style={{ fontStyle: "italic", color: "#c9a84c" }}>sua</em> realidade.
              </h1>
              <div className="divider-gold" />
              <p className="dm" style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.72)", lineHeight: 1.8, marginBottom: "2.5rem", maxWidth: 460 }}>
                Consultoria personalizada em seguros para pessoas e empresas em {CIDADE}. Imparcialidade, transparência e suporte em cada etapa — do contrato ao sinistro.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MessageCircle size={17} /> Solicitar Cotação Personalizada
                </a>
                <a href="#produtos" className="btn-outline">
                  Ver Produtos <ArrowRight size={15} />
                </a>
              </div>
              <div className="dm stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginTop: "3rem" }}>
                {[["12+", "Anos de mercado"], ["500+", "Clientes ativos"], ["98%", "Satisfação"]].map(([val, label]) => (
                  <div key={label}>
                    <p style={{ fontSize: "1.8rem", fontWeight: 300, color: "#c9a84c", lineHeight: 1 }}>{val}</p>
                    <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)", marginTop: "0.3rem", letterSpacing: "0.05em" }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { icon: Shield, text: "Atuamos com as principais seguradoras do Brasil" },
                { icon: BadgeCheck, text: "Registro ativo SUSEP nº " + REGISTRO_SUSEP },
                { icon: Lock, text: "Seus dados tratados com sigilo e conformidade LGPD" },
                { icon: Phone, text: "Suporte dedicado antes, durante e após o sinistro" },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: "1rem",
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.12)",
                  borderRadius: 8, padding: "1.1rem 1.25rem",
                  animation: `fadeIn 0.5s ease ${0.2 + i * 0.1}s both`
                }}>
                  <Icon size={20} style={{ color: "#c9a84c", flexShrink: 0, marginTop: 2 }} />
                  <p className="dm" style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.8)", lineHeight: 1.55 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOR / CONTEXTO */}
      <section style={{ background: "rgba(201,168,76,0.05)", borderTop: "1px solid rgba(201,168,76,0.12)", borderBottom: "1px solid rgba(201,168,76,0.12)", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <p className="section-label" style={{ textAlign: "center" }}>O problema que ninguém fala</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 300, lineHeight: 1.25, marginBottom: "1.5rem" }}>
              Você tem seguro, mas sabe <em style={{ color: "#c9a84c", fontStyle: "italic" }}>o que está contratando</em>?
            </h2>
            <div className="divider-gold" style={{ margin: "1.25rem auto" }} />
            <p className="dm" style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.85 }}>
              Muitas pessoas só descobrem as lacunas da cobertura <strong style={{ color: "#fff", fontWeight: 500 }}>no momento do sinistro</strong>. Apólices com termos técnicos, coberturas insuficientes e seguradoras difíceis de acionar — esse cenário é mais comum do que parece.
              <br /><br />
              Meu trabalho começa antes da contratação: entender sua realidade, mapear riscos reais e encontrar a cobertura <em style={{ fontStyle: "italic" }}>adequada</em> ao seu perfil — sem excessos e sem lacunas.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRODUTOS */}
      <section id="produtos" style={{ padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Especialidades</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 300, marginBottom: "0.5rem" }}>
              Soluções para cada <em style={{ color: "#c9a84c", fontStyle: "italic" }}>necessidade</em>
            </h2>
            <div className="divider-gold" />
            <p className="dm" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.95rem", marginBottom: "3.5rem", maxWidth: 520 }}>
              Produtos estruturados para proteger o que você mais valoriza — com consultoria independente e condições negociadas.
            </p>
          </Reveal>
          <div className="products-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>
            {products.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="card-product">
                  <div style={{ width: 46, height: 46, borderRadius: 8, background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                    <Icon size={22} style={{ color: "#c9a84c" }} />
                  </div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 500, marginBottom: "0.6rem" }}>{title}</h3>
                  <p className="dm" style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.75 }}>{desc}</p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"
                    className="dm" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", marginTop: "1.25rem", color: "#c9a84c", fontSize: "0.85rem", textDecoration: "none", letterSpacing: "0.02em" }}>
                    Solicitar cotação <ArrowRight size={14} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section id="diferenciais" style={{ background: "rgba(26,58,92,0.2)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Por que trabalhar comigo</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 300, marginBottom: "0.5rem" }}>
              Diferenciais que fazem <em style={{ color: "#c9a84c", fontStyle: "italic" }}>a diferença</em>
            </h2>
            <div className="divider-gold" />
          </Reveal>
          <div className="diff-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem", marginTop: "3rem" }}>
            {diferenciais.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem" }}>
                    <Icon size={24} style={{ color: "#c9a84c" }} />
                  </div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 500, marginBottom: "0.6rem" }}>{title}</h3>
                  <p className="dm" style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75 }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="depoimentos" style={{ padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Prova social</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 300, marginBottom: "0.5rem" }}>
              O que dizem os <em style={{ color: "#c9a84c", fontStyle: "italic" }}>clientes</em>
            </h2>
            <div className="divider-gold" />
          </Reveal>
          <div className="depo-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginTop: "3rem" }}>
            {depoimentos.map(({ nome, cargo, texto, stars }, i) => (
              <Reveal key={nome} delay={i * 0.1}>
                <div style={{ background: "rgba(255,255,255,0.035)", border: "1px solid rgba(201,168,76,0.12)", borderRadius: 8, padding: "2rem" }}>
                  <div style={{ display: "flex", gap: "3px", marginBottom: "1.25rem" }}>
                    {Array(stars).fill(0).map((_, j) => <Star key={j} size={14} fill="#c9a84c" style={{ color: "#c9a84c" }} />)}
                  </div>
                  <p className="dm" style={{ fontSize: "0.92rem", color: "rgba(255,255,255,0.78)", lineHeight: 1.8, marginBottom: "1.5rem", fontStyle: "italic" }}>"{texto}"</p>
                  <div>
                    <p style={{ fontWeight: 500, fontSize: "0.95rem" }}>{nome}</p>
                    <p className="dm" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.45)", marginTop: "0.2rem" }}>{cargo}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA MEIO */}
      <section style={{ background: "linear-gradient(135deg, rgba(26,58,92,0.9) 0%, rgba(10,24,48,0.95) 100%)", borderTop: "1px solid rgba(201,168,76,0.15)", borderBottom: "1px solid rgba(201,168,76,0.15)", padding: "5rem 2rem", textAlign: "center" }}>
        <Reveal>
          <Shield size={40} style={{ color: "#c9a84c", margin: "0 auto 1.5rem" }} />
          <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 300, marginBottom: "1rem" }}>
            Pronto para uma cobertura <em style={{ color: "#c9a84c", fontStyle: "italic" }}>adequada ao seu perfil</em>?
          </h2>
          <p className="dm" style={{ fontSize: "1rem", color: "rgba(255,255,255,0.65)", maxWidth: 520, margin: "0 auto 2.5rem", lineHeight: 1.8 }}>
            Sem compromisso. Uma conversa inicial já é suficiente para entender suas necessidades e apresentar as melhores opções disponíveis.
          </p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "1rem", padding: "1rem 2.5rem" }}>
            <MessageCircle size={18} /> Solicitar Cotação Personalizada
          </a>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ padding: "6rem 2rem" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <Reveal>
            <p className="section-label">Perguntas frequentes</p>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.4rem)", fontWeight: 300, marginBottom: "0.5rem" }}>
              Dúvidas <em style={{ color: "#c9a84c", fontStyle: "italic" }}>comuns</em>
            </h2>
            <div className="divider-gold" style={{ marginBottom: "2.5rem" }} />
          </Reveal>
          {faqs.map(({ q, a }) => <FAQItem key={q} q={q} a={a} />)}
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{ padding: "6rem 2rem", background: "rgba(201,168,76,0.04)", borderTop: "1px solid rgba(201,168,76,0.1)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <p className="section-label">Próximo passo</p>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, lineHeight: 1.2, marginBottom: "1.5rem" }}>
              Proteção começa com uma <em style={{ color: "#c9a84c", fontStyle: "italic" }}>conversa</em>
            </h2>
            <p className="dm" style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.85, marginBottom: "2.5rem", fontSize: "1rem" }}>
              Entre em contato para uma análise sem custo. Apresento as melhores alternativas do mercado, com clareza e sem compromisso de contratação.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "1rem 2.5rem", fontSize: "1rem" }}>
                <MessageCircle size={18} /> WhatsApp — Resposta Rápida
              </a>
              <a href={`tel:+5500000000000`} className="btn-outline">
                <Phone size={16} /> Ligar Agora
              </a>
            </div>
            <div className="dm" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", marginTop: "2rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>
              <CheckCircle2 size={13} /> Sem compromisso &nbsp;·&nbsp; <CheckCircle2 size={13} /> Análise gratuita &nbsp;·&nbsp; <CheckCircle2 size={13} /> Resposta em até 4h úteis
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#060e1c", borderTop: "1px solid rgba(201,168,76,0.12)", padding: "3rem 2rem" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "2rem", marginBottom: "2rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.75rem" }}>
                <Shield size={18} style={{ color: "#c9a84c" }} />
                <span className="dm" style={{ fontWeight: 500, fontSize: "0.95rem" }}>Rafael Torres Seguros</span>
              </div>
              <p className="dm" style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>
                Corretor de Seguros habilitado — SUSEP nº {REGISTRO_SUSEP}<br />
                {CIDADE}
              </p>
            </div>
            <div>
              <p className="dm" style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", maxWidth: 420, lineHeight: 1.75 }}>
                <Lock size={11} style={{ verticalAlign: "middle", marginRight: 4, color: "#c9a84c" }} />
                <strong style={{ color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>Privacidade & LGPD:</strong> Seus dados pessoais são coletados exclusivamente para fins de consultoria e cotação, tratados com base legal no art. 7º da Lei nº 13.709/2018 (LGPD), e nunca compartilhados com terceiros sem autorização. Você pode solicitar a exclusão de seus dados a qualquer momento.
              </p>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.5rem" }}>
            <p className="dm" style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.25)", lineHeight: 1.75, maxWidth: 860 }}>
              <FileText size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />
              <strong style={{ fontWeight: 500 }}>Isenção de responsabilidade:</strong> As informações apresentadas nesta página têm caráter meramente informativo e não constituem oferta vinculante ou proposta contratual. Coberturas, prêmios e condições estão sujeitos à análise de risco pelas seguradoras e à emissão de apólice. Seguros são produtos regulados pela SUSEP — Superintendência de Seguros Privados.
            </p>
          </div>
          <p className="dm" style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.2)", marginTop: "1rem", textAlign: "center" }}>
            © {new Date().getFullYear()} Rafael Torres Corretor de Seguros. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* STICKY CTA MOBILE */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200, background: "rgba(6,14,28,0.96)", borderTop: "1px solid rgba(201,168,76,0.2)", padding: "0.9rem 1.5rem", display: "flex", gap: "0.75rem" }}>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: "0.9rem", padding: "0.8rem" }}>
          <MessageCircle size={16} /> Solicitar Cotação
        </a>
        <a href={`tel:+5500000000000`} className="btn-outline" style={{ padding: "0.8rem 1rem" }}>
          <Phone size={16} />
        </a>
      </div>
    </div>
  );
}
