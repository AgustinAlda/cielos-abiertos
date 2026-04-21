import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const contactItems = [
  { icon: MapPin, label: 'Dirección', content: 'Av. Libertad 1234, Colonia Centro\nCiudad — CP 00000' },
  { icon: Phone, label: 'Teléfono / WhatsApp', content: '+1 (234) 567-890', href: 'tel:+1234567890' },
  { icon: Mail, label: 'Correo Electrónico', content: 'hola@cielosabiertos.org', href: 'mailto:hola@cielosabiertos.org' },
  { icon: Clock, label: 'Horario de Oficina', content: 'Lunes a Viernes\n9:00 am – 5:00 pm' },
]

export default function Contacto() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = () => {
    setSent(true)
    reset()
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <p className="text-[#2563a8] text-xs font-bold uppercase tracking-[0.18em] mb-3">Estamos Aquí</p>
          <h2 className="text-4xl md:text-5xl text-[#071a36] mb-4">Contáctanos</h2>
          <p className="text-gray-500 leading-relaxed">¿Tienes preguntas, quieres oración o simplemente quieres saber más? Nos alegra mucho saber de ti.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {contactItems.map(({ icon: Icon, label, content, href }) => (
              <div key={label} className="flex gap-4">
                <div className="w-11 h-11 bg-[#f0f7ff] rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[#3d8fd6]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#071a36] mb-1">{label}</p>
                  {href ? (
                    <a href={href} className="text-gray-500 hover:text-[#2563a8] transition-colors whitespace-pre-line">{content}</a>
                  ) : (
                    <p className="text-gray-500 whitespace-pre-line">{content}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-2">
              {[
                { label: 'Facebook', svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" fill="currentColor" /> },
                { label: 'Instagram', svg: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></> },
                { label: 'YouTube', svg: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" fill="currentColor" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" /></> },
              ].map(s => (
                <motion.a
                  key={s.label}
                  href="#"
                  whileHover={{ y: -3, backgroundColor: '#3d8fd6' }}
                  aria-label={s.label}
                  className="w-11 h-11 bg-[#f0f7ff] rounded-full flex items-center justify-center text-[#071a36] transition-colors duration-200"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">{s.svg}</svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-2xl shadow-2xl border border-blue-50 p-10 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#071a36] mb-2">Nombre</label>
                <input
                  {...register('nombre', { required: true })}
                  placeholder="Tu nombre"
                  className={`w-full bg-[#f0f7ff] border rounded-lg px-4 py-3 text-sm outline-none transition-all focus:border-[#3d8fd6] focus:ring-2 focus:ring-[#3d8fd6]/20 focus:bg-white ${errors.nombre ? 'border-red-400' : 'border-blue-100'}`}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#071a36] mb-2">Correo</label>
                <input
                  {...register('email', { required: true, pattern: /\S+@\S+\.\S+/ })}
                  type="email"
                  placeholder="tu@correo.com"
                  className={`w-full bg-[#f0f7ff] border rounded-lg px-4 py-3 text-sm outline-none transition-all focus:border-[#3d8fd6] focus:ring-2 focus:ring-[#3d8fd6]/20 focus:bg-white ${errors.email ? 'border-red-400' : 'border-blue-100'}`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#071a36] mb-2">Teléfono (opcional)</label>
              <input
                {...register('telefono')}
                type="tel"
                placeholder="+1 234 567 890"
                className="w-full bg-[#f0f7ff] border border-blue-100 rounded-lg px-4 py-3 text-sm outline-none transition-all focus:border-[#3d8fd6] focus:ring-2 focus:ring-[#3d8fd6]/20 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#071a36] mb-2">Asunto</label>
              <select
                {...register('asunto')}
                className="w-full bg-[#f0f7ff] border border-blue-100 rounded-lg px-4 py-3 text-sm outline-none transition-all focus:border-[#3d8fd6] focus:ring-2 focus:ring-[#3d8fd6]/20 focus:bg-white"
              >
                <option value="">Selecciona un tema</option>
                <option value="visita">Quiero visitar la iglesia</option>
                <option value="racimo">Información sobre Racimos</option>
                <option value="oracion">Petición de oración</option>
                <option value="bautismo">Información sobre bautismo</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#071a36] mb-2">Mensaje</label>
              <textarea
                {...register('mensaje')}
                rows={5}
                placeholder="¿En qué podemos ayudarte?"
                className="w-full bg-[#f0f7ff] border border-blue-100 rounded-lg px-4 py-3 text-sm outline-none transition-all focus:border-[#3d8fd6] focus:ring-2 focus:ring-[#3d8fd6]/20 focus:bg-white resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(61,143,214,.35)' }}
              whileTap={{ scale: 0.98 }}
              className={`w-full font-semibold py-4 rounded-full transition-all duration-300 text-white ${
                sent ? 'bg-emerald-600' : 'bg-[#3d8fd6] hover:bg-[#2563a8]'
              }`}
            >
              {sent ? '✓ ¡Mensaje enviado! Dios te bendiga.' : 'Enviar Mensaje'}
            </motion.button>
            <p className="text-center text-xs text-gray-400">Te responderemos a la brevedad posible.</p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
