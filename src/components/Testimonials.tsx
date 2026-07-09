import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    quote: "Konin's ball valves have been running in our refinery's hydrocracking unit for three years without a single leak. The quality of the seats and stems is exceptional — we've now standardized on Konin for all new high-pressure service.",
    name: 'Rajesh Sharma',
    title: 'Chief Mechanical Engineer',
    company: 'Bharat Petroleum Corporation',
    industry: 'Oil & Gas',
    initials: 'RS',
    color: '#FF7A00',
  },
  {
    quote: "The automated butterfly valve packages Konin supplied for our water treatment expansion were delivered on schedule and fully integrated with our SCADA system. Their technical team's support during commissioning was outstanding.",
    name: 'Sarah Chen',
    title: 'Project Manager',
    company: 'Thames Water Utilities',
    industry: 'Water Treatment',
    initials: 'SC',
    color: '#0057D9',
  },
  {
    quote: "We specified Konin valves for our new combined-cycle power plant after rigorous vendor evaluation. Their Class 900 gate valves passed all our third-party tests and the documentation package was the most complete we've received.",
    name: 'Andreas Müller',
    title: 'Procurement Director',
    company: 'RWE Power AG',
    industry: 'Power Generation',
    initials: 'AM',
    color: '#F1C40F',
  },
  {
    quote: "For our chlorine service application, the PTFE-lined ball valves from Konin have exceeded expectations. Zero failures in 18 months of continuous service and the material certificates were exactly what our QA team required.",
    name: 'Maria Rodriguez',
    title: 'Plant Operations Manager',
    company: 'BASF Chemical Division',
    industry: 'Chemical Processing',
    initials: 'MR',
    color: '#9B59B6',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  const t = testimonials[current]

  return (
    <section className="py-24" style={{ background: '#F5F8FC' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
            style={{
              background: 'rgba(0,87,217,0.06)',
              border: '1px solid rgba(0,87,217,0.12)',
              color: '#0057D9',
              fontFamily: 'var(--font-display)',
            }}
          >
            Client Testimonials
          </div>
          <h2
            className="font-extrabold mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)', color: '#1A1F36' }}
          >
            Trusted by Global Industry Leaders
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main card */}
          <div
            className="p-10 rounded-3xl relative overflow-hidden"
            style={{
              background: '#fff',
              border: '1px solid rgba(0,87,217,0.08)',
              boxShadow: '0 20px 64px rgba(0,87,217,0.1)',
            }}
          >
            {/* Large quote mark */}
            <div
              className="absolute top-8 right-10 opacity-8"
              style={{ color: '#0057D9', opacity: 0.06 }}
            >
              <Quote size={120} />
            </div>

            {/* Industry tag */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
              style={{
                background: `${t.color}15`,
                color: t.color,
                border: `1px solid ${t.color}25`,
                fontFamily: 'var(--font-display)',
              }}
            >
              {t.industry}
            </div>

            <blockquote
              className="text-xl leading-relaxed mb-8 relative"
              style={{
                color: '#1A1F36',
                fontFamily: 'var(--font-body)',
                fontStyle: 'italic',
              }}
            >
              "{t.quote}"
            </blockquote>

            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${t.color}, ${t.color}88)`,
                  fontFamily: 'var(--font-display)',
                }}
              >
                {t.initials}
              </div>
              <div>
                <div
                  className="font-bold text-sm"
                  style={{ fontFamily: 'var(--font-display)', color: '#1A1F36' }}
                >
                  {t.name}
                </div>
                <div className="text-xs" style={{ color: '#5F6B7A' }}>
                  {t.title} · {t.company}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: '#fff',
                border: '1px solid rgba(0,87,217,0.12)',
                boxShadow: '0 4px 12px rgba(0,87,217,0.08)',
                color: '#0057D9',
              }}
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    background: i === current ? '#0057D9' : 'rgba(0,87,217,0.2)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: '#0057D9',
                boxShadow: '0 4px 12px rgba(0,87,217,0.3)',
                color: '#fff',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
