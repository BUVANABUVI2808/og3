import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { ShieldCheck, Zap, Eye } from "lucide-react";
import vault from "@/assets/gold-vault.png";

const Counter = ({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const value = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.floor(v).toLocaleString()}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, value, prefix, suffix]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
};

const trust = [
  { icon: ShieldCheck, title: "Bank-Grade Security", desc: "256-bit encryption + insured vaults" },
  { icon: Zap, title: "Instant Settlement", desc: "Buy or sell in under 60 seconds" },
  { icon: Eye, title: "Total Transparency", desc: "Live rates, zero hidden fees" },
];

const About = () => {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Vault visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[400px] w-[400px] rounded-full bg-primary/15 blur-3xl" />
            </div>
            <motion.img
              src={vault}
              alt="Luxury gold vault representing security"
              width={1024}
              height={1024}
              loading="lazy"
              className="relative w-full max-w-[520px] mx-auto drop-shadow-[0_30px_60px_rgba(212,175,55,0.35)]"
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-10 rounded-full border border-primary/20 border-dashed pointer-events-none"
            />
          </motion.div>

          {/* Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs font-medium uppercase tracking-[0.4em] text-primary mb-4"
            >
              — About OMIGA GOLD 3
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6"
            >
              Where every gram is{" "}
              <span className="text-gold italic">guarded</span>,<br />
              every transaction is <span className="text-gold italic">trusted</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-muted-foreground leading-relaxed mb-10 text-base"
            >
              OG3 is a premium gold investment platform built for the modern investor. We blend the
              timeless value of physical gold with seamless digital trading — all backed by audited
              vaults, live market pricing, and instant withdrawals.
            </motion.p>

            <div className="space-y-5 mb-10">
              {trust.map((t, i) => (
                <motion.div
                  key={t.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="flex gap-4 items-start"
                >
                  <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-gradient-gold-soft border border-primary/30 flex items-center justify-center">
                    <t.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-0.5">{t.title}</h4>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { v: <Counter to={10000} suffix="+" />, l: "Customers" },
                { v: <><Counter to={50} prefix="₹" suffix="Cr+" /></>, l: "Transactions" },
                { v: <Counter to={99} suffix=".9%" />, l: "Secure" },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="glass-card rounded-xl p-4 text-center"
                >
                  <div className="font-display text-2xl sm:text-3xl text-gold font-semibold">
                    {s.v}
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    {s.l}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
