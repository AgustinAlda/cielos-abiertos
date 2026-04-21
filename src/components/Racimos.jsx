import { motion } from 'framer-motion'

const pillars = [
  {
    icon: '🍞',
    title: 'Partir el Pan',
    desc: 'Compartimos la Palabra juntos, estudiando las Escrituras en un ambiente íntimo donde cada voz importa y cada pregunta es bienvenida.',
  },
  {
    icon: '🙏',
    title: 'Oración Mutua',
    desc: 'Llevamos las cargas los unos de los otros en oración. En un Racimo nadie carga solo — hay hermanos que interceden, que acompañan y que creen junto a ti.',
  },
  {
    icon: '❤️',
    title: 'Amor Genuino',
    desc: 'No somos solo conocidos del domingo. Somos familia que celebra los logros, llora las pérdidas y se acompaña en el día a día de la vida.',
  },
  {
    icon: '🌱',
    title: 'Crecimiento Real',
    desc: 'La transformación sucede en la comunidad. El Racimo es el espacio donde el carácter se forma, los dones florecen y la fe se profundiza semana a semana.',
  },
]

const racimoPhotos = [
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&q=80', alt: 'Grupo reunido en casa', wide: true },
  { src: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&q=80', alt: 'Oración en comunidad' },
  { src: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=500&q=80', alt: 'Estudio bíblico en grupo' },
  { src: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=500&q=80', alt: 'Comunidad compartiendo' },
  { src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=700&q=80', alt: 'Celebración juntos', wide: true },
]

export default function Racimos() {
  return (
    <section id="racimos" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-[#2563a8] text-xs font-bold uppercase tracking-[0.18em] mb-3">Vida en Comunidad</p>
          <h2 className="text-4xl md:text-5xl text-[#071a36] mb-6">Racimos</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Un Racimo es un grupo pequeño de personas que eligen hacer vida juntos. No es solo una reunión — es una comunidad de comunión donde la fe se vive, no solo se escucha.
          </p>
        </motion.div>

        {/* Hero explicativo */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl mb-20 min-h-[440px]"
        >
          <div className="relative min-h-[280px]">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80"
              alt="Racimo reunido"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#071a36]/50 hidden md:block" />
          </div>
          <div className="bg-[#071a36] p-10 md:p-14 flex flex-col justify-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#3d8fd6]/10 blur-2xl" />
            <h3 className="text-[#6bb8f0] text-2xl md:text-3xl relative">¿Por qué un Racimo?</h3>
            <p className="text-white/80 leading-relaxed relative">
              La Iglesia del primer siglo no se reunía solo en el templo — se reunía en las casas. Compartían la mesa, oraban juntos, se rendían cuentas y se cuidaban mutuamente. Eso es lo que buscamos recuperar.
            </p>
            <p className="text-white/70 leading-relaxed relative">
              Un Racimo no nace de un programa — nace del convencimiento de que nadie puede crecer solo. La Biblia nos llama a llevar las cargas unos de otros, a confesarnos, a animarnos y a amarnos de obra y en verdad.
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-white/10 relative">
              <span className="text-2xl">🍇</span>
              <p className="text-white/50 text-sm italic">Un racimo produce más que un grano solo.</p>
            </div>
          </div>
        </motion.div>

        {/* Los 4 pilares */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 text-center"
        >
          <h3 className="text-2xl text-[#071a36] mb-2">Lo que vives en un Racimo</h3>
          <p className="text-gray-400 text-sm">Cuatro experiencias que definen nuestra forma de hacer comunión.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-[#f0f7ff] border border-blue-100 rounded-2xl p-7 transition-all duration-200 hover:shadow-lg hover:border-[#3d8fd6]/40"
            >
              <span className="text-4xl mb-4 block">{p.icon}</span>
              <h4 className="font-bold text-[#071a36] mb-2">{p.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Galería de fotos de Racimos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h3 className="text-2xl text-[#071a36] mb-2">Nuestra Comunidad en Acción</h3>
          <p className="text-gray-400 text-sm">Momentos reales de vida compartida en nuestros Racimos.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[160px] md:auto-rows-[200px] gap-2 md:gap-3">
          {racimoPhotos.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`overflow-hidden rounded-2xl group ${p.wide ? 'col-span-2' : ''}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
