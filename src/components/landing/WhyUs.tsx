import { motion } from "framer-motion";
import { Lock, Activity, Rocket, Users, Headphones } from "lucide-react";

const features = [
  { icon: Lock, title: "Secure Transactions", desc: "End-to-end encrypted, fully insured." },
  { icon: Activity, title: "Real-time Pricing", desc: "Live rates from global exchanges." },
  { icon: Rocket, title: "Fast Withdrawals", desc: "Instant transfers, zero waiting." },
  { icon: Users, title: "Trusted by Thousands", desc: "10,000+ active investors strong." },
  { icon: Headphones, title: "24/7 Support", desc: "Premium service, anytime, anywhere." },
];

const WhyUs = () => {
  return (
    <section id="why" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-30" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-medium uppercase tracking-[0.4em] text-primary mb-4">
            — Why Choose OMIGA GOLD 3
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
            The standard of <span className="text-gold italic">excellence</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group glass-card rounded-2xl p-6 text-center"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mb-5 h-16 w-16 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold-sm"
              >
                <f.icon size={26} className="text-primary-foreground" strokeWidth={2.2} />
              </motion.div>
              <h3 className="font-display text-xl mb-2 text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
