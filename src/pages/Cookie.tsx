import Layout from "@/components/Layout";
import { SITE_CONFIG } from "@/config/site";

const Cookie = () => (
  <Layout>
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>
          Cookie Policy
        </h1>
        <div className="prose prose-neutral max-w-none text-muted-foreground leading-relaxed space-y-6 text-sm">
          <p>
            <strong className="text-foreground">Titolare del trattamento:</strong><br />
            {SITE_CONFIG.name} – {SITE_CONFIG.address}<br />
            Email: {SITE_CONFIG.email} – Tel: {SITE_CONFIG.phoneDisplay}<br />
            P.IVA: {SITE_CONFIG.piva}
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>1. Cosa sono i cookie</h2>
          <p>
            I cookie sono piccoli file di testo che vengono memorizzati sul dispositivo dell'utente durante la navigazione su un sito web. Servono a migliorare l'esperienza di navigazione e a raccogliere informazioni sull'utilizzo del sito.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>2. Tipologie di cookie utilizzati</h2>
          <p>
            Questo sito utilizza esclusivamente cookie tecnici necessari al corretto funzionamento del sito. Non vengono utilizzati cookie di profilazione né cookie di terze parti a scopo pubblicitario.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>3. Cookie tecnici</h2>
          <p>
            I cookie tecnici sono essenziali per il funzionamento del sito e non richiedono il consenso dell'utente. Permettono la navigazione e l'utilizzo delle funzionalità principali del sito.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>4. Gestione dei cookie</h2>
          <p>
            L'utente può gestire le preferenze relative ai cookie direttamente dalle impostazioni del proprio browser. La disabilitazione dei cookie tecnici potrebbe compromettere il corretto funzionamento del sito.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>5. Maggiori informazioni</h2>
          <p>
            Per ulteriori informazioni sul trattamento dei dati personali, si prega di consultare la <a href="/privacy" className="text-foreground underline">Privacy Policy</a> di questo sito.
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Cookie;
