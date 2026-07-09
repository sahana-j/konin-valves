import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 20, suffix: '+', label: 'Years of Engineering', color: '#0057D9' },
  { value: 500, suffix: '+', label: 'Industrial Clients', color: '#00C2FF' },
  { value: 20, suffix: '+', label: 'Countries Served', color: '#0057D9' },
  { value: 100, suffix: '%', label: 'Pressure Tested', color: '#FF7A00' },
  { value: 12, suffix: '+', label: 'Quality Tests', color: '#0057D9' },
]

function useCountUp(target: number, duration = 1800, active: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration, active])
  return count
}

function StatItem({ value, suffix, label, color, active }: (typeof stats)[0] & { active: boolean }) {
  const count = useCountUp(value, 1600, active)
  return (
    <div className="flex flex-col items-center text-center px-6">
      <div
        className="text-4xl font-extrabold mb-1 tabular-nums"
        style={{ fontFamily: 'var(--font-display)', color }}
      >
        {count}{suffix}
      </div>
      <div
        className="text-sm font-medium"
        style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
      >
        {label}
      </div>
    </div>
  )
}

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="py-12 border-b"
      style={{ background: '#fff', borderColor: 'rgba(0,87,217,0.07)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} active={active} />
          ))}
        </div>

        {/* Certification logos */}
        <div className="flex items-center justify-center gap-6 mt-10 pt-8 border-t flex-wrap" style={{ borderColor: 'rgba(0,87,217,0.07)' }}>
          <span className="text-xs font-medium tracking-widest uppercase" style={{ color: '#5F6B7A' }}>Certifications</span>
          {['API', 'ISO 9001', 'CE', 'BIS', 'TÜV'].map((cert) => (
            <span
              key={cert}
              className="px-5 py-2 rounded-lg text-xs font-bold tracking-wider"
              style={{
                background: '#F5F8FC',
                border: '1px solid rgba(0,87,217,0.12)',
                color: '#0057D9',
                fontFamily: 'var(--font-display)',
              }}
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
