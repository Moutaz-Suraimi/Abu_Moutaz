import {
  FileText,
  Car,
  Stethoscope,
  IdCard,
  Plane,
  HeartPulse,
  UserCheck,
  Briefcase,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

const icons = [FileText, Car, Stethoscope, IdCard, Plane, HeartPulse, UserCheck, Briefcase];

export const Services = () => {
  const { lang, t } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const handleSelect = (serviceName: string) => {
    sessionStorage.setItem("selectedService", serviceName);
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            <span className="gold-text">{t.services.title}</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.list.map((s, i) => {
            const Icon = icons[i] || FileText;
            return (
              <div
                key={i}
                className="glass-card rounded-2xl p-6 glow-on-hover group cursor-pointer flex flex-col"
                onClick={() => handleSelect(s.name)}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-gold">
                  <Icon className="w-7 h-7 text-background" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">{s.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{s.desc}</p>
                <div className="flex items-center gap-2 text-gold text-sm font-semibold pt-2 border-t border-gold/10">
                  {t.services.request}
                  <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
