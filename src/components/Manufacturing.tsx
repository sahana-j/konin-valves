import { useEffect, useRef, useState } from 'react'
import {
  Package, Cpu, Wrench, FlaskConical, ClipboardCheck, Box, Globe
} from 'lucide-react'

const steps = [
  { icon: Package, title: 'Raw Material', desc: 'API-grade steel, SS316, and exotic alloys sourced from certified global suppliers with mill certificates.' },
  { icon: Cpu, title: 'CNC Machining', desc: '5-axis precision CNC centers with tolerances down to ±0.01mm for body, bore, and seat profiles.' },
  { icon: Wrench, title: 'Assembly', desc: 'Controlled assembly rooms with torque-managed tools, calibrated gauges, and trained technicians.' },
  { icon: FlaskConical, title: 'Testing', desc: 'Hydrostatic shell, seat, and pneumatic low-pressure tests per API 598 and BS EN 12266 standards.' },
  { icon: ClipboardCheck, title: 'Quality Inspection', desc: 'Dimensional reports, PMI testing, radiography, hardness checks — full documentation package.' },
  { icon: Box, title: 'Packaging', desc: 'Custom wooden crates with nitrogen purging, moisture absorbers, and end-cap protection for export.' },
  { icon: Globe, title: 'Global Delivery', desc: 'Logistics partners in 20+ countries ensuring timely delivery to any project site worldwide.' },
]

export default function Manufacturing() {
  const ref = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState<number | null>(null)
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
    <section className="py-24" style={{ background: '#F5F8FC' }} ref={ref}>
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
            Manufacturing Process
          </div>
          <h2
            className="font-extrabold mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)', color: '#1A1F36' }}
          >
            From Raw Steel to Global Delivery
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
          >
            A rigorous 7-step manufacturing process that guarantees every valve leaves our facility
            with zero defects and full traceability documentation.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Animated connecting line */}
            <div
              className="absolute top-10 left-0 right-0 h-0.5 transition-all duration-1500"
              style={{
                background: 'linear-gradient(90deg, #0057D9, #00C2FF, #0057D9)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'scaleX(1)' : 'scaleX(0)',
                transformOrigin: 'left',
                transitionDuration: '1.5s',
              }}
            />

            <div className="grid grid-cols-7 gap-2">
              {steps.map((step, i) => {
                const Icon = step.icon
                const isActive = activeStep === i
                return (
                  <div
                    key={step.title}
                    className="flex flex-col items-center text-center cursor-pointer group"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? 'translateY(0)' : 'translateY(20px)',
                      transition: `all 0.6s ease-out ${i * 120}ms`,
                    }}
                    onMouseEnter={() => setActiveStep(i)}
                    onMouseLeave={() => setActiveStep(null)}
                  >
                    {/* Step circle */}
                    <div
                      className="relative w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300"
                      style={{
                        background: isActive
                          ? 'linear-gradient(135deg, #0057D9, #00C2FF)'
                          : '#fff',
                        border: `2px solid ${isActive ? '#0057D9' : 'rgba(0,87,217,0.15)'}`,
                        boxShadow: isActive ? '0 12px 32px rgba(0,87,217,0.3)' : '0 4px 12px rgba(0,87,217,0.06)',
                        transform: isActive ? 'scale(1.1) translateY(-4px)' : 'scale(1)',
                      }}
                    >
                      <Icon size={24} color={isActive ? '#fff' : '#0057D9'} />
                      {/* Step number */}
                      <div
                        className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-white"
                        style={{
                          background: '#FF7A00',
                          fontSize: 10,
                          fontWeight: 700,
                          fontFamily: 'var(--font-display)',
                        }}
                      >
                        {i + 1}
                      </div>
                    </div>

                    <h4
                      className="font-bold text-xs mb-2 transition-colors duration-200"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: isActive ? '#0057D9' : '#1A1F36',
                      }}
                    >
                      {step.title}
                    </h4>
                    <p
                      className="text-xs leading-relaxed"
                      style={{
                        color: '#5F6B7A',
                        fontFamily: 'var(--font-body)',
                        maxHeight: isActive ? 80 : 48,
                        overflow: 'hidden',
                        transition: 'max-height 0.3s ease',
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className="flex gap-4 p-4 rounded-xl bg-white"
                style={{ border: '1px solid rgba(0,87,217,0.08)' }}
              >
                <div className="flex flex-col items-center">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #0057D9, #00C2FF)' }}
                  >
                    <Icon size={20} color="#fff" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-0.5 flex-1 mt-2" style={{ background: 'rgba(0,87,217,0.15)', minHeight: 20 }} />
                  )}
                </div>
                <div className="pt-1">
                  <h4
                    className="font-bold text-sm mb-1"
                    style={{ fontFamily: 'var(--font-display)', color: '#1A1F36' }}
                  >
                    {step.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: '#5F6B7A' }}>
                    {step.desc}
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
