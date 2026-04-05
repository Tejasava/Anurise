import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { PartyPopper, Users, Trophy, CalendarCheck } from "lucide-react";

const stats = [
  { icon: PartyPopper, value: "500+", label: "Events" },
  { icon: Users, value: "1000+", label: "Happy Clients" },
  { icon: Trophy, value: "5+", label: "Awards" },
  { icon: CalendarCheck, value: "8+", label: "Years" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />

      <div ref={ref} className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Our Story</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Crafting <span className="text-primary text-glow">Unforgettable</span> Experiences
          </h2>
          <p className="text-foreground/60 font-body text-lg leading-relaxed">
            We are a premium event management company dedicated to crafting unforgettable experiences. 
            From royal weddings to luxurious birthdays, we bring your vision to life with elegance and perfection.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="glass-panel p-6 sm:p-8 text-center group hover:border-primary/40 transition-all"
              style={{ perspective: "800px" }}
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <stat.icon className="text-primary" size={24} />
              </div>
              <div className="font-display text-3xl sm:text-4xl font-bold text-primary text-glow mb-1">
                {stat.value}
              </div>
              <div className="text-foreground/50 font-body text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
