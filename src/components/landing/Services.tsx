import { motion } from "framer-motion";
import { Coins, TrendingDown, PiggyBank, LineChart, Wallet, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Coins,
    title: "Buy Gold",
    desc: "Purchase 24K certified gold from as little as ₹100. Stored safely in insured vaults.",
  },
  {
    icon: TrendingDown,
    title: "Sell Gold",
    desc: "Liquidate your holdings at live market rates. Cash in your wallet within minutes.",
  },
  {
    icon: PiggyBank,
    title: "Gold Savings",
    desc: "Automate monthly gold accumulation and watch your wealth grow with the market.",
  },
  {
    icon: LineChart,
    title: "Live Gold Rates",
    desc: "Real-time pricing pulled from global exchanges, refreshed every second.",
  },
  {
    icon: Wallet,
    title: "Instant Withdrawals",
    desc: "Convert gold to INR instantly. Direct bank transfers, 24/7, zero delay.",
  },
  {
    icon: ArrowUpRight,
    title: "Portfolio Insights",
    desc: "Track your returns, view market trends, and plan smarter with deep analytics.",
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px luxury-divider" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-medium uppercase tracking-[0.4em] text-primary mb-4">
            — Our Services
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-5">
            Crafted for the <span className="text-gold italic">modern</span> investor
          </h2>
          <p className="text-muted-foreground">
            Every feature engineered with the precision of a Swiss timepiece and the warmth of pure gold.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10 }}
              className="group relative glass-card rounded-2xl p-7 cursor-pointer overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-gold-soft border border-primary/30 group-hover:border-primary/60 transition-colors duration-500">
                  <s.icon size={26} className="text-primary group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-display text-2xl mb-3 group-hover:text-gold transition-all duration-500">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-70 group-hover:opacity-100 group-hover:gap-3 transition-all duration-500">
                  Explore <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
