import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import logoImg from '../imports/logo.png'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'Solutions', href: '#why-konin' },
  { label: 'Quality', href: '#quality' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(255,255,255,0.96)'
          : 'rgba(13,43,107,0.15)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(0,87,217,0.08)' : 'none',
        boxShadow: scrolled ? '0 4px 24px rgba(0,87,217,0.08)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18" style={{ height: 72 }}>
        {/* Logo */}
        <a href="#" className="flex items-center">
          <img
            src={logoImg}
            alt="Konin Valves"
            style={{
              height: 44,
              width: 'auto',
              filter: scrolled ? 'none' : 'brightness(0) invert(1)',
              transition: 'filter 0.3s ease',
            }}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10"
              style={{
                color: scrolled ? '#1A1F36' : 'rgba(255,255,255,0.9)',
                fontFamily: 'var(--font-display)',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0057D9, #0D2B6B)',
              fontFamily: 'var(--font-display)',
              boxShadow: '0 4px 12px rgba(0,87,217,0.35)',
            }}
          >
            Request a Quote
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden p-2 rounded-lg"
          style={{ color: scrolled ? '#1A1F36' : '#fff' }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="lg:hidden px-6 pb-6 pt-2"
          style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block py-3 text-sm font-medium border-b"
              style={{
                color: '#1A1F36',
                borderColor: 'rgba(0,87,217,0.08)',
                fontFamily: 'var(--font-display)',
              }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 mb-2 flex justify-center">
            <img src={logoImg} alt="Konin Valves" style={{ height: 40, width: 'auto' }} />
          </div>
          <a
            href="#contact"
            className="mt-3 block text-center px-6 py-3 rounded-xl text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #0057D9, #0D2B6B)' }}
          >
            Request a Quote
          </a>
        </div>
      )}
    </header>
  )
}
