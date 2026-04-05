import { motion } from "framer-motion";

const LoadingScreen = () => {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="text-6xl font-display font-bold text-primary text-glow mb-6"
        style={{ transformStyle: "preserve-3d" }}
      >
        AS
      </motion.div>
      <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          className="h-full w-1/2 bg-primary rounded-full"
        />
      </div>
      <p className="mt-4 text-foreground/40 font-body text-sm tracking-widest">Preparing Your Experience...</p>
    </motion.div>
  );
};

export default LoadingScreen;
