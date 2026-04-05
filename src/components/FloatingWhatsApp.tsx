import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/constants/contact";

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring" }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      style={{ boxShadow: "0 0 20px rgba(37,211,102,0.4), 0 0 40px rgba(0,206,209,0.15)" }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} className="text-foreground" fill="currentColor" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
