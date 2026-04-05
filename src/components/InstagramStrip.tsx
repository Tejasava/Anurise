import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Sparkles } from "lucide-react";
import { CONTACT } from "@/constants/contact";

const InstagramStrip = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      className="relative py-10 sm:py-14 overflow-hidden"
    >
      {/* Gradient BG */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10" />
      <div className="absolute inset-0 border-y border-primary/20" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <a
          href={CONTACT.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 group"
        >
          <Instagram className="text-primary" size={24} />
          <span className="font-display text-xl sm:text-2xl text-foreground group-hover:text-primary transition-colors">
            Follow Our Journey on Instagram
          </span>
          <Sparkles className="text-primary animate-pulse-glow" size={18} />
        </a>
      </div>
    </motion.section>
  );
};

export default InstagramStrip;
