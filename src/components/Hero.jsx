import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519491050282-cf00c82424c4?w=1600&q=85')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#071a36]/90 via-[#0d2244]/70 to-[#1a4480]/60" />

      <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-[#6bb8f0] text-sm font-semibold tracking-[0.2em] uppercase mb-5"
        >
          Bienvenido a
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-7xl md:text-8xl lg:text-9xl font-black leading-none mb-6"
        >
          Cielos
          <br />
          <em className="text-[#6bb8f0] not-italic">Abiertos</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-white/80 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Un lugar donde la presencia de Dios transforma vidas.
          <br />Todos son bienvenidos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#reuniones"
            className="bg-[#3d8fd6] hover:bg-[#6bb8f0] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#3d8fd6]/40"
          >
            Ver Reuniones
          </a>
          <a
            href="#quienes-somos"
            className="border-2 border-white/50 hover:border-white hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
          >
            Conocernos
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#quienes-somos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.a>
    </section>
  )
}
