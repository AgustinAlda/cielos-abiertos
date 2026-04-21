import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#quienes-somos', label: 'Quiénes Somos' },
  { href: '#reuniones', label: 'Reuniones' },
  { href: '#racimos', label: 'Racimos' },
  { href: '#multimedia', label: 'Multimedia' },
  { href: '#radio', label: '● Radio' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#071a36]/80 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_1px_0_0_rgba(255,255,255,0.06)]'
          : 'bg-gradient-to-b from-black/30 to-transparent backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-8">

        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-2 text-white shrink-0"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          <span className="text-[#6bb8f0] text-lg leading-none">✦</span>
          <span className="font-semibold text-[15px] tracking-tight">Cielos Abiertos</span>
        </a>

        {/* Center links */}
        <ul className="hidden md:flex items-center">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-white/75 hover:text-white text-[13px] font-medium px-3.5 py-1 transition-colors duration-150 tracking-[-0.01em]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contacto"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[13px] font-medium px-4 py-[7px] rounded-full transition-all duration-200 tracking-[-0.01em]"
          >
            Contáctanos
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white/80 hover:text-white p-1 ml-auto"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#071a36]/95 backdrop-blur-2xl border-t border-white/[0.08]"
          >
            <ul className="px-6 py-2">
              {links.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center text-white/70 hover:text-white py-3.5 border-b border-white/[0.06] text-sm font-medium tracking-tight transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="py-4">
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center w-full bg-[#3d8fd6] text-white font-medium text-sm py-3 rounded-full"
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
