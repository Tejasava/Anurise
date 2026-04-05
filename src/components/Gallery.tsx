import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { CONTACT } from "@/constants/contact";

const categories = ["All", "Weddings", "Birthdays", "Corporate", "Others"];

const galleryItems = [
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80", cat: "Weddings", title: "Royal Wedding Setup" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80", cat: "Birthdays", title: "Luxury Birthday" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80", cat: "Corporate", title: "Corporate Gala" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80", cat: "Weddings", title: "Floral Mandap" },
  { src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=600&q=80", cat: "Others", title: "Mehendi Night" },
  { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=600&q=80", cat: "Birthdays", title: "Theme Party" },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80", cat: "Weddings", title: "Grand Reception" },
  { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80", cat: "Others", title: "Anniversary Decor" },
];

const Gallery = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = filter === "All" ? galleryItems : galleryItems.filter((g) => g.cat === filter);

  return (
    <section id="gallery" className="relative py-24 sm:py-32 overflow-hidden">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Our Work</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            The <span className="text-primary text-glow">Memory</span> Wall
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full font-body text-sm transition-all ${
                filter === cat
                  ? "bg-primary text-primary-foreground box-glow"
                  : "bg-muted/50 text-foreground/60 hover:bg-muted hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {filtered.map((item, i) => (
            <motion.div
              key={item.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => setLightbox(item.src)}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden cursor-pointer border border-primary/10 hover:border-primary/30 transition-all"
              style={{ perspective: "600px" }}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="font-display text-sm text-foreground">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* YouTube CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href={CONTACT.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-destructive/90 text-foreground font-medium rounded-full hover:scale-105 transition-transform"
          >
            <Play size={20} fill="currentColor" />
            Watch Our Events on YouTube
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 right-6 text-foreground/60 hover:text-foreground">
            <X size={32} />
          </button>
          <img src={lightbox.replace("w=600", "w=1200")} alt="Gallery" className="max-w-full max-h-[85vh] rounded-xl object-contain" />
        </motion.div>
      )}
    </section>
  );
};

export default Gallery;
