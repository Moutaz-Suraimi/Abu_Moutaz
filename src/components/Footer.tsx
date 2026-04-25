import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_NUMBER } from "@/i18n/translations";
import { Phone } from "lucide-react";
import logo from "@/assets/logo.jpg";

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="border-t border-gold/10 py-10 mt-10">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-gold/40 bg-background flex items-center justify-center">
            <img
              src={logo}
              alt={t.hero.title}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-bold text-lg gold-text">{t.hero.title}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-3">{t.footer.tagline}</p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors mb-4"
          dir="ltr"
        >
          <Phone className="w-4 h-4" />
          +966 59 879 5336
        </a>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}{" "}
          <a
            href="https://wa.me/967780930635"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold-light transition-colors font-semibold"
          >
            SURAIMI
          </a>{" "}
          — {t.footer.rights}
        </p>
      </div>
    </footer>
  );
};
