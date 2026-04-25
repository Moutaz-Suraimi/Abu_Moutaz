import { useEffect, useState } from "react";
import { z } from "zod";
import { Send } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { WHATSAPP_NUMBER } from "@/i18n/translations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[0-9+\-\s()]{8,20}$/),
  service: z.string().min(1),
  notes: z.string().max(500).optional(),
});

export const RequestForm = () => {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("selectedService");
    if (stored) {
      setService(stored);
      sessionStorage.removeItem("selectedService");
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse({ name, phone, service, notes });
    if (!result.success) {
      const issue = result.error.issues[0];
      if (issue.path[0] === "phone") toast.error(t.form.errorPhone);
      else toast.error(t.form.errorRequired);
      return;
    }
    const msg = t.whatsappMessage(service, name, phone, notes);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    toast.success(t.form.success);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="request" className="py-16 md:py-24 relative">
      <div className="absolute inset-0 bg-radial-gold opacity-50 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              <span className="gold-text">{t.form.title}</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground px-2">{t.form.subtitle}</p>
          </div>

          <form
            onSubmit={submit}
            className="glass-card rounded-3xl p-6 md:p-10 shadow-elegant space-y-5"
          >
            <div>
              <Label htmlFor="name" className="text-foreground/90 mb-2 block">{t.form.name}</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.form.namePlaceholder}
                maxLength={80}
                className="bg-input border-gold/20 h-12 focus-visible:ring-gold"
                required
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-foreground/90 mb-2 block">{t.form.phone}</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.form.phonePlaceholder}
                maxLength={20}
                dir="ltr"
                className="bg-input border-gold/20 h-12 focus-visible:ring-gold"
                required
              />
            </div>

            <div>
              <Label htmlFor="service" className="text-foreground/90 mb-2 block">{t.form.service}</Label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger id="service" className="bg-input border-gold/20 h-12 focus:ring-gold">
                  <SelectValue placeholder={t.form.servicePlaceholder} />
                </SelectTrigger>
                <SelectContent className="bg-card border-gold/20 max-h-72">
                  {t.services.list.map((s) => (
                    <SelectItem key={s.name} value={s.name}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="notes" className="text-foreground/90 mb-2 block">{t.form.notes}</Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.form.notesPlaceholder}
                maxLength={500}
                rows={4}
                className="bg-input border-gold/20 focus-visible:ring-gold resize-none"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-gradient-gold text-background hover:opacity-90 font-bold h-14 rounded-xl shadow-gold text-base"
            >
              <Send className="w-5 h-5" />
              {t.form.submit}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};
