import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/config/site";

const Footer = () => (
  <footer className="bg-secondary py-16 px-6">
    <div className="max-w-xl mx-auto bg-card rounded-2xl shadow-sm border border-border p-10 text-center">
      <h3 className="text-xl font-semibold text-foreground mb-6" style={{ fontFamily: "Georgia, serif" }}>
        {SITE_CONFIG.name}
      </h3>
      <div className="space-y-2 text-sm text-muted-foreground">
        <p>{SITE_CONFIG.address}</p>
        <p>
          Tel:{" "}
          <a href={`tel:${SITE_CONFIG.phone}`} className="text-foreground hover:underline">
            {SITE_CONFIG.phoneDisplay}
          </a>
        </p>
        <p>
          Email:{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-foreground hover:underline">
            {SITE_CONFIG.email}
          </a>
        </p>
        <p className="pt-2">P.IVA: {SITE_CONFIG.piva}</p>
      </div>
      <div className="flex justify-center gap-6 mt-6 text-sm">
        <Link to="/privacy" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
          Privacy Policy
        </Link>
        <Link to="/cookie" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
          Cookie Policy
        </Link>
      </div>
    </div>
  </footer>
);

export default Footer;
