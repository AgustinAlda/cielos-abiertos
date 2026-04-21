import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#quienes-somos', label: 'Quiénes Somos' },
  { href: '#reuniones', label: 'Reuniones' },
  { href: '#racimos', label: 'Racimos' },
  { href: '#multimedia', label: 'Vivir la Presencia' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#071a36]/96 backdrop-blur-md shadow-2xl py-3' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 text-white font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
          <span className="text-[#6bb8f0] text-2xl">✦</span>
          Cielos Abiertos
        </a>

        <ul className="hidden md:flex items-center gap-2">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-white/80 hover:text-white hover:bg-white/10 text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              className="bg-[#3d8fd6] hover:bg-[#6bb8f0] text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#3d8fd6]/40"
            >
              Contáctanos
            </a>
          </li>
        </ul>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#071a36] border-t border-white/10 overflow-hidden"
          >
            <ul className="px-6 py-4 flex flex-col gap-1">
              {links.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block text-white/80 hover:text-white py-3 border-b border-white/5 text-sm font-medium"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-3">
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="block bg-[#3d8fd6] text-white font-semibold text-sm px-5 py-3 rounded-full text-center"
                >
                  Contáctanos
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
