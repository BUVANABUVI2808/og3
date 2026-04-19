import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroGold from "@/assets/hero-gold.png";
import goldCoin from "@/assets/gold-coin.png";

const Hero = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sx = useSpring(mouseX, { stiffness: 60, damping: 18 });
  const sy = useSpring(mouseY, { stiffness: 60, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-15, 15]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12]);
  const translateX = useTransform(sx, [-0.5, 0.5], [-30, 30]);
  const translateY = useTransform(sy, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden grain"
    >
      {/* Ambient gradients */}
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-70" />
      <div className="absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-0 -right-32 w-[520px] h-[520px] rounded-full bg-primary-deep/15 blur-[140px]" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-primary-glow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: "0 0 10px hsl(45 95% 65% / 0.9)",
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.4, 0.8],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="perspective-1000">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.7 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6"
            >
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-medium tracking-wider uppercase text-foreground/80">
                India's Trusted Gold Platform
              </span>
            </motion.div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] mb-6">
              {["Buy", "&", "Sell", "Gold"].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 1.7 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block mr-3"
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2, duration: 0.9 }}
                className="text-gold italic font-medium"
              >
                with Trust
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.7 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mb-9 leading-relaxed"
            >
              Safe, secure, and instant gold trading. Experience the world's most elegant fintech
              platform — where ancient value meets modern velocity.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.7, duration: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/user-panel">
                <Button variant="gold" size="xl" className="group">
                  Get Started
                  <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#about">
                <Button variant="ghostGold" size="xl">
                  Learn More
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 0.8 }}
              className="mt-12 flex items-center gap-8"
            >
              <div>
                <div className="font-display text-3xl text-gold font-semibold">10K+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Investors</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="font-display text-3xl text-gold font-semibold">₹50Cr+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Traded</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="font-display text-3xl text-gold font-semibold">99.9%</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Secure</div>
              </div>
            </motion.div>
          </div>

          {/* Right 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[480px] lg:h-[620px] perspective-1000"
          >
            {/* Glow disc behind */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-[380px] w-[380px] rounded-full bg-gradient-radial-gold blur-3xl animate-pulse" />
            </div>

            {/* Rotating ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-12 rounded-full border border-primary/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-primary/10 border-dashed"
            />

            {/* Main gold bars with parallax */}
            <motion.div
              style={{ rotateX, rotateY, x: translateX, y: translateY }}
              className="relative h-full w-full preserve-3d flex items-center justify-center"
            >
              <motion.img
                src={heroGold}
                alt="Premium gold bars and coins"
                width={1024}
                height={1024}
                className="relative z-10 max-w-[90%] max-h-[90%] object-contain drop-shadow-[0_30px_50px_rgba(212,175,55,0.4)]"
                animate={{ y: [0, -18, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Floating coin satellites */}
            <motion.img
              src={goldCoin}
              alt=""
              width={120}
              height={120}
              className="absolute top-10 right-4 w-20 h-20 drop-shadow-[0_10px_30px_rgba(212,175,55,0.6)]"
              animate={{ y: [0, -22, 0], rotate: [0, 360] }}
              transition={{
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 12, repeat: Infinity, ease: "linear" },
              }}
            />
            <motion.img
              src={goldCoin}
              alt=""
              width={90}
              height={90}
              className="absolute bottom-16 left-2 w-16 h-16 drop-shadow-[0_10px_30px_rgba(212,175,55,0.6)]"
              animate={{ y: [0, 18, 0], rotate: [360, 0] }}
              transition={{
                y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 14, repeat: Infinity, ease: "linear" },
              }}
            />
            <motion.img
              src={goldCoin}
              alt=""
              width={70}
              height={70}
              className="absolute top-1/3 left-6 w-12 h-12 drop-shadow-[0_10px_30px_rgba(212,175,55,0.6)]"
              animate={{ y: [0, -14, 0], rotate: [0, -360] }}
              transition={{
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
