import { useEffect, useRef, useState } from 'react'
import { Flame, FlaskConical, Zap, Droplets, Layers, FileText, Anchor, Apple } from 'lucide-react'

const industries = [
  {
    icon: Flame,
    name: 'Oil & Gas',
    shortDesc: 'Upstream, midstream & downstream',
    fullDesc: 'High-pressure, corrosion-resistant valves for wellheads, pipelines, refineries, and LNG terminals. Fire-safe API 607 certified.',
    color: '#FF7A00',
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: FlaskConical,
    name: 'Chemical',
    shortDesc: 'Process & specialty chemicals',
    fullDesc: 'PTFE-lined and exotic-alloy valves engineered for aggressive media. Full chemical compatibility analysis available.',
    color: '#9B59B6',
    img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: Zap,
    name: 'Power Plants',
    shortDesc: 'Steam, hydro & nuclear',
    fullDesc: 'High-temperature steam valves rated to Class 2500, ASME B16.34 compliant for thermal power and combined-cycle stations.',
    color: '#F1C40F',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: Droplets,
    name: 'Water Treatment',
    shortDesc: 'Municipal & industrial water',
    fullDesc: 'NSF/ANSI 61 certified valves for drinking water, wastewater treatment, and desalination plant service.',
    color: '#0057D9',
    img: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: Layers,
    name: 'Steel Industry',
    shortDesc: 'Blast furnace & rolling mills',
    fullDesc: 'Abrasion-resistant valves handling slurry, scale-laden water, and high-temperature process streams in steel plants.',
    color: '#7F8C8D',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: FileText,
    name: 'Paper & Pulp',
    shortDesc: 'Bleaching & pulp processing',
    fullDesc: 'Chlorine-resistant and fibrous-media valves for pulp digesters, bleach plants, and paper machine circuits.',
    color: '#27AE60',
    img: 'https://images.unsplash.com/photo-1607744882768-e1fa2e00e3ce?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: Anchor,
    name: 'Marine',
    shortDesc: 'Offshore & shipbuilding',
    fullDesc: 'Sea-water resistant bronze and duplex stainless valves for ballast systems, cooling circuits, and offshore platforms.',
    color: '#2980B9',
    img: 'https://images.unsplash.com/photo-1520637836862-4d197d17c55a?w=400&h=300&fit=crop&auto=format',
  },
  {
    icon: Apple,
    name: 'Food Processing',
    shortDesc: 'Hygienic & sanitary service',
    fullDesc: 'FDA-compliant, electropolished SS316L valves with sanitary connections for food, beverage, and pharmaceutical lines.',
    color: '#E74C3C',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop&auto=format',
  },
]

export default function Industries() {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.fade-in-section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="industries" className="py-24" style={{ background: '#F5F8FC' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 fade-in-section">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
            style={{
              background: 'rgba(0,87,217,0.06)',
              border: '1px solid rgba(0,87,217,0.12)',
              color: '#0057D9',
              fontFamily: 'var(--font-display)',
            }}
          >
            Industries Served
          </div>
          <h2
            className="font-extrabold mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)', color: '#1A1F36' }}
          >
            Built for Every Industry
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
          >
            Specialized valve solutions engineered for the precise demands of each industrial sector.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 fade-in-section">
          {industries.map((ind, i) => {
            const Icon = ind.icon
            const isHovered = hovered === i
            return (
              <div
                key={ind.name}
                className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-350"
                style={{
                  height: 220,
                  boxShadow: isHovered ? '0 24px 48px rgba(0,0,0,0.18)' : '0 4px 12px rgba(0,0,0,0.06)',
                  transform: isHovered ? 'translateY(-6px) scale(1.02)' : 'translateY(0) scale(1)',
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* BG image */}
                <div
                  className="absolute inset-0 transition-transform duration-500"
                  style={{
                    backgroundImage: `url(${ind.img})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: isHovered ? 'scale(1.08)' : 'scale(1)',
                  }}
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: isHovered
                      ? `linear-gradient(to top, ${ind.color}EE 0%, ${ind.color}99 50%, rgba(0,0,0,0.4) 100%)`
                      : 'linear-gradient(to top, rgba(13,43,107,0.85) 0%, rgba(0,0,0,0.4) 100%)',
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-3 transition-all duration-300"
                    style={{
                      background: isHovered ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <Icon size={18} color="#fff" />
                  </div>
                  <h3
                    className="font-bold text-white text-sm mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {ind.name}
                  </h3>

                  {/* Short desc always visible */}
                  <p
                    className="text-xs transition-all duration-300"
                    style={{
                      color: 'rgba(255,255,255,0.7)',
                      maxHeight: isHovered ? 0 : 24,
                      overflow: 'hidden',
                      opacity: isHovered ? 0 : 1,
                    }}
                  >
                    {ind.shortDesc}
                  </p>

                  {/* Full desc on hover */}
                  <p
                    className="text-xs leading-relaxed transition-all duration-300"
                    style={{
                      color: 'rgba(255,255,255,0.9)',
                      maxHeight: isHovered ? 100 : 0,
                      overflow: 'hidden',
                      opacity: isHovered ? 1 : 0,
                    }}
                  >
                    {ind.fullDesc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
