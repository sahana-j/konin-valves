import { useEffect, useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import valveImg from "../imports/Valve.png";

export default function Hero() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll("path");
    paths?.forEach((path, i) => {
      const len = path.getTotalLength?.() ?? 800;
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      path.style.animation = `flow ${3 + i * 0.5}s ease-in-out ${i * 0.3}s infinite alternate`;
    });
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0D2B6B 0%, #0057D9 50%, #0A3A7A 100%)",
      }}
    >
      {/* Background photo overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url(https://plus.unsplash.com/premium_photo-1661944951930-64b85583d660?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "luminosity",
        }}
      />

      {/* Animated pipeline lines SVG */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full opacity-15"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 200 Q200 200 300 300 T600 300 T900 400 T1440 350" stroke="#00C2FF" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M0 400 Q300 380 500 500 T900 480 T1440 550" stroke="#00C2FF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M0 600 Q200 580 400 650 T800 630 T1440 700" stroke="rgba(0,194,255,0.5)" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M200 0 Q250 200 200 400 T250 800" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M700 0 Q720 300 700 600 T720 900" stroke="rgba(255,255,255,0.1)" strokeWidth="1" fill="none" strokeLinecap="round" />
        <circle cx="300" cy="300" r="6" fill="#00C2FF" opacity="0.8" />
        <circle cx="600" cy="300" r="4" fill="#00C2FF" opacity="0.6" />
        <circle cx="900" cy="400" r="5" fill="#00C2FF" opacity="0.7" />
        <circle cx="500" cy="500" r="3" fill="rgba(255,255,255,0.5)" opacity="0.8" />
      </svg>

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 80% 50%, rgba(0,194,255,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <div style={{ animation: "fadeUp 0.8s ease-out forwards" }}>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 tracking-widest uppercase"
              style={{
                background: "rgba(0,194,255,0.15)",
                border: "1px solid rgba(0,194,255,0.3)",
                color: "#00C2FF",
                fontFamily: "var(--font-display)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "#00C2FF",
                  animation: "pulse 2s ease-in-out infinite",
                }}
              />
              Precision Industrial Valves
            </div>

            <h1
              className="font-extrabold text-white leading-[1.05] mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(44px, 6vw, 72px)",
              }}
            >
              Engineering Flow.{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #00C2FF, #7DD3FC)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Powering
              </span>{" "}
              Industry.
            </h1>

            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{
                color: "rgba(255,255,255,0.72)",
                fontFamily: "var(--font-body)",
              }}
            >
              Precision-engineered industrial valves and automation solutions
              built for safety, reliability, and mission-critical performance
              across global industries.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #FF7A00, #FF9A40)",
                  fontFamily: "var(--font-display)",
                  boxShadow: "0 6px 24px rgba(255,122,0,0.45)",
                }}
              >
                Request a Quote
                <ArrowRight size={16} />
              </a>
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: "#fff",
                  fontFamily: "var(--font-display)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Play size={14} className="fill-white" />
                Explore Products
              </a>
            </div>

            {/* Mini certifications */}
            <div className="flex items-center gap-3 mt-12 flex-wrap">
              <span
                className="text-xs font-medium tracking-widest"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                CERTIFIED
              </span>
              {["API", "ISO", "CE", "BIS"].map((cert) => (
                <span
                  key={cert}
                  className="px-3 py-1 rounded text-xs font-bold"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.7)",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Real Valve product image */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Ambient glow behind valve */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                width: 320,
                height: 320,
                background: "radial-gradient(circle, rgba(0,194,255,0.18) 0%, transparent 70%)",
                filter: "blur(40px)",
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />

            {/* Shadow beneath valve */}
            <div
              className="absolute pointer-events-none"
              style={{
                bottom: 32,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 260,
                height: 28,
                background: 'rgba(0,0,0,0.25)',
                borderRadius: '50%',
                filter: 'blur(16px)',
              }}
            />

            {/* Valve image — floating + hover glow/rotate */}
            <img
              src={valveImg}
              alt="Konin industrial valve — precision engineered"
              className="animate-float relative"
              style={{
                width: 420,
                height: 420,
                objectFit: "contain",
                filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.35))",
                transition: "transform 0.45s cubic-bezier(0.34,1.56,0.64,1), filter 0.45s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLImageElement
                el.style.transform = "rotate(4deg) scale(1.06)"
                el.style.filter = "drop-shadow(0 24px 48px rgba(0,0,0,0.35)) drop-shadow(0 0 32px rgba(0,194,255,0.5))"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLImageElement
                el.style.transform = ""
                el.style.filter = "drop-shadow(0 24px 48px rgba(0,0,0,0.35))"
              }}
            />

            {/* Floating spec badges */}
            <div
              className="absolute top-8 right-4 px-4 py-3 rounded-xl text-xs font-semibold"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(12px)",
                color: "#fff",
                fontFamily: "var(--font-display)",
              }}
            >
              <div style={{ color: "#00C2FF" }}>PN 10–100</div>
              <div className="opacity-70">Pressure Rating</div>
            </div>
            <div
              className="absolute bottom-16 left-2 px-4 py-3 rounded-xl text-xs font-semibold"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(12px)",
                color: "#fff",
                fontFamily: "var(--font-display)",
              }}
            >
              <div style={{ color: "#00C2FF" }}>SS316 / CF8M</div>
              <div className="opacity-70">Materials</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0 80 L0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
