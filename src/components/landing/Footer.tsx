import { Facebook, Instagram, Twitter, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative pt-20 pb-8 border-t border-border/60">
      <div className="absolute top-0 left-0 right-0 luxury-divider" />
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-5">
              <div className="relative h-9 w-9">
                <div className="absolute inset-0 rounded-full bg-gold shadow-gold-sm" />
                <div className="absolute inset-[3px] rounded-full bg-background flex items-center justify-center">
                  <span className="font-display font-bold text-base text-gold">3</span>
                </div>
              </div>
              <span className="font-display text-2xl tracking-widest text-gold">OMIGA GOLD</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              The premium gold trading platform for modern investors. Buy, sell, and grow with confidence.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="h-10 w-10 rounded-full border border-border hover:border-primary hover:bg-gradient-gold-soft transition-all duration-300 flex items-center justify-center text-foreground/70 hover:text-primary hover:-translate-y-1"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-gold mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {["Home", "About Us", "Services", "Why Us", "Contact Us"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/\s/g, "")}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg text-gold mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              {["Buy Gold", "Sell Gold", "Gold Savings", "Live Rates", "Withdrawals"].map((l) => (
                <li key={l}>
                  <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-gold mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>concierge@omiga.gold</li>
              <li>+91 99999 88888</li>
              <li>Bandra Kurla Complex,<br />Mumbai 400051</li>
            </ul>
          </div>
        </div>

        <div className="luxury-divider mb-6" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>© {year} OMIGA Gold. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
