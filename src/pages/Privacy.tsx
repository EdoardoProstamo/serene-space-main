import Layout from "@/components/Layout";
import { SITE_CONFIG } from "@/config/site";

const Privacy = () => (
  <Layout>
    <section className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-8" style={{ fontFamily: "Georgia, serif" }}>
          Privacy Policy
        </h1>
        <div className="prose prose-neutral max-w-none text-muted-foreground leading-relaxed space-y-6 text-sm">
          <p>
            <strong className="text-foreground">Titolare del trattamento:</strong><br />
            {SITE_CONFIG.name} – {SITE_CONFIG.address}<br />
            Email: {SITE_CONFIG.email} – Tel: {SITE_CONFIG.phoneDisplay}<br />
            P.IVA: {SITE_CONFIG.piva}
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>1. Finalità del trattamento</h2>
          <p>
            I dati personali raccolti attraverso questo sito web vengono trattati per le seguenti finalità: rispondere alle richieste di contatto, gestire gli appuntamenti e adempiere agli obblighi di legge. Il trattamento è effettuato nel rispetto del Regolamento UE 2016/679 (GDPR) e del D.Lgs. 196/2003 e successive modifiche.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>2. Base giuridica</h2>
          <p>
            Il trattamento dei dati si basa sul consenso dell'interessato, sull'esecuzione di un contratto o di misure precontrattuali, e sull'adempimento di obblighi legali.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>3. Tipologia di dati raccolti</h2>
          <p>
            I dati raccolti possono includere: nome, cognome, indirizzo email, numero di telefono e qualsiasi altra informazione fornita volontariamente dall'utente attraverso i canali di contatto indicati nel sito.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>4. Conservazione dei dati</h2>
          <p>
            I dati personali saranno conservati per il tempo necessario al raggiungimento delle finalità per cui sono stati raccolti e comunque non oltre i termini previsti dalla normativa vigente.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>5. Diritti dell'interessato</h2>
          <p>
            L'interessato ha il diritto di accedere ai propri dati personali, di chiederne la rettifica, la cancellazione, la limitazione del trattamento, nonché di opporsi al trattamento e di esercitare il diritto alla portabilità dei dati. Per esercitare tali diritti è possibile contattare il titolare del trattamento all'indirizzo email indicato.
          </p>

          <h2 className="text-lg font-semibold text-foreground" style={{ fontFamily: "Georgia, serif" }}>6. Modifiche alla presente informativa</h2>
          <p>
            Il titolare si riserva il diritto di apportare modifiche alla presente informativa. Si consiglia di consultare periodicamente questa pagina per essere aggiornati su eventuali variazioni.
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Privacy;
