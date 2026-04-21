import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Radio as RadioIcon, Wifi, WifiOff } from 'lucide-react'

// ── Configuración del stream ──────────────────────────────────────────────────
// Reemplazá esta URL con la URL de tu stream de radio (Icecast, Shoutcast, Zeno.fm, etc.)
// Ejemplo Zeno.fm:  https://stream.zeno.fm/tu-stream-id
// Ejemplo Icecast:  http://tu-servidor:8000/stream
const STREAM_URL = 'https://stream.zeno.fm/0r0xa792kwzuv'

const schedule = [
  { day: 'Lunes – Viernes', time: '7:00 am', program: 'Devocional Matutino', host: 'Equipo de pastores' },
  { day: 'Lunes – Viernes', time: '12:00 pm', program: 'Al Mediodía con Dios', host: 'Ps. Sam Soelin' },
  { day: 'Sábado',          time: '9:00 am', program: 'Sábado de Adoración', host: 'Ministerio de música' },
  { day: 'Domingo',         time: '10:00 am', program: 'Culto en Vivo',       host: 'Cielos Abiertos' },
]

function Bars({ playing }) {
  return (
    <div className="flex items-end gap-[3px] h-5">
      {[0.6, 1, 0.75, 0.9, 0.5].map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] bg-[#6bb8f0] rounded-full"
          animate={playing
            ? { scaleY: [h, 1, 0.4, 0.8, h], opacity: [0.7, 1, 0.6, 1, 0.7] }
            : { scaleY: 0.25, opacity: 0.3 }
          }
          transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
          style={{ height: '100%', transformOrigin: 'bottom' }}
        />
      ))}
    </div>
  )
}

export default function Radio() {
  const [playing, setPlaying]   = useState(false)
  const [volume, setVolume]     = useState(0.8)
  const [muted, setMuted]       = useState(false)
  const [loading, setLoading]   = useState(false)
  const [online, setOnline]     = useState(true)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audioRef.current = audio

    audio.addEventListener('waiting',  () => setLoading(true))
    audio.addEventListener('playing',  () => { setLoading(false); setOnline(true) })
    audio.addEventListener('error',    () => { setLoading(false); setOnline(false); setPlaying(false) })
    audio.addEventListener('stalled',  () => setLoading(true))

    return () => { audio.pause(); audio.src = '' }
  }, [])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = muted ? 0 : volume
  }, [volume, muted])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      audio.src = ''
      setPlaying(false)
    } else {
      setLoading(true)
      audio.src = STREAM_URL
      audio.load()
      audio.play().catch(() => { setOnline(false); setLoading(false) })
      setPlaying(true)
    }
  }

  return (
    <section id="radio" className="py-16 md:py-24 bg-[#071a36] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(61,143,214,0.15)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(107,184,240,0.08)_0%,_transparent_60%)]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <p className="text-[#6bb8f0]/70 text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            En vivo · 24/7
          </p>
          <h2 className="text-white text-3xl md:text-5xl mb-3">
            Nuestra Radio
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Música de adoración, predicaciones y programas que edifican tu fe, a toda hora.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 items-start">

          {/* ── Player Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white/[0.04] border border-white/[0.08] rounded-3xl p-6 sm:p-8 backdrop-blur-sm"
          >
            {/* Status bar */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                {online ? (
                  <>
                    <motion.span
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-emerald-400 block"
                    />
                    <span className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">
                      {playing ? 'En vivo' : 'Online'}
                    </span>
                  </>
                ) : (
                  <>
                    <WifiOff size={14} className="text-red-400" />
                    <span className="text-red-400 text-xs font-semibold uppercase tracking-widest">Sin señal</span>
                  </>
                )}
              </div>
              <RadioIcon size={18} className="text-white/20" />
            </div>

            {/* Art + Info */}
            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#1a4480] to-[#3d8fd6] flex items-center justify-center shrink-0 shadow-lg shadow-[#3d8fd6]/20">
                <span className="text-white text-2xl sm:text-3xl">✦</span>
              </div>
              <div className="min-w-0">
                <p className="text-white font-semibold text-base sm:text-lg truncate tracking-tight">Cielos Abiertos Radio</p>
                <p className="text-white/40 text-sm truncate">Iglesia Evangélica</p>
                <div className="mt-2">
                  <Bars playing={playing && !loading} />
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-5 mb-8">
              <motion.button
                onClick={toggle}
                whileTap={{ scale: 0.93 }}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#3d8fd6] hover:bg-[#2d7fc6] text-white flex items-center justify-center transition-colors shadow-lg shadow-[#3d8fd6]/30 shrink-0"
                aria-label={playing ? 'Pausar' : 'Reproducir'}
              >
                {loading
                  ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full block" />
                  : playing
                    ? <Pause size={22} fill="white" />
                    : <Play size={22} fill="white" className="ml-0.5" />
                }
              </motion.button>

              {/* Volume */}
              <div className="flex items-center gap-3 flex-1">
                <button onClick={() => setMuted(m => !m)} className="text-white/40 hover:text-white/80 transition-colors shrink-0">
                  {muted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <input
                  type="range" min={0} max={1} step={0.02}
                  value={muted ? 0 : volume}
                  onChange={e => { setVolume(+e.target.value); setMuted(false) }}
                  className="flex-1 h-1.5 appearance-none rounded-full cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #3d8fd6 ${(muted ? 0 : volume) * 100}%, rgba(255,255,255,0.12) ${(muted ? 0 : volume) * 100}%)`
                  }}
                />
                <span className="text-white/30 text-xs w-7 text-right shrink-0">{Math.round((muted ? 0 : volume) * 100)}</span>
              </div>
            </div>

            {/* How to connect your stream */}
            <div className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
              <p className="text-white/30 text-xs leading-relaxed">
                <span className="text-[#6bb8f0]/60 font-medium">Configurar stream: </span>
                Editá la constante <code className="bg-white/10 px-1 rounded text-[#6bb8f0]/70">STREAM_URL</code> en <code className="bg-white/10 px-1 rounded text-[#6bb8f0]/70">Radio.jsx</code> con la URL de tu servidor Icecast, Shoutcast o plataforma (Zeno.fm, Radio.co, etc.).
              </p>
            </div>
          </motion.div>

          {/* ── Schedule ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2 space-y-3"
          >
            <h3 className="text-white/60 text-xs font-bold uppercase tracking-widest mb-5 px-1">Programación</h3>
            {schedule.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.07] rounded-2xl p-4 transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-white font-medium text-sm truncate tracking-tight">{item.program}</p>
                    <p className="text-white/40 text-xs mt-0.5 truncate">{item.host}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[#6bb8f0] font-semibold text-sm">{item.time}</p>
                    <p className="text-white/30 text-xs mt-0.5">{item.day}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
