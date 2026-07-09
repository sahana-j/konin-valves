import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react'

const SocialIcons = [
  {
    label: 'LinkedIn',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    label: 'X / Twitter',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.734l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    label: 'YouTube',
    path: 'M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
]

const products = [
  'Ball Valves', 'Butterfly Valves', 'Gate Valves', 'Globe Valves',
  'Check Valves', 'Needle Valves', 'Pressure Reducing Valves', 'Automated Valves',
]

const industries = [
  'Oil & Gas', 'Chemical Processing', 'Power Plants', 'Water Treatment',
  'Steel Industry', 'Marine', 'Paper & Pulp', 'Food Processing',
]


export default function Footer() {
  return (
    <footer style={{ background: '#0D1A2E' }}>
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #0057D9, #00C2FF)' }}
              >
                KV
              </div>
              <div>
                <div
                  className="font-bold text-lg leading-tight text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  KONIN
                </div>
                <div
                  className="text-xs font-medium tracking-widest"
                  style={{ color: 'rgba(255,255,255,0.4)' }}
                >
                  VALVES
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)' }}
            >
              Precision-engineered industrial valves manufactured to global standards. Trusted by
              500+ clients across 20+ countries for mission-critical applications.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              {SocialIcons.map((s, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(0,87,217,0.3)'
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.07)'
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="rgba(255,255,255,0.55)">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4
              className="text-white font-bold text-sm mb-5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Products
            </h4>
            <ul className="space-y-2.5">
              {products.map((item) => (
                <li key={item}>
                  <a
                    href="#products"
                    className="text-sm transition-colors duration-200 hover:text-white flex items-center gap-1.5 group"
                    style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)' }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 group-hover:bg-konin-cyan transition-colors"
                      style={{ background: 'rgba(255,255,255,0.2)' }}
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4
              className="text-white font-bold text-sm mb-5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Industries
            </h4>
            <ul className="space-y-2.5">
              {industries.map((item) => (
                <li key={item}>
                  <a
                    href="#industries"
                    className="text-sm transition-colors duration-200 hover:text-white flex items-center gap-1.5 group"
                    style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'var(--font-body)' }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: 'rgba(255,255,255,0.2)' }}
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4
              className="text-white font-bold text-sm mb-5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Contact
            </h4>
            <div className="space-y-3 mb-6">
              {[
                { icon: MapPin, text: 'Vadodara, Gujarat, India — 390 010' },
                { icon: Phone, text: '+91 265 298 5000' },
                { icon: Mail, text: 'sales@koninvalve.com' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.text} className="flex items-start gap-3">
                    <Icon size={14} color="#0057D9" className="mt-0.5 flex-shrink-0" />
                    <span
                      className="text-xs leading-relaxed"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                    >
                      {item.text}
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Newsletter */}
            <div>
              <div
                className="text-xs font-semibold mb-2 uppercase tracking-wider"
                style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-display)' }}
              >
                Stay Updated
              </div>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2 rounded-lg text-xs bg-white/8 border border-white/10 text-white placeholder-white/30 outline-none focus:border-konin-blue transition-colors"
                  style={{ background: 'rgba(255,255,255,0.07)', fontFamily: 'var(--font-body)' }}
                />
                <button
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #0057D9, #00C2FF)' }}
                >
                  <ArrowRight size={14} color="#fff" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)' }}
          >
            © 2024 Konin Valves. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Quality Policy'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs transition-colors duration-200 hover:text-white"
                style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-body)' }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
