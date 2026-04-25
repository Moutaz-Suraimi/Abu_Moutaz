import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/i18n/translations";

export const Hero = () => {
  const { lang, t } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const stats = [
    { num: "1000+", label: t.stats.clients },
    { num: "8+", label: t.stats.services },
    { num: "5+", label: t.stats.experience },
    { num: "24/7", label: t.stats.support },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 md:pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-radial-gold pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gold-light/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-gold">{t.hero.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-tight">
            <span className="gold-text">{t.hero.title}</span>
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-foreground/90">
            {t.hero.subtitle}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto px-2">
            {t.hero.tagline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              asChild
              size="lg"
              className="bg-gradient-gold text-background hover:opacity-90 font-bold text-base px-8 h-14 rounded-full shadow-gold group w-full sm:w-auto"
            >
              <a href="#request">
                {t.hero.cta}
                <Arrow className="w-5 h-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group bg-transparent border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] font-bold text-base px-8 h-14 rounded-full transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(37,211,102,0.6)] w-full sm:w-auto"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  lang === "ar"
                    ? `السلام عليكم، أرغب بالاستفسار عن خدمات منصة ${t.hero.title}.`
                    : `Hello, I'd like to inquire about ${t.hero.title} services.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.hero.ctaSecondary}
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-4 md:p-6 glow-on-hover"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-2xl md:text-4xl font-black gold-text mb-1">{s.num}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
