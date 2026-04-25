import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.jpg";

export const Navbar = () => {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#services", label: t.nav.services },
    { href: "#features", label: t.nav.about },
    { href: "#request", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "glass-card shadow-elegant" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="#home" className="flex items-center gap-3">
          <img
            src={logo}
            alt={t.hero.title}
            className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-2 ring-gold/40 shadow-gold"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-bold text-base md:text-lg gold-text">
              {t.hero.title}
            </span>
            <span className="text-[10px] md:text-xs font-medium" style={{ color: "#C2BEB5" }}>
              {t.hero.subtitle}
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="flex items-center gap-1.5 text-sm font-semibold text-gold hover:text-gold-light transition-colors px-3 py-1.5 rounded-full gold-border"
            aria-label="Switch language"
          >
            <Globe className="w-4 h-4" />
            {lang === "ar" ? "EN" : "AR"}
          </button>

          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex bg-gradient-gold text-background hover:opacity-90 font-bold"
          >
            <a href="#request">{t.hero.cta}</a>
          </Button>

          <button
            className="md:hidden text-gold"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden glass-card border-t border-gold/10 animate-fade-in">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-foreground/80 hover:text-gold transition-colors py-2"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
