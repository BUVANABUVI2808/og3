import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const Loader = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="perspective-1000">
            <motion.div
              animate={{ rotateY: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              className="relative h-24 w-24 rounded-full bg-gold shadow-glow-gold preserve-3d"
              style={{
                background: "var(--gradient-gold)",
                boxShadow: "0 0 60px hsl(45 95% 65% / 0.6), inset 0 0 30px hsl(38 60% 38% / 0.5)",
              }}
            >
              <div className="absolute inset-2 rounded-full border-2 border-primary-deep/40 flex items-center justify-center">
                <span className="font-display text-3xl text-primary-foreground font-bold">3</span>
              </div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-center font-display text-lg tracking-[0.4em] text-gold"
            >
              OMIGA GOLD 3
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
