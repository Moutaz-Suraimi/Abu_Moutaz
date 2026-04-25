import { Zap, ShieldCheck, BadgePercent, Headphones } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const icons = [Zap, ShieldCheck, BadgePercent, Headphones];

export const Features = () => {
  const { t } = useLang();
  return (
    <section id="features" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            <span className="gold-text">{t.features.title}</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.features.items.map((f, i) => {
            const Icon = icons[i];
            return (
              <div key={i} className="text-center glass-card rounded-2xl p-8 glow-on-hover">
                <div className="w-16 h-16 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-5 border border-gold/30">
                  <Icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
