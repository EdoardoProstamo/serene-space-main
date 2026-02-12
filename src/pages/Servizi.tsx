import Layout from "@/components/Layout";
import { SITE_CONFIG } from "@/config/site";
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

const Servizi = () => (
  <Layout>
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">I miei servizi</p>
          <h1 className="text-3xl md:text-5xl font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>
            Servizi di psicologia a Brescia
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            Ogni percorso è pensato per rispondere alle esigenze specifiche di ciascuna persona, in un ambiente accogliente e riservato.
          </p>
        </div>

        <div className="space-y-16">
          {SITE_CONFIG.services.map((service, i) => (
            <div
              key={service.id}
              className={`grid md:grid-cols-2 gap-10 md:gap-14 items-center ${i % 2 !== 0 ? "md:direction-rtl" : ""}`}
            >
              <div className={`rounded-2xl overflow-hidden ${i % 2 !== 0 ? "md:order-2" : ""}`}>
                <img
                  src={serviceImages[service.id]}
                  alt={service.title}
                  className="w-full h-72 md:h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div className={i % 2 !== 0 ? "md:order-1" : ""}>
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Servizi;
