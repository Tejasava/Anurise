import { motion } from "framer-motion";
import { ChevronDown, Sparkles, CalendarDays } from "lucide-react";
import HeroScene from "./HeroScene";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroScene />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background z-[1]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-primary/80 font-body text-sm tracking-[0.3em] uppercase mb-4"
        >
          Premium Event Management
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4 leading-tight"
        >
          Make Your Day{" "}
          <span className="text-primary text-glow">Special</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="text-foreground/60 font-body text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Anurise Event Planner — Where Every Moment Becomes a Memory
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#services"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:scale-105 transition-transform box-glow-strong"
          >
            <Sparkles size={18} />
            Explore Our Work
          </a>
          <a
            href="#booking"
            className="group inline-flex items-center gap-2 px-8 py-4 border border-primary/40 text-primary font-medium rounded-full hover:bg-primary/10 transition-all box-glow"
          >
            <CalendarDays size={18} />
            Book an Appointment
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-primary/60" size={28} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
