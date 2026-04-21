export default function Footer() {
  return (
    <footer className="bg-[#071a36] text-white/60 pt-12 md:pt-16 pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 pb-10 md:pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-2">
            <a href="#inicio" className="flex items-center gap-3 text-white font-bold text-xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="text-[#6bb8f0] text-2xl">✦</span>
              Cielos Abiertos
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Una iglesia que cree en la transformación a través del poder del Evangelio y la presencia de Dios.
            </p>
          </div>

          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-5">Navegar</h5>
            <ul className="space-y-3 text-sm">
              {[
                ['#quienes-somos', 'Quiénes Somos'],
                ['#reuniones', 'Reuniones'],
                ['#racimos', 'Racimos'],
                ['#multimedia', 'Vivir la Presencia'],
                ['#radio', 'Nuestra Radio'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-[#6bb8f0] transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white text-xs font-bold uppercase tracking-widest mb-5">Contacto</h5>
            <ul className="space-y-3 text-sm">
              <li><a href="tel:+1234567890" className="hover:text-[#6bb8f0] transition-colors">+1 (234) 567-890</a></li>
              <li><a href="mailto:hola@cielosabiertos.org" className="hover:text-[#6bb8f0] transition-colors">hola@cielosabiertos.org</a></li>
              <li>Av. Libertad 1234</li>
              <li>Ciudad — CP 00000</li>
            </ul>
          </div>
        </div>

        <div className="py-6 text-center text-xs text-white/30">
          &copy; 2026 Cielos Abiertos · Iglesia Evangélica. Hecho con ❤️ para la gloria de Dios.
        </div>
      </div>
    </footer>
  )
}
