import { useEffect, useRef, useState } from 'react'
import { ShieldCheck, Zap, Award, Radio, Scan } from 'lucide-react'

const certifications = [
  { icon: Award, label: 'API 6D', desc: 'Pipeline valves — full design qualification and periodic batch testing.' },
  { icon: ShieldCheck, label: 'ISO 9001', desc: 'Quality management system certified by Bureau Veritas.' },
  { icon: ShieldCheck, label: 'BIS Certified', desc: 'Bureau of Indian Standards certification for domestic market compliance.' },
  { icon: Award, label: 'CE Marking', desc: 'European Pressure Equipment Directive 2014/68/EU compliance.' },
  { icon: ShieldCheck, label: 'TÜV Rheinland', desc: 'Independent safety testing and certification by TÜV Rheinland.' },
  { icon: Zap, label: 'Pressure Testing', desc: 'Hydrostatic and pneumatic per API 598, EN 12266, BS 6755.' },
  { icon: Radio, label: 'Radiography', desc: 'RT and UT weld examination to ASME Section V requirements.' },
  { icon: Scan, label: 'PMI Testing', desc: 'Positive Material Identification for all wetted metal components.' },
]

export default function Quality() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="quality" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Full-width industrial manufacturing background photo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1532186773960-85649e5cb70b?w=1920&h=900&fit=crop&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Dark blue overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(13,43,107,0.93) 0%, rgba(0,87,217,0.88) 60%, rgba(10,58,122,0.94) 100%)',
        }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00C2FF, transparent)', filter: 'blur(60px)' }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.7s ease-out',
          }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
            style={{
              background: 'rgba(0,194,255,0.15)',
              border: '1px solid rgba(0,194,255,0.3)',
              color: '#00C2FF',
              fontFamily: 'var(--font-display)',
            }}
          >
            Quality & Compliance
          </div>
          <h2
            className="font-extrabold text-white mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)' }}
          >
            Certified to the World's{' '}
            <span
              style={{
                background: 'linear-gradient(90deg, #00C2FF, #7DD3FC)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Highest Standards
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-body)' }}
          >
            Every valve leaving our facility carries traceable documentation, certification test
            reports, and is backed by our quality guarantee.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {certifications.map((cert, i) => {
            const Icon = cert.icon
            return (
              <div
                key={cert.label}
                className="group relative p-6 rounded-2xl cursor-default transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.5s ease-out ${i * 80}ms, transform 0.5s ease-out ${i * 80}ms`,
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.14)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(0,194,255,0.25), 0 0 0 1px rgba(0,194,255,0.3)'
                  ;(e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,194,255,0.4)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.07)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)'
                  ;(e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.1)'
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: 'rgba(0,194,255,0.15)', border: '1px solid rgba(0,194,255,0.2)' }}
                >
                  <Icon size={22} color="#00C2FF" />
                </div>
                <h4
                  className="font-bold text-white text-sm mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {cert.label}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-body)' }}
                >
                  {cert.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
