import { motion } from "motion/react";

export function FloatingGlassCards() {
  return (
    <>
      {/* Glass card 1 - Top left */}
      <motion.div
        className="absolute top-[5%] left-[-10%] w-[180px] h-[120px] rounded-[16px] p-4"
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        }}
        animate={{
          y: [0, -15, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex flex-col gap-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400/30 to-purple-500/30 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white/40" />
          </div>
          <div className="space-y-1">
            <div className="h-2 w-20 bg-white/30 rounded-full" />
            <div className="h-2 w-16 bg-white/20 rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Glass card 2 - Bottom right */}
      <motion.div
        className="absolute bottom-[8%] right-[-5%] w-40 h-35 rounded-[16px] p-4"
        style={{
          background: 'rgba(255, 255, 255, 0.06)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 8px 32px rgba(147, 112, 219, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        }}
        animate={{
          y: [0, 20, 0],
          rotate: [0, -3, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        <div className="flex flex-col gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-blue-400/40" />
            <div className="w-3 h-3 rounded-full bg-purple-400/40" />
            <div className="w-3 h-3 rounded-full bg-indigo-400/40" />
          </div>
          <div className="space-y-2">
            <div className="h-2 w-full bg-white/25 rounded-full" />
            <div className="h-2 w-4/5 bg-white/20 rounded-full" />
            <div className="h-2 w-3/5 bg-white/15 rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Glass card 3 - Top right, smaller */}
      <motion.div
        className="absolute top-[15%] right-[8%] w-35 h-25 rounded-[14px] p-3"
        style={{
          background: 'rgba(255, 255, 255, 0.07)',
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255, 255, 255, 0.11)',
          boxShadow: '0 6px 24px rgba(138, 43, 226, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.09)',
        }}
        animate={{
          y: [0, -12, 0],
          x: [0, 8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-400/30 to-indigo-500/30" />
            <div className="w-2 h-2 rounded-full bg-green-400/60" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full bg-white/30 rounded-full" />
            <div className="h-1.5 w-3/4 bg-white/20 rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Small floating glass element - left */}
      <motion.div
        className="absolute left-[12%] top-[40%] w-20 h-20 rounded-3"
        style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 4px 16px rgba(147, 112, 219, 0.1)',
        }}
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400/40 to-transparent" />
        </div>
      </motion.div>
    </>
  );
}
