import Layout from "@/components/Layout";
import { SITE_CONFIG } from "@/config/site";

const Contatti = () => (
  <Layout>
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground tracking-widest uppercase mb-3">Contatti</p>
          <h1 className="text-3xl md:text-5xl font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>
            Contattami
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto leading-relaxed">
            Per informazioni o per prenotare un primo colloquio conoscitivo, puoi contattarmi attraverso i seguenti recapiti.
          </p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 md:p-12 space-y-8">
          <div>
            <h2 className="text-sm text-muted-foreground tracking-widest uppercase mb-2">Indirizzo</h2>
            <p className="text-foreground">{SITE_CONFIG.address}</p>
          </div>
          <div>
            <h2 className="text-sm text-muted-foreground tracking-widest uppercase mb-2">Telefono</h2>
            <a href={`tel:${SITE_CONFIG.phone}`} className="text-foreground hover:underline">
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
          <div>
            <h2 className="text-sm text-muted-foreground tracking-widest uppercase mb-2">Email</h2>
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-foreground hover:underline">
              {SITE_CONFIG.email}
            </a>
          </div>
          <div>
            <h2 className="text-sm text-muted-foreground tracking-widest uppercase mb-2">Orari</h2>
            <p className="text-foreground">{SITE_CONFIG.orari}</p>
          </div>
          <div className="pt-4">
            <a
              href={SITE_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-foreground text-background px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:opacity-90 transition-opacity duration-200"
            >
              Apri su Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contatti;
