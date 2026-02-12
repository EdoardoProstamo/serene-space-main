import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/config/site";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero.jpg";
import chiSonoImg from "@/assets/chi-sono.jpg";
import ctaImg from "@/assets/cta-finale.jpg";
import informativaImg from "@/assets/informativa.jpg";
import supportoImg from "@/assets/servizio-supporto.jpg";
import psicoterapiaImg from "@/assets/servizio-psicoterapia.jpg";
import ansiaImg from "@/assets/servizio-ansia.jpg";
import crescitaImg from "@/assets/servizio-crescita.jpg";
import consulenzaImg from "@/assets/servizio-consulenza.jpg";

const serviceImages: Record<string, string> = {
  "supporto-psicologico": supportoImg,
  "psicoterapia-individuale": psicoterapiaImg,
  "gestione-ansia-stress": ansiaImg,
  "crescita-personale": crescitaImg,
  "consulenza-psicologica": consulenzaImg,
};

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill={filled ? "hsl(45, 93%, 58%)" : "none"} stroke="hsl(45, 93%, 58%)" strokeWidth="1.5">
    <path d="M10 1l2.39 4.84L17.5 6.7l-3.75 3.66.89 5.14L10 13.18l-4.64 2.44.89-5.18L2.5 6.78l5.11-.74L10 1z" />
  </svg>
);

const FaqItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-center justify-between"
      >
        <span className="text-foreground font-medium pr-4">{question}</span>
        <span className="text-muted-foreground text-xl shrink-0">{open ? "−" : "+"}</span>
      </button>
      {open && (
        <div className="px-6 pb-5 animate-fade-in">
          <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

const Index = () => {
  return (
    <Layout>
      <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Studio di psicologia accogliente a Brescia" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, hsla(30,15%,15%,0.45), hsla(30,15%,15%,0.65))" }} />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl animate-fade-in">
          <p className="text-primary-foreground/80 text-sm tracking-widest uppercase mb-4">Psicologa Brescia</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-primary-foreground leading-tight mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Camilla Crotti
          </h1>
          <p className="text-primary-foreground/90 text-lg md:text-xl leading-relaxed mb-8">
            Uno spazio sicuro per ritrovare equilibrio, consapevolezza e benessere psicologico.
          </p>
          <Link
            to="/contatti"
            className="inline-block bg-primary-foreground text-foreground px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-primary-foreground/90 transition-colors duration-200"
          >
            Prenota un colloquio
          </Link>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="rounded-2xl overflow-hidden">
            <img src={chiSonoImg} alt="Studio professionale della psicologa" className="w-full h-80 md:h-96 object-cover" loading="lazy" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Chi sono</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
              Un percorso verso il benessere
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sono Camilla Crotti, psicologa iscritta all'Albo degli Psicologi della Lombardia. Ricevo nel mio studio a Brescia, in Via degli Stampatori 61, dove offro percorsi di supporto psicologico e psicoterapia individuale.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Il mio approccio si basa sull'ascolto attivo e sulla costruzione di una relazione terapeutica autentica, in un ambiente accogliente e riservato dove ogni persona possa sentirsi libera di esprimersi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Servizi</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>
              Come posso aiutarti
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.services.slice(0, 3).map((service) => (
              <Link
                key={service.id}
                to="/servizi"
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-md transition-shadow duration-200"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={serviceImages[service.id]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/servizi"
              className="inline-block border border-foreground text-foreground px-8 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-foreground hover:text-background transition-colors duration-200"
            >
              Tutti i servizi
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Perché scegliermi</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>
              Il mio approccio
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SITE_CONFIG.strengths.map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mx-auto mb-5">
                  <span className="text-accent-foreground text-lg font-semibold" style={{ fontFamily: "Georgia, serif" }}>
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-secondary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
              Un luogo di ascolto e crescita
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Il percorso psicologico è un'opportunità per conoscersi meglio, comprendere le proprie emozioni e sviluppare strategie efficaci per affrontare le sfide della vita quotidiana.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Ogni persona porta con sé una storia unica: il mio compito è accompagnarti con rispetto e competenza verso il cambiamento che desideri.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img src={informativaImg} alt="Libri di psicologia nello studio" className="w-full h-72 object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Feedback</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>
            Valutazioni dei pazienti
          </h2>
          <p className="text-muted-foreground mb-6">
            La fiducia dei pazienti è il riconoscimento più importante del mio lavoro.
          </p>
          <div className="flex justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon key={star} filled={star <= Math.round(SITE_CONFIG.reviewRating)} />
            ))}
          </div>
          <p className="text-foreground font-medium text-lg mb-6">
            Valutazione media: {SITE_CONFIG.reviewRating} su 5
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            Basata sulle recensioni verificate dei pazienti.
          </p>
          <a
            href={SITE_CONFIG.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-foreground text-foreground px-8 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-foreground hover:text-background transition-colors duration-200"
          >
            Consulta le recensioni su Google
          </a>
        </div>
      </section>

      <section className="py-20 md:py-28 px-6 bg-secondary">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Domande frequenti</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>
              Informazioni utili
            </h2>
          </div>
          <div className="space-y-4">
            {SITE_CONFIG.faq.map((item, i) => (
              <FaqItem key={i} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img src={ctaImg} alt="Studio accogliente di psicologia a Brescia" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, hsla(30,15%,15%,0.55), hsla(30,15%,15%,0.7))" }} />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-primary-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
            Inizia il tuo percorso
          </h2>
          <p className="text-primary-foreground/85 text-lg leading-relaxed mb-8">
            Il primo passo è spesso il più importante. Contattami per un colloquio conoscitivo senza impegno.
          </p>
          <Link
            to="/contatti"
            className="inline-block bg-primary-foreground text-foreground px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-primary-foreground/90 transition-colors duration-200"
          >
            Contattami
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
