import { ArrowRight, Phone, Mail } from 'lucide-react'

export default function CTABanner() {
  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0057D9 0%, #0D2B6B 50%, #001A4D 100%)',
      }}
    >
      {/* Animated background elements */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: '#00C2FF', filter: 'blur(80px)' }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: '#FF7A00', filter: 'blur(100px)' }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-widest uppercase"
              style={{
                background: 'rgba(255,122,0,0.2)',
                border: '1px solid rgba(255,122,0,0.3)',
                color: '#FF7A00',
                fontFamily: 'var(--font-display)',
              }}
            >
              Get In Touch
            </div>
            <h2
              className="font-extrabold text-white mb-4"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,54px)', lineHeight: 1.1 }}
            >
              Ready to Optimize Your{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #00C2FF, #7DD3FC)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Flow Systems?
              </span>
            </h2>
            <p
              className="text-lg mb-8 leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.68)', fontFamily: 'var(--font-body)' }}
            >
              Our engineers are ready to help you select the right valve solution for your
              application. Get technical support, pricing, and delivery schedules in 24 hours.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="mailto:sales@koninvalve.com"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #FF7A00, #FF9A40)',
                  fontFamily: 'var(--font-display)',
                  boxShadow: '0 6px 24px rgba(255,122,0,0.45)',
                }}
              >
                Talk to Our Experts
                <ArrowRight size={16} />
              </a>
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold transition-all duration-300 hover:bg-white/20"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#fff',
                  fontFamily: 'var(--font-display)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                Browse Products
              </a>
            </div>
          </div>

          {/* Contact info cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: Phone,
                label: 'Sales & Technical',
                value: '+91 265 298 5000',
                sub: 'Mon–Sat 9:00 AM – 6:00 PM IST',
                color: '#00C2FF',
              },
              {
                icon: Mail,
                label: 'Email Us',
                value: 'sales@koninvalve.com',
                sub: 'Response within 24 business hours',
                color: '#FF7A00',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-5 p-5 rounded-2xl"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}
                  >
                    <Icon size={20} color={item.color} />
                  </div>
                  <div>
                    <div className="text-xs font-medium mb-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      {item.label}
                    </div>
                    <div
                      className="font-bold text-white text-sm"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.value}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
                      {item.sub}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
