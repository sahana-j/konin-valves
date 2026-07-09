import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'

const applications = [
  {
    title: 'Oil & Gas Refineries',
    desc: 'Fire-safe, API 607 valves for crude distillation, catalytic cracking, and hydrotreating units.',
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop&auto=format',
    tag: 'Upstream / Downstream',
    color: '#FF7A00',
  },
  {
    title: 'Chemical Plants',
    desc: 'Lined and alloy valves for aggressive acids, caustics, and specialty chemical service.',
    img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&h=400&fit=crop&auto=format',
    tag: 'Process Industry',
    color: '#9B59B6',
  },
  {
    title: 'Water Treatment',
    desc: 'NSF 61 certified butterfly and gate valves for municipal water and desalination plants.',
    img: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop&auto=format',
    tag: 'Municipal & Industrial',
    color: '#0057D9',
  },
  {
    title: 'Power Generation',
    desc: 'Class 900–2500 steam valves for thermal, combined-cycle, and nuclear power stations.',
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop&auto=format',
    tag: 'Energy Sector',
    color: '#F1C40F',
  },
  {
    title: 'Mining & Minerals',
    desc: 'Abrasion-resistant slurry valves for mineral processing, tailings, and heap leach circuits.',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop&auto=format',
    tag: 'Mining & Minerals',
    color: '#7F8C8D',
  },
  {
    title: 'Steel Industry',
    desc: 'High-temperature valves for blast furnace cooling, continuous casting, and rolling mills.',
    img: 'https://images.unsplash.com/photo-1512813759302-a44af29da3c1?w=600&h=400&fit=crop&auto=format',
    tag: 'Heavy Industry',
    color: '#E74C3C',
  },
]

export default function Applications() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-24" style={{ background: '#fff' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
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
              background: 'rgba(0,87,217,0.06)',
              border: '1px solid rgba(0,87,217,0.12)',
              color: '#0057D9',
              fontFamily: 'var(--font-display)',
            }}
          >
            Featured Applications
          </div>
          <h2
            className="font-extrabold mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)', color: '#1A1F36' }}
          >
            Proven Performance Worldwide
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
          >
            Konin valves are specified in critical applications across six continents and the
            world's most demanding industrial environments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {applications.map((app, i) => (
            <div
              key={app.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                height: 300,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: `all 0.6s ease-out ${i * 100}ms`,
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}
            >
              {/* Image */}
              <div
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${app.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(to top, rgba(13,43,107,0.88) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)',
                }}
              />

              {/* Tag */}
              <div
                className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: `${app.color}CC`,
                  color: '#fff',
                  fontFamily: 'var(--font-display)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {app.tag}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3
                  className="font-bold text-white text-base mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {app.title}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{
                    color: 'rgba(255,255,255,0.75)',
                    fontFamily: 'var(--font-body)',
                    maxHeight: 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease',
                  }}
                  ref={(el) => {
                    if (el) el.style.maxHeight = '0'
                  }}
                >
                  {app.desc}
                </p>
                <div
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: '#00C2FF', fontFamily: 'var(--font-display)' }}
                >
                  View Application
                  <ArrowRight size={14} />
                </div>
              </div>

              {/* Hover reveal overlay for desc */}
              <style>{`
                .group:hover .app-desc-${i} { max-height: 80px !important; }
              `}</style>
              <p
                className={`app-desc-${i} absolute bottom-16 left-6 right-6 text-sm leading-relaxed`}
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  fontFamily: 'var(--font-body)',
                  maxHeight: 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.35s ease',
                }}
              >
                {app.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
