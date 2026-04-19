import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const FloatingInput = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  required,
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  textarea?: boolean;
}) => {
  const Cmp: any = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Cmp
        id={id}
        type={type}
        value={value}
        onChange={(e: any) => onChange(e.target.value)}
        required={required}
        rows={textarea ? 4 : undefined}
        placeholder=" "
        className="peer w-full bg-input/50 border border-border rounded-xl px-4 pt-6 pb-2 text-foreground outline-none transition-all duration-300 focus:border-primary focus:bg-input/80 focus:shadow-gold-sm placeholder-transparent resize-none"
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-2 text-xs uppercase tracking-wider text-muted-foreground transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-primary"
      >
        {label}
      </label>
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent — our concierge will reach out shortly.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="container relative">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <span className="inline-block text-xs font-medium uppercase tracking-[0.4em] text-primary mb-4">
              — Get in Touch
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
              Let's start your <span className="text-gold italic">golden</span> journey
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Have a question, need bespoke guidance, or want to talk to a real human?
              Our concierge team is standing by.
            </p>

            <div className="space-y-5">
              {[
                { icon: Mail, label: "Email", value: "concierge@omiga.gold" },
                { icon: Phone, label: "Phone", value: "+91 99999 88888" },
                { icon: MapPin, label: "HQ", value: "Bandra Kurla Complex, Mumbai" },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="h-11 w-11 rounded-xl bg-gradient-gold-soft border border-primary/30 flex items-center justify-center">
                    <c.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{c.label}</div>
                    <div className="text-sm text-foreground font-medium">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onSubmit={onSubmit}
            className="lg:col-span-3 glass-card rounded-3xl p-8 sm:p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <FloatingInput id="name" label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
              <FloatingInput id="email" label="Email Address" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
            </div>
            <FloatingInput id="phone" label="Phone Number" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <FloatingInput id="message" label="Your Message" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} required />
            <Button type="submit" variant="gold" size="xl" className="w-full group">
              Send Message
              <Send size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
