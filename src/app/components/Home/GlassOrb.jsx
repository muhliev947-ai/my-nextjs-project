import { motion } from "motion/react";

export function GlassOrb() {
  return (
    <div className="relative w-120 h-120">
      {/* Main glass orb */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(147, 112, 219, 0.25) 0%, rgba(75, 0, 130, 0.12) 40%, rgba(25, 25, 112, 0.06) 100%)",
          backdropFilter: "blur(50px)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: `
            0 0 100px rgba(147, 112, 219, 0.25),
            0 0 60px rgba(138, 43, 226, 0.2),
            inset 0 0 100px rgba(147, 112, 219, 0.08),
            inset -30px -30px 80px rgba(75, 0, 130, 0.15),
            inset 30px 30px 60px rgba(255, 255, 255, 0.05)
          `,
        }}
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Inner glass layer */}
      <motion.div
        className="absolute top-[15%] left-[15%] right-[15%] bottom-[15%] rounded-full"
        style={{
          background: "radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.08) 0%, transparent 70%)",
          backdropFilter: "blur(30px)",
          border: "1px solid rgba(255, 255, 255, 0.06)",
        }}
        animate={{
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Highlight glow */}
      <motion.div
        className="absolute top-[15%] left-[20%] w-35 h-35 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{
          opacity: [0.6, 0.9, 0.6],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary smaller orb */}
      <motion.div
        className="absolute bottom-[10%] right-[5%] w-40 h-40 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, rgba(138, 43, 226, 0.3) 0%, rgba(75, 0, 130, 0.15) 60%, transparent 100%)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 0 60px rgba(138, 43, 226, 0.2)",
        }}
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/20"
          style={{
            top: `${20 + i * 12}%`,
            left: `${15 + i * 10}%`,
            filter: "blur(1px)",
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Rim light */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(135deg, transparent 0%, rgba(147, 112, 219, 0.15) 50%, transparent 100%)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}
