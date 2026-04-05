import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { text: "Anurise made our wedding absolutely magical. Every detail was perfect!", author: "Priya & Rahul", event: "Wedding" },
  { text: "The birthday setup was beyond our imagination. Truly world-class!", author: "Sneha Gupta", event: "Birthday Party" },
  { text: "Professional, creative and delivered everything on time. Highly recommend!", author: "Vikram Singh", event: "Corporate Event" },
  { text: "Our anniversary celebration was a dream come true. Thank you Anurise!", author: "Anjali & Mohan", event: "Anniversary" },
];

const Testimonials = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />

      <div ref={ref} className="container mx-auto px-4 sm:px-6 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Testimonials</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            Voices of <span className="text-primary text-glow">Joy</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="relative min-h-[280px]">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                opacity: i === active ? 1 : 0.15,
                scale: i === active ? 1 : 0.92,
                z: i === active ? 10 : 0,
                y: i === active ? 0 : 20,
              }}
              transition={{ duration: 0.6 }}
              className={`${i === active ? "relative" : "absolute inset-0"} glass-panel p-8 sm:p-12 text-center ${
                i === active ? "box-glow" : ""
              }`}
              style={{ pointerEvents: i === active ? "auto" : "none" }}
            >
              <Quote className="text-primary/30 mx-auto mb-4" size={36} />
              <p className="font-display text-xl sm:text-2xl text-foreground/90 italic leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="flex justify-center gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={16} className="text-primary fill-primary" />
                ))}
              </div>
              <p className="font-body font-semibold text-foreground">{t.author}</p>
              <p className="font-body text-sm text-primary/70">{t.event}</p>
            </motion.div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === active ? "bg-primary w-8" : "bg-primary/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
