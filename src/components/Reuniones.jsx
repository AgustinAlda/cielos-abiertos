import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const meetings = [
  {
    day: 'Domingo',
    time: '10:00 am',
    title: 'Culto Dominical',
    desc: 'Nuestro servicio principal de adoración y predicación de la Palabra. Ven con tu familia y vive una experiencia transformadora.',
    img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    items: ['🎵 Alabanza y adoración', '📖 Predicación bíblica', '👨‍👩‍👧 Ministerio de niños disponible'],
    featured: true,
  },
  {
    day: 'Viernes',
    time: '7:00 pm',
    title: 'Noche de Jóvenes',
    desc: 'Un espacio dinámico para que los jóvenes encuentren propósito, amigos y la presencia de Dios.',
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80',
    items: ['🔥 Adoración contemporánea', '💬 Grupos de discusión', '🎮 Actividades y convivencia'],
  },
  {
    day: 'Miércoles',
    time: '7:30 pm',
    title: 'Estudio Bíblico',
    desc: 'Profundizamos en la Palabra de Dios con enseñanza expositiva y tiempo de oración intercesora.',
    img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600&q=80',
    items: ['📚 Enseñanza profunda', '🙏 Intercesión y oración', '🤲 Ministerio personal'],
  },
]

export default function Reuniones() {
  return (
    <section id="reuniones" className="py-16 md:py-24 bg-[#f0f7ff]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <p className="text-[#2563a8] text-xs font-bold uppercase tracking-[0.18em] mb-3">Únete a Nosotros</p>
          <h2 className="text-4xl md:text-5xl text-[#071a36] mb-4">Nuestras Reuniones</h2>
          <p className="text-gray-500 leading-relaxed">Cada semana nos reunimos para adorar, aprender y crecer juntos. Hay un lugar para ti.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
          {meetings.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`bg-white rounded-2xl overflow-hidden shadow-sm border ${m.featured ? 'border-[#3d8fd6]/25 shadow-[0_0_0_1px_rgba(61,143,214,0.12)]' : 'border-slate-100'}`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={m.img}
                  alt={m.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                {m.featured && (
                  <span className="absolute top-3 left-3 bg-[#3d8fd6] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Principal
                  </span>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-[#2563a8] text-xs font-bold uppercase tracking-wider">{m.day}</span>
                  <span className="text-gray-400 text-sm">·  {m.time}</span>
                </div>
                <h3 className="text-xl text-[#071a36] mb-2">{m.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{m.desc}</p>
                <ul className="space-y-1.5">
                  {m.items.map(item => (
                    <li key={item} className="text-sm text-gray-600">{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#071a36] rounded-2xl p-7 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4 text-white">
            <MapPin className="text-[#6bb8f0] shrink-0" size={28} />
            <div>
              <p className="font-semibold text-base">Av. Libertad 1234, Colonia Centro</p>
              <p className="text-white/50 text-sm">Ciudad — CP 00000</p>
            </div>
          </div>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/25 hover:bg-[#3d8fd6] hover:border-[#3d8fd6] text-white font-medium text-[13px] px-5 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap tracking-tight"
          >
            Ver en Mapa
          </a>
        </motion.div>
      </div>
    </section>
  )
}
