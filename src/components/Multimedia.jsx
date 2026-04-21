import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'

const sermons = [
  {
    id: 'YkgkThdzX-8',
    title: 'El Poder de la Oración',
    pastor: 'Pastor Principal',
    date: 'Abril 2026',
    desc: 'Una prédica que nos invita a redescubrir la oración como el arma más poderosa del creyente.',
  },
  {
    id: '2Vv-BfVoq4g',
    title: 'Noche de Adoración',
    pastor: 'Pastor Principal',
    date: 'Marzo 2026',
    desc: 'Una noche especial de encuentro con la presencia de Dios, de principio a fin.',
  },
  {
    id: 'tgbNymZ7vqY',
    title: 'La Fe que Mueve Montañas',
    pastor: 'Pastor Principal',
    date: 'Marzo 2026',
    desc: 'Aprende qué es la fe bíblica y cómo activarla en cada área de tu vida.',
  },
]

const congregationPhotos = [
  { src: 'https://images.unsplash.com/photo-1519491050282-cf00c82424c4?w=900&q=80', alt: 'Culto dominical', cls: 'col-span-2 md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80', alt: 'Comunidad', cls: '' },
  { src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80', alt: 'Evento especial', cls: '' },
  { src: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&q=80', alt: 'Oración congregacional', cls: 'row-span-2' },
  { src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80', alt: 'Noche de alabanza', cls: '' },
  { src: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=600&q=80', alt: 'Convivencia', cls: '' },
  { src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&q=80', alt: 'Celebración', cls: 'col-span-2 md:col-span-2' },
]

export default function Multimedia() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="multimedia" className="py-16 md:py-24 bg-[#f0f7ff]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <p className="text-[#2563a8] text-xs font-bold uppercase tracking-[0.18em] mb-3">Video · Fotos</p>
          <h2 className="text-3xl md:text-5xl text-[#071a36] mb-4">Vivir la Presencia</h2>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            Predicaciones que alimentan el alma y fotos que muestran lo que Dios está haciendo en nuestra comunidad.
          </p>
        </motion.div>

        {/* ── PREDICACIONES ── */}
        <div className="mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-[#071a36] rounded-xl flex items-center justify-center shrink-0">
              <Play size={16} className="text-[#6bb8f0]" fill="#6bb8f0" />
            </div>
            <div>
              <h3 className="text-base md:text-xl font-bold text-[#071a36]">Predicaciones del Pastor</h3>
              <p className="text-gray-400 text-xs md:text-sm">Cada domingo, Palabra fresca para tu vida</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {sermons.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-blue-50 group"
              >
                <div className="relative aspect-video bg-[#071a36]">
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="p-4 md:p-5">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[#2563a8] text-xs font-semibold">{v.pastor}</span>
                    <span className="text-gray-300 text-xs">·</span>
                    <span className="text-gray-400 text-xs">{v.date}</span>
                  </div>
                  <h4 className="font-bold text-[#071a36] text-sm md:text-base mb-1 group-hover:text-[#2563a8] transition-colors">{v.title}</h4>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── GALERÍA ── */}
        <div>
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-9 h-9 md:w-10 md:h-10 bg-[#071a36] rounded-xl flex items-center justify-center shrink-0">
              <span className="text-[#6bb8f0] text-base md:text-lg">📸</span>
            </div>
            <div>
              <h3 className="text-base md:text-xl font-bold text-[#071a36]">Nuestra Congregación en Imágenes</h3>
              <p className="text-gray-400 text-xs md:text-sm">Cultos, eventos y momentos que quedan en el corazón</p>
            </div>
          </div>

          {/* Mosaic grid — responsive: 2 cols mobile, 3 cols desktop */}
          <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[160px] md:auto-rows-[200px] gap-2 md:gap-3">
            {congregationPhotos.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setLightbox(p.src)}
                className={`overflow-hidden rounded-xl md:rounded-2xl cursor-zoom-in group relative ${p.cls}`}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#071a36]/0 group-hover:bg-[#071a36]/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity">🔍</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 bg-black/92 z-50 flex items-center justify-center p-4 sm:p-6 cursor-zoom-out"
          >
            <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-white/60 hover:text-white">
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              src={lightbox.replace('w=600', 'w=1400').replace('w=900', 'w=1600')}
              alt="Foto ampliada"
              className="max-w-[92vw] max-h-[88vh] object-contain rounded-xl shadow-2xl"
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
