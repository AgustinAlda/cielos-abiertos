import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const values = [
  { icon: '📖', title: 'Palabra', desc: 'La Biblia como fundamento de todo lo que creemos y hacemos.' },
  { icon: '🕊️', title: 'Espíritu', desc: 'Dependemos del Espíritu Santo en adoración, oración y servicio.' },
  { icon: '🤝', title: 'Comunidad', desc: 'Creemos en la vida en comunidad, creciendo juntos en amor.' },
  { icon: '🌍', title: 'Misión', desc: 'Llevamos las buenas nuevas a nuestra ciudad y más allá.' },
]

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function QuienesSomos() {
  return (
    <section id="quienes-somos" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Main split */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center mb-16 md:mb-24">
          <FadeIn>
            <div className="relative mx-6 md:mx-0">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1519491050282-cf00c82424c4?w=800&q=80"
                  alt="Congregación"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 md:-bottom-6 md:-right-6 bg-[#3d8fd6] text-white rounded-xl p-4 md:p-5 text-center shadow-xl">
                <p className="text-2xl md:text-3xl font-black" style={{ fontFamily: 'Playfair Display, serif' }}>+10</p>
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-wider">años sirviendo</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p className="text-[#2563a8] text-xs font-bold uppercase tracking-[0.18em] mb-3">Nuestra Historia</p>
            <h2 className="text-3xl md:text-5xl text-[#071a36] mb-5">Quiénes Somos</h2>
            <p className="text-[#0d2244] font-medium text-base md:text-lg leading-relaxed mb-4">
              Somos una iglesia evangélica comprometida con el evangelio de Jesucristo, con un corazón abierto para recibir a cada persona sin importar su historia.
            </p>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 md:mb-10">
              Nacimos hace más de una década con la visión de ver los cielos abiertos sobre nuestra ciudad, creyendo que Dios puede transformar familias, comunidades y generaciones enteras a través de su Palabra y su Espíritu.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.09, duration: 0.5 }}
                  className="bg-[#f0f7ff] border border-blue-50 rounded-xl p-4 md:p-5 cursor-default"
                >
                  <span className="text-xl md:text-2xl mb-2 block">{v.icon}</span>
                  <h4 className="font-bold text-[#071a36] text-xs md:text-sm mb-1">{v.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed hidden sm:block">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Sam Soelin */}
        <FadeIn>
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br from-[#071a36] to-[#1a4480] shadow-2xl">
            <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 rounded-full bg-[#3d8fd6]/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 md:w-64 h-48 md:h-64 rounded-full bg-[#6bb8f0]/10 blur-3xl pointer-events-none" />

            <div className="relative grid md:grid-cols-5 items-center">
              {/* Photo */}
              <div className="md:col-span-2 relative h-56 sm:h-72 md:h-auto md:min-h-[460px]">
                <img
                  src="https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=700&q=80"
                  alt="Sam Soelin"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#071a36] hidden md:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a36]/90 via-[#071a36]/30 to-transparent md:hidden" />
              </div>

              {/* Content */}
              <div className="md:col-span-3 p-6 sm:p-8 md:p-12 relative z-10">
                <span className="inline-block bg-[#3d8fd6]/20 text-[#6bb8f0] text-[10px] md:text-xs font-bold uppercase tracking-widest px-3 md:px-4 py-1 md:py-1.5 rounded-full border border-[#3d8fd6]/30 mb-4 md:mb-5">
                  Padre Espiritual
                </span>
                <h3 className="text-white text-2xl sm:text-3xl md:text-4xl mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Sam Soelin
                </h3>
                <p className="text-[#6bb8f0] font-medium mb-4 md:mb-5 text-xs md:text-sm uppercase tracking-wider">Pastor y Fundador</p>

                <div className="space-y-3 md:space-y-4 text-white/70 text-sm md:text-base leading-relaxed">
                  <p>
                    El Pastor Sam Soelin es el padre espiritual de Cielos Abiertos. Con más de dos décadas de ministerio, su vida ha sido un testimonio fiel de la gracia de Dios: un hombre moldeado por la Palabra, la oración y el amor genuino por las personas.
                  </p>
                  <p className="hidden sm:block">
                    Su visión fue siempre clara: ver los cielos abiertos sobre su ciudad, con familias restauradas, jóvenes con propósito y una iglesia que sea sal y luz en su comunidad. Bajo su cobertura y guía paterna, Cielos Abiertos creció como una familia que no solo se reúne, sino que genuinamente se ama.
                  </p>
                  <p className="hidden md:block">
                    Hoy, su legado vive en cada persona que ha sido transformada, en cada hogar restaurado y en cada nuevo creyente que da sus primeros pasos con Dios dentro de nuestra comunidad.
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 md:mt-8 pt-5 md:pt-6 border-t border-white/10">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#3d8fd6]/30 flex items-center justify-center shrink-0">
                    <span className="text-[#6bb8f0] text-base md:text-lg">✦</span>
                  </div>
                  <p className="text-white/40 text-xs md:text-sm italic">"No vine a ser servido, sino a servir."</p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  )
}
