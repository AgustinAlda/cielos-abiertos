import { motion } from 'framer-motion'
import { ChevronDown, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519491050282-cf00c82424c4?w=1600&q=85')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#071a36]/75 via-[#0d2244]/55 to-[#071a36]/80" />

      <div className="relative z-10 flex flex-col items-center text-center text-white px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-[#6bb8f0] text-xs font-semibold tracking-[0.25em] uppercase mb-6"
        >
          Bienvenido a
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-black leading-[0.95] tracking-tight mb-8"
          style={{ fontSize: 'clamp(4rem, 12vw, 8.5rem)' }}
        >
          Cielos
          <br />
          <em className="text-[#6bb8f0] not-italic">Abiertos</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-white/70 text-lg md:text-xl max-w-lg mx-auto mb-12 leading-relaxed font-light tracking-tight"
        >
          Un lugar donde la presencia de Dios transforma vidas.<br />
          Todos son bienvenidos.
        </motion.p>

        {/* CTAs — centrados, misma altura, alineación óptica */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#reuniones"
            className="btn-primary text-[15px] !px-7 !py-3.5"
          >
            Ver Reuniones
            <ArrowRight size={15} strokeWidth={2} />
          </a>
          <a
            href="#quienes-somos"
            className="btn-ghost text-[15px] !px-7 !py-3.5 backdrop-blur-sm"
          >
            Conocernos
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#quienes-somos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/40 hover:text-white/70 transition-colors"
        aria-label="Scroll"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={28} strokeWidth={1.5} />
        </motion.div>
      </motion.a>
    </section>
  )
}
