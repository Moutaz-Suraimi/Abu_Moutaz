import { Star } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

export const Testimonials = () => {
  const { t } = useLang();

  // Avatar placeholder generator
  const getAvatar = (name: string) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=150`;

  return (
    <section id="testimonials" className="py-16 md:py-24 relative bg-background/50">
      <div className="absolute inset-0 bg-radial-gold opacity-30 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
            <Star className="w-4 h-4 text-gold fill-current" />
            <span className="text-sm font-medium text-gold">{t.testimonials.title}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 gold-text">{t.testimonials.title}</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto px-2">{t.testimonials.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.testimonials.list.map((testimonial, idx) => (
            <div 
              key={idx} 
              className="glass-card p-6 lg:p-8 rounded-2xl glow-on-hover relative animate-fade-in group transition-transform hover:-translate-y-2" 
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <div className="flex gap-1 mb-6 text-[#FFD700]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-foreground/90 text-lg leading-relaxed mb-8 italic group-hover:text-foreground transition-colors">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={getAvatar(testimonial.name)} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-gold/30 shadow-gold group-hover:ring-gold transition-all"
                />
                <div>
                  <h4 className="font-bold text-foreground text-lg">{testimonial.name}</h4>
                  <span className="text-sm text-gold-light">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
