"use client";
import { motion } from "motion/react"
import { GlassOrb } from "./GlassOrb";
import { FloatingGlassCards } from "./FloatingGlassCards";
export const Head =()=>{
    return(
        <div className="grid grid-cols-2 max-w-300 mx-auto gap-20">
                  <section className="relative h-screen flex items-center">
        <div>
          {/* Left: Text content */}
          <motion.div
            className="flex flex-col gap-8 max-w-150 relative z-10"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h1
              className="text-white leading-[110%]"
              style={{
                fontSize: '60px',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #ffffff 0%, #d0d0ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Веб-сайты, приносящие доход, а не просто трафик
            </motion.h1>

            <motion.p
              className="text-white/75 max-w-125"
              style={{ fontSize: '19px', lineHeight: '1.6' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
Мы разрабатываем и создаем индивидуальные цифровые продукты, которые усиливают ваш бренд и превращают посетителей в клиентов
            </motion.p>

            <motion.div
              className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >

              
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
          </motion.div>
             <button className="px-7 py-5 bg-white/10 border-white/20 backdrop-blur-md rounded-lg text-white font-bold hover:bg-blue-300
             hover:scale-x-110 transform transition duration-500 mt-10 mb-10">
                            Начать ваш проект
             </button>
             <p className="text-white/50" style={{ fontSize: '15px', letterSpacing: '0.02em' }}>
                Стратегия • UX/UI дизайн • Разработка
              </p>
        </div>
      </section>
        <div className="my-auto">
<motion.div
  className="relative flex items-center justify-center"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
>
  <GlassOrb />
  <FloatingGlassCards />
</motion.div>
    </div>

        </div>
    )
}