import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Mail, Instagram, Youtube, MapPin } from "lucide-react";
import { CONTACT } from "@/constants/contact";
import logoImg from "@/assets/logo.png";

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

      <div ref={ref} className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            Connect <span className="text-primary text-glow">With Us</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {[
            { icon: Phone, label: "Call / WhatsApp", value: CONTACT.phone, href: CONTACT.whatsapp },
            { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
            { icon: Instagram, label: "Instagram", value: "@anurise2025", href: CONTACT.instagram },
            { icon: Youtube, label: "YouTube", value: "Anurise Events", href: CONTACT.youtube },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel p-6 text-center group hover:border-primary/40 hover:box-glow transition-all"
            >
              <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={24} />
              </div>
              <p className="font-body text-sm text-foreground/50 mb-1">{item.label}</p>
              <p className="font-body font-medium text-foreground">{item.value}</p>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 border-t border-primary/10 pt-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-3 gap-8 items-center mb-8">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <img src={logoImg} alt="Anurise" className="h-10 w-auto" />
              <div>
                <p className="font-display text-lg font-semibold text-primary">Anurise</p>
                <p className="font-body text-xs text-foreground/50">Make Your Day Special</p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {["Home", "About", "Services", "Gallery", "Contact"].map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="font-body text-sm text-foreground/50 hover:text-primary transition-colors">
                  {l}
                </a>
              ))}
            </div>

            <div className="flex justify-center sm:justify-end gap-4">
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-primary transition-colors"><Youtube size={20} /></a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-primary transition-colors"><Phone size={20} /></a>
            </div>
          </div>

          <div className="border-t border-primary/5 pt-6 pb-4 text-center">
            <p className="font-body text-xs text-foreground/30">
              © 2025 Anurise Event Planner. All Rights Reserved. | Designed with ♥ for your special moments
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
