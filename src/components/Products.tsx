import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import ballValveImg from '../imports/ball-valve.jpg'
import butterflyValveImg from '../imports/butterfly-valve.jpg'
import gateValveImg from '../imports/gate-valve.jpg'
import checkValveImg from '../imports/check-valve.jpg'
import knifeGateImg from '../imports/knife-edge-gate-valve.jpg'
import needleValveImg from '../imports/needle-valve.jpg'
import controlValveImg from '../imports/control-valve.jpg'

const products = [
  {
    name: 'Ball Valves',
    img: ballValveImg,
    desc: 'Full-bore and reduced-bore designs in SS316, carbon steel, and exotic alloys. Rated PN10–PN100 for on/off isolation and minimal flow resistance.',
  },
  {
    name: 'Butterfly Valves',
    img: butterflyValveImg,
    desc: 'Wafer, lug, and double-flanged types for high-flow, low-pressure-drop service in water, HVAC, and process piping applications.',
  },
  {
    name: 'Gate Valves',
    img: gateValveImg,
    desc: 'Full-opening wedge gate valves for on/off isolation in high-pressure pipelines. Available in forged and cast steel to ASME B16.34.',
  },
  {
    name: 'Check Valves',
    img: checkValveImg,
    desc: 'Swing, lift, and dual-plate designs preventing backflow in critical process systems. Suitable for steam, gas, oil, and water service.',
  },
  {
    name: 'Knife Gate Valves',
    img: knifeGateImg,
    desc: 'Sharp-edged gate design for slurry, pulp, and viscous media. Ideal for paper, mining, wastewater, and bulk solids applications.',
  },
  {
    name: 'High Pressure Needle Valves',
    img: needleValveImg,
    desc: 'Fine metering control for low-flow instrumentation and hydraulic applications. Available in SS316 and alloy steel for high-pressure service.',
  },
  {
    name: 'Control Valves',
    img: controlValveImg,
    desc: 'Globe and angle-style control valves with pneumatic/electric actuators for precise flow modulation in process automation systems.',
  },
]

const VISIBLE = 4

export default function Products() {
  const ref = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const maxIndex = products.length - VISIBLE

  const prev = () => setCurrent((c) => Math.max(0, c - 1))
  const next = () => setCurrent((c) => Math.min(maxIndex, c + 1))

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.fade-in-section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="products" className="py-24" style={{ background: '#fff' }} ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 fade-in-section">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
            style={{
              background: 'rgba(0,87,217,0.06)',
              border: '1px solid rgba(0,87,217,0.12)',
              color: '#0057D9',
              fontFamily: 'var(--font-display)',
            }}
          >
            Product Portfolio
          </div>
          <h2
            className="font-extrabold mb-4"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)', color: '#1A1F36' }}
          >
            Industrial Valve Solutions
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
          >
            From standard isolation valves to complex automated systems — engineered for every
            pressure class, material requirement, and industry application.
          </p>
        </div>

        {/* Carousel */}
        <div className="fade-in-section">
          {/* Track wrapper */}
          <div className="overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${current} * (100% / ${VISIBLE} + 20px / ${VISIBLE})))`,
              }}
            >
              {products.map((p, i) => (
                <div
                  key={p.name}
                  className="flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300"
                  style={{
                    width: `calc(${100 / VISIBLE}% - ${(VISIBLE - 1) * 20 / VISIBLE}px)`,
                    border: `1.5px solid ${hovered === i ? '#0057D9' : 'rgba(0,87,217,0.08)'}`,
                    boxShadow: hovered === i
                      ? '0 20px 48px rgba(0,87,217,0.14)'
                      : '0 4px 16px rgba(0,87,217,0.05)',
                    transform: hovered === i ? 'translateY(-6px)' : 'translateY(0)',
                    background: '#fff',
                  }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Image area */}
                  <div
                    className="relative overflow-hidden"
                    style={{ height: 220, background: '#F5F8FC' }}
                  >
                    <img
                      src={p.img}
                      alt={p.name}
                      className="w-full h-full object-contain transition-transform duration-500"
                      style={{
                        padding: 20,
                        transform: hovered === i ? 'scale(1.07)' : 'scale(1)',
                      }}
                    />
                    {/* Royal blue accent line on hover */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300"
                      style={{
                        background: 'linear-gradient(90deg, #0057D9, #00C2FF)',
                        opacity: hovered === i ? 1 : 0,
                        transform: hovered === i ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left',
                      }}
                    />
                  </div>

                  {/* Card content */}
                  <div className="p-5">
                    <h3
                      className="font-bold text-base mb-2"
                      style={{ fontFamily: 'var(--font-display)', color: '#1A1F36' }}
                    >
                      {p.name}
                    </h3>
                    <p
                      className="text-xs leading-relaxed mb-5"
                      style={{ color: '#5F6B7A', fontFamily: 'var(--font-body)' }}
                    >
                      {p.desc}
                    </p>
                    <div
                      className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200"
                      style={{
                        color: hovered === i ? '#0057D9' : '#5F6B7A',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Learn More
                      <ArrowRight
                        size={14}
                        style={{
                          transform: hovered === i ? 'translateX(4px)' : 'translateX(0)',
                          transition: 'transform 0.2s',
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls row */}
          <div className="flex items-center justify-between mt-8">
            {/* Pagination dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    background: i === current ? '#0057D9' : 'rgba(0,87,217,0.18)',
                  }}
                />
              ))}
            </div>

            {/* Arrow buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                disabled={current === 0}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: '#fff',
                  border: '1.5px solid rgba(0,87,217,0.15)',
                  boxShadow: '0 4px 12px rgba(0,87,217,0.08)',
                  color: '#0057D9',
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                disabled={current === maxIndex}
                className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #0057D9, #0D2B6B)',
                  boxShadow: '0 4px 16px rgba(0,87,217,0.3)',
                  color: '#fff',
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 fade-in-section">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            style={{
              background: 'linear-gradient(135deg, #0057D9, #0D2B6B)',
              fontFamily: 'var(--font-display)',
              boxShadow: '0 6px 20px rgba(0,87,217,0.3)',
            }}
          >
            View Full Catalog
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
