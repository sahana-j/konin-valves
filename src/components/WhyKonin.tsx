import { useEffect, useRef } from 'react'
import {
  ShieldCheck, Cpu, Cog, Truck, Award, Wrench
} from 'lucide-react'

const features = [
  {
    icon: ShieldCheck,
    title: '100% Pressure Tested',
    desc: 'Every valve undergoes hydrostatic and pneumatic shell & seat testing before dispatch.',
  },
  {
    icon: Cpu,
    title: 'Precision CNC Manufacturing',
    desc: 'State-of-the-art 5-axis CNC machining centers ensure micron-level dimensional accuracy.',
  },
  {
    icon: Cog,
    title: 'Valve Automation Expertise',
    desc: 'In-house actuator integration, positioner calibration, and control valve solutions.',
  },
  {
    icon: Truck,
    title: 'Fast Global Delivery',
    desc: 'Streamlined supply chain with standard delivery in 4–6 weeks and expedite programs available.',
  },
  {
    icon: Award,
    title: 'Certified Quality',
    desc: 'ISO 9001, API 6D, CE, BIS, and TÜV certifications across our product range.',
  },
  {
    icon: Wrench,
    title: 'Custom Engineering',
    desc: 'Special bore sizes, exotic alloys, extended trims, and cryogenic service — designed to spec.',
  },
]

export default function WhyKonin() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.fade-in-section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-konin" className="py-24" style={{ background: '#fff' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — factory image */}
          <div className="fade-in-section relative">
            <div className="relative rounded-2xl overflow-hidden" style={{ height: 580 }}>
              <img
                src="https://images.unsplash.com/photo-1740209475472-aa7d280f7452?w=800&h=600&fit=crop&auto=format"
                alt="Konin precision CNC machining facility"
                className="w-full h-full object-cover"
                style={{ transform: 'scale(1.02)' }}
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(13,43,107,0.6) 0%, transparent 60%)',
                }}
              />
              {/* Badge on image */}
              <div
                className="absolute bottom-6 left-6 px-5 py-4 rounded-xl"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              >
                <div
                  className="text-2xl font-extrabold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  20+ Years
                </div>
                <div className="text-sm text-white/70">of manufacturing excellence</div>
              </div>
            </div>

            {/* Floating stats card */}
            <div
              className="absolute -right-6 top-12 px-5 py-4 rounded-xl shadow-2xl hidden lg:block"
              style={{
                background: '#fff',
                border: '1px solid rgba(0,87,217,0.1)',
                boxShadow: '0 20px 48px rgba(0,87,217,0.12)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(0,194,255,0.1)' }}
                >
                  <ShieldCheck size={16} color="#00C2FF" />
                </div>
                <span
                  className="text-xs font-semibold"
                  style={{ color: '#1A1F36', fontFamily: 'var(--font-display)' }}
                >
                  Quality Rate
                </span>
              </div>
              <div
                className="text-3xl font-extrabold"
                style={{ fontFamily: 'var(--font-display)', color: '#0057D9' }}
              >
                99.8%
              </div>
              <div className="text-xs mt-1" style={{ color: '#5F6B7A' }}>First-pass acceptance</div>
            </div>
          </div>

          {/* Right — Features */}
          <div className="fade-in-section">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
              style={{
                background: 'rgba(0,87,217,0.06)',
                border: '1px solid rgba(0,87,217,0.12)',
                color: '#0057D9',
                fontFamily: 'var(--font-display)',
              }}
            >
              Why Konin
            </div>
            <h2
              className="font-extrabold mb-4"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,46px)', color: '#1A1F36' }}
            >
              Engineering You Can{' '}
              <span style={{ color: '#0057D9' }}>Trust</span>
            </h2>
            <p
              className="text-base mb-10 leading-relaxed"
              style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
            >
              We combine advanced manufacturing technology with deep application knowledge to deliver
              valves that perform reliably across the world's most demanding industrial environments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f) => {
                const Icon = f.icon
                return (
                  <div
                    key={f.title}
                    className="flex gap-4 p-4 rounded-xl transition-all duration-200 hover:bg-konin-bg group"
                    style={{ border: '1px solid rgba(0,87,217,0.06)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                      style={{ background: 'linear-gradient(135deg, #0057D9, #00C2FF)' }}
                    >
                      <Icon size={18} color="#fff" />
                    </div>
                    <div>
                      <h4
                        className="font-bold text-sm mb-1"
                        style={{ fontFamily: 'var(--font-display)', color: '#1A1F36' }}
                      >
                        {f.title}
                      </h4>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
