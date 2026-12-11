import { motion } from "framer-motion";

export default function MovingLines() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute top-1/4 h-px w-full bg-gradient-to-r from-transparent via-accent to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{
            duration: 12 + i * 3,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ top: `${20 + i * 15}%` }}
        />
      ))}
    </div>
  );
}
