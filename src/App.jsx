import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuienesSomos from './components/QuienesSomos'
import VerseBanner from './components/VerseBanner'
import Reuniones from './components/Reuniones'
import Racimos from './components/Racimos'
import Multimedia from './components/Multimedia'
import Radio from './components/Radio'
import Contacto from './components/Contacto'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <QuienesSomos />
      <VerseBanner />
      <Reuniones />
      <Racimos />
      <Multimedia />
      <Radio />
      <Contacto />
      <Footer />
    </div>
  )
}
