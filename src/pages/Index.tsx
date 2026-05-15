import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/icon";

const IMG_HERO = "https://cdn.ezst.app/projects/de31f8e7-e9ab-4edd-84e1-10843322dd2d/files/a4c5ed8d-e969-4f92-b6ea-27d7b45605b1.jpg";
const IMG_PRODUCT1 = "https://cdn.ezst.app/projects/de31f8e7-e9ab-4edd-84e1-10843322dd2d/files/a3b2f2dd-bdfd-462d-ad6e-0f79ca794ab5.jpg";
const IMG_PRODUCT2 = "https://cdn.ezst.app/projects/de31f8e7-e9ab-4edd-84e1-10843322dd2d/files/66fab5ca-0741-4d04-9a8c-a9e992575876.jpg";
const IMG_PRODUCT3 = "https://cdn.ezst.app/projects/de31f8e7-e9ab-4edd-84e1-10843322dd2d/files/a4c5ed8d-e969-4f92-b6ea-27d7b45605b1.jpg";

const products = [
  { id: 1, name: "Robe Onyx", category: "Prêt-à-Porter", price: "2 850 €", img: IMG_PRODUCT1, tag: "Exclusif" },
  { id: 2, name: "Collection Cuir", category: "Accessoires", price: "1 490 €", img: IMG_PRODUCT2, tag: "Nouveau" },
  { id: 3, name: "Ensemble Soirée", category: "Haute Couture", price: "4 200 €", img: IMG_PRODUCT3, tag: "" },
  { id: 4, name: "Veste Signature", category: "Prêt-à-Porter", price: "1 980 €", img: IMG_PRODUCT1, tag: "Best-seller" },
];

const collections = [
  { name: "Automne / Hiver", subtitle: "Collection 2025", desc: "Des silhouettes sculpturales aux textures profondes" },
  { name: "Capsule Nuit", subtitle: "Édition Limitée", desc: "Pour les moments d'exception qui méritent l'inoubliable" },
  { name: "Atelier Paris", subtitle: "Sur Mesure", desc: "Chaque pièce créée uniquement pour vous" },
];

const testimonials = [
  { quote: "Une expérience d'achat incomparable. La qualité est à la hauteur de l'excellence parisienne.", author: "Isabelle M.", city: "Paris" },
  { quote: "MAISON NOIR redéfinit le luxe contemporain. Des pièces intemporelles d'une beauté absolue.", author: "Alexandre D.", city: "Monaco" },
  { quote: "Du premier contact au dernier emballage, tout respire le raffinement.", author: "Sofia R.", city: "Milan" },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, inView };
}

function AnimSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} className={`${className} transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
      {children}
    </div>
  );
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("Tous");
  const [cartCount, setCartCount] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const categories = ["Tous", "Prêt-à-Porter", "Haute Couture", "Accessoires"];
  const filtered = activeTab === "Tous" ? products : products.filter(p => p.category === activeTab);

  return (
    <div className="grain-overlay min-h-screen bg-background text-foreground">
      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "glass border-b border-white/5" : ""}`}>
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <button className="font-display text-xl font-light tracking-widest-3 text-creme" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            MAISON<span className="text-gold ml-2">NOIR</span>
          </button>

          <div className="hidden md:flex items-center gap-10">
            {["Collections", "Boutique", "Atelier", "À Propos", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "-").replace("à", "a")}`} className="nav-link">{item}</a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <button className="nav-link relative">
              <Icon name="ShoppingBag" size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold text-noir text-[9px] flex items-center justify-center font-bold">{cartCount}</span>
              )}
            </button>
            <button className="md:hidden nav-link" onClick={() => setMenuOpen(!menuOpen)}>
              <Icon name={menuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden glass border-t border-white/5 px-8 py-8 flex flex-col gap-6">
            {["Collections", "Boutique", "Atelier", "À Propos", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link text-base" onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMG_HERO} alt="Maison Noir" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-8 pb-24 w-full">
          <div className="max-w-2xl">
            <p className="animate-fade-up delay-100 font-body text-[10px] tracking-widest-3 text-gold uppercase mb-6">
              Haute Couture · Paris
            </p>
            <h1 className="animate-fade-up delay-200 font-display text-7xl md:text-9xl font-light leading-none text-creme mb-4">
              L'Art du<br /><em className="text-shimmer">Luxe</em>
            </h1>
            <p className="animate-fade-up delay-300 font-body text-sm font-light text-muted-foreground tracking-wide leading-relaxed mb-10 max-w-md">
              Des créations d'exception pour femmes et hommes qui vivent au-delà du commun. Chaque pièce raconte une histoire.
            </p>
            <div className="animate-fade-up delay-400 flex flex-col sm:flex-row gap-4">
              <button className="btn-luxury-filled" onClick={() => document.getElementById("boutique")?.scrollIntoView({ behavior: "smooth" })}>
                Découvrir la Collection
              </button>
              <button className="btn-luxury" onClick={() => document.getElementById("atelier")?.scrollIntoView({ behavior: "smooth" })}>
                Sur Mesure
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2">
          <span className="font-body text-[9px] tracking-widest-2 text-muted-foreground uppercase">Défiler</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-white/5 py-4 overflow-hidden bg-card">
        <div className="marquee-track">
          {[...Array(3)].map((_, i) =>
            ["Haute Couture", "·", "Prêt-à-Porter", "·", "Éditions Limitées", "·", "Sur Mesure", "·", "Livraison Mondiale", "·", "Savoir-Faire Français", "·"].map((text, j) => (
              <span key={`${i}-${j}`} className={`font-body text-[10px] tracking-widest-2 uppercase px-8 ${text === "·" ? "text-gold" : "text-muted-foreground"}`}>
                {text}
              </span>
            ))
          )}
        </div>
      </div>

      {/* COLLECTIONS */}
      <section id="collections" className="py-32 max-w-7xl mx-auto px-8">
        <AnimSection>
          <div className="text-center mb-20">
            <p className="font-body text-[10px] tracking-widest-3 text-gold uppercase mb-4">Nos Univers</p>
            <h2 className="font-display text-5xl md:text-7xl font-light text-creme mb-6">Collections</h2>
            <div className="divider-gold" />
          </div>
        </AnimSection>

        <div className="grid md:grid-cols-3 gap-px bg-border">
          {collections.map((col, i) => (
            <AnimSection key={i}>
              <div className="bg-card p-12 group cursor-pointer hover:bg-secondary transition-colors duration-500 h-full">
                <div className="mb-8">
                  <div className="w-8 h-px bg-gold mb-8 group-hover:w-16 transition-all duration-500" />
                  <p className="font-body text-[9px] tracking-widest-3 text-gold uppercase mb-3">{col.subtitle}</p>
                  <h3 className="font-display text-3xl font-light text-creme mb-4">{col.name}</h3>
                  <p className="font-body text-xs font-light text-muted-foreground leading-relaxed">{col.desc}</p>
                </div>
                <button className="font-body text-[9px] tracking-widest-2 uppercase text-gold flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                  Explorer <Icon name="ArrowRight" size={12} />
                </button>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* BOUTIQUE */}
      <section id="boutique" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-8">
          <AnimSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <p className="font-body text-[10px] tracking-widest-3 text-gold uppercase mb-4">Boutique</p>
                <h2 className="font-display text-5xl md:text-6xl font-light text-creme">Nos Pièces</h2>
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`font-body text-[9px] tracking-widest-2 uppercase px-5 py-2 border transition-all duration-300 ${
                      activeTab === cat
                        ? "bg-gold text-noir border-gold"
                        : "border-white/15 text-muted-foreground hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </AnimSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <AnimSection key={product.id}>
                <div className="product-card group cursor-pointer">
                  <div className="relative overflow-hidden bg-secondary aspect-[3/4] mb-5">
                    <img src={product.img} alt={product.name} className="product-img w-full h-full object-cover" />
                    <div className="img-overlay absolute inset-0 bg-background/40 flex items-center justify-center">
                      <button
                        className="btn-luxury-filled text-[9px]"
                        onClick={() => setCartCount(c => c + 1)}
                      >
                        Ajouter au Panier
                      </button>
                    </div>
                    {product.tag && (
                      <div className="absolute top-4 left-4 bg-gold px-3 py-1">
                        <span className="font-body text-[8px] font-semibold tracking-widest-2 uppercase text-noir">{product.tag}</span>
                      </div>
                    )}
                    <button className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-background/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold/20">
                      <Icon name="Heart" size={14} />
                    </button>
                  </div>
                  <div>
                    <p className="font-body text-[9px] tracking-widest-2 text-muted-foreground uppercase mb-1">{product.category}</p>
                    <h3 className="font-display text-xl font-light text-creme mb-2">{product.name}</h3>
                    <p className="font-body text-sm font-light text-gold">{product.price}</p>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>

          <AnimSection>
            <div className="text-center mt-16">
              <button className="btn-luxury">Voir Toute la Collection</button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ATELIER / ABOUT */}
      <section id="atelier" className="py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <AnimSection>
              <div className="relative">
                <img src={IMG_PRODUCT2} alt="Atelier" className="w-full aspect-square object-cover" />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/30 hidden md:block" />
                <div className="absolute -top-6 -left-6 w-24 h-24 border border-gold/20 hidden md:block" />
              </div>
            </AnimSection>
            <AnimSection>
              <div>
                <p className="font-body text-[10px] tracking-widest-3 text-gold uppercase mb-6">Notre Histoire</p>
                <h2 className="font-display text-5xl font-light text-creme mb-8 leading-tight">
                  L'Excellence<br /><em>Comme Philosophie</em>
                </h2>
                <div className="w-12 h-px bg-gold mb-8" />
                <p className="font-body text-xs font-light text-muted-foreground leading-relaxed mb-6">
                  Depuis notre fondation à Paris, MAISON NOIR incarne l'art de vivre à la française. Chaque création est le fruit d'un savoir-faire ancestral et d'une vision contemporaine.
                </p>
                <p className="font-body text-xs font-light text-muted-foreground leading-relaxed mb-10">
                  Nos ateliers réunissent les meilleurs artisans, dédiés à l'excellence de chaque couture, chaque finition, chaque détail invisible mais essentiel.
                </p>
                <div className="grid grid-cols-3 gap-8 mb-10">
                  {[["1987", "Fondation"], ["47", "Artisans"], ["12", "Pays"]].map(([num, label]) => (
                    <div key={label}>
                      <p className="font-display text-3xl font-light text-shimmer mb-1">{num}</p>
                      <p className="font-body text-[9px] tracking-widest-2 text-muted-foreground uppercase">{label}</p>
                    </div>
                  ))}
                </div>
                <button className="btn-luxury">Notre Savoir-Faire</button>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="a-propos" className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-8">
          <AnimSection>
            <div className="text-center mb-16">
              <p className="font-body text-[10px] tracking-widest-3 text-gold uppercase mb-4">Témoignages</p>
              <h2 className="font-display text-5xl font-light text-creme">Ce Qu'ils Disent</h2>
            </div>
          </AnimSection>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {testimonials.map((t, i) => (
              <AnimSection key={i}>
                <div className="bg-card p-10 h-full">
                  <div className="text-gold text-3xl font-display mb-6">"</div>
                  <p className="font-body text-xs font-light text-muted-foreground leading-relaxed mb-8 italic">{t.quote}</p>
                  <div className="w-8 h-px bg-gold/40 mb-4" />
                  <p className="font-display text-lg text-creme">{t.author}</p>
                  <p className="font-body text-[9px] tracking-widest-2 text-gold uppercase mt-1">{t.city}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src={IMG_HERO} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background to-background/60" />
        <div className="relative z-10 max-w-3xl mx-auto px-8 text-center">
          <AnimSection>
            <p className="font-body text-[10px] tracking-widest-3 text-gold uppercase mb-6">Newsletter Exclusive</p>
            <h2 className="font-display text-5xl md:text-7xl font-light text-creme mb-6">
              Restez<br /><em>Inspiré</em>
            </h2>
            <p className="font-body text-xs text-muted-foreground font-light mb-12 leading-relaxed">
              Accédez en avant-première aux nouvelles collections, événements privés et offres réservées à nos clients privilégiés.
            </p>
            {subscribed ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border border-gold flex items-center justify-center">
                  <Icon name="Check" size={20} className="text-gold" />
                </div>
                <p className="font-body text-sm text-gold tracking-wide">Bienvenue dans l'exclusivité.</p>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 bg-card border border-white/10 sm:border-r-0 px-6 py-4 text-creme font-body text-xs font-light placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold/50 transition-colors"
                />
                <button
                  className="btn-luxury-filled whitespace-nowrap"
                  onClick={() => { if (email) setSubscribed(true); }}
                >
                  S'Abonner
                </button>
              </div>
            )}
          </AnimSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-card">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="font-display text-2xl font-light tracking-widest-3 text-creme mb-4">
                MAISON<br /><span className="text-gold">NOIR</span>
              </div>
              <p className="font-body text-[10px] font-light text-muted-foreground leading-relaxed">
                L'excellence parisienne depuis 1987. Haute couture et prêt-à-porter d'exception.
              </p>
              <div className="flex gap-4 mt-6">
                {(["Instagram", "Facebook", "Twitter"] as const).map(s => (
                  <button key={s} className="w-8 h-8 border border-white/10 flex items-center justify-center text-muted-foreground hover:border-gold hover:text-gold transition-colors duration-300">
                    <Icon name={s} size={12} />
                  </button>
                ))}
              </div>
            </div>

            {[
              { title: "Boutique", links: ["Nouvelles Arrivées", "Prêt-à-Porter", "Haute Couture", "Accessoires", "Soldes"] },
              { title: "Maison Noir", links: ["Notre Histoire", "L'Atelier", "Artisans", "Presse", "Carrières"] },
              { title: "Service", links: ["Livraison", "Retours", "Guide des Tailles", "Entretien", "Contact"] },
            ].map(col => (
              <div key={col.title}>
                <p className="font-body text-[9px] tracking-widest-2 text-gold uppercase mb-6">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="font-body text-[10px] font-light text-muted-foreground hover:text-gold transition-colors duration-300">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-[9px] text-muted-foreground/50 tracking-wide">
              © 2025 Maison Noir. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              {["Mentions Légales", "Confidentialité", "CGV"].map(link => (
                <a key={link} href="#" className="font-body text-[9px] text-muted-foreground/50 hover:text-gold transition-colors tracking-wide">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
