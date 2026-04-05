import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CalendarDays, Heart, Briefcase, Baby, Gift, Flower2, GraduationCap, PartyPopper } from "lucide-react";

const services = [
  { icon: Flower2, title: "Royal Wedding Decor", desc: "Opulent decor, floral artistry & grand mandap setups for your dream wedding." },
  { icon: Gift, title: "Luxury Birthday Setup", desc: "Bespoke birthday celebrations with premium themes and entertainment." },
  { icon: Briefcase, title: "Corporate Events", desc: "Professional event management for conferences, launches & galas." },
  { icon: Baby, title: "Baby Shower Themes", desc: "Adorable themed baby showers with custom decor & activities." },
  { icon: Heart, title: "Anniversary Celebrations", desc: "Romantic anniversary setups to relive your special moments." },
  { icon: Flower2, title: "Mehendi & Haldi", desc: "Vibrant, colorful ceremonies with traditional & modern decor fusion." },
  { icon: GraduationCap, title: "Graduation Parties", desc: "Celebrate academic milestones with style and grandeur." },
  { icon: PartyPopper, title: "Theme Birthday Parties", desc: "From superheroes to fairy tales — fully themed birthday experiences." },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div ref={ref} className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">What We Offer</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            Our <span className="text-primary text-glow">Services</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="group relative"
              style={{ perspective: "800px" }}
            >
              <div
                className={`glass-panel p-6 sm:p-8 h-full transition-all duration-500 ${
                  hoveredIdx === i ? "border-primary/50 box-glow scale-[1.03]" : ""
                }`}
                style={{
                  transform: hoveredIdx === i ? "rotateX(-2deg) rotateY(2deg) translateZ(10px)" : "none",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-5 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-foreground/50 font-body text-sm leading-relaxed mb-4">{service.desc}</p>
                <a
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <CalendarDays size={14} />
                  Book This Theme
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
