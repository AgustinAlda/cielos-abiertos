import { motion } from 'framer-motion'

export default function VerseBanner() {
  return (
    <section className="bg-[#071a36] py-14 md:py-20 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-[#1a4480]/30 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#3d8fd6]/20 blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-[#3d8fd6] text-6xl mb-4 opacity-30 font-serif">"</div>
          <p className="text-white/90 text-xl md:text-2xl lg:text-3xl italic leading-relaxed mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            Si se humillare mi pueblo, sobre el cual mi nombre es invocado, y oraren, y buscaren mi rostro, y se convirtieren de sus malos caminos; entonces yo oiré desde los cielos.
          </p>
          <cite className="text-[#6bb8f0] text-sm font-bold uppercase tracking-widest not-italic">
            2 Crónicas 7:14
          </cite>
        </motion.blockquote>
      </div>
    </section>
  )
}
