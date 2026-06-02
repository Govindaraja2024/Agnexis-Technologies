"use client";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; pulse: number;
    }[] = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const gridLines: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = [];
    const cols = 12, rows = 8;
    for (let i = 0; i <= cols; i++) {
      gridLines.push({ x1: (i / cols) * width, y1: 0, x2: (i / cols) * width, y2: height, opacity: 0.04 });
    }
    for (let j = 0; j <= rows; j++) {
      gridLines.push({ x1: 0, y1: (j / rows) * height, x2: width, y2: (j / rows) * height, opacity: 0.04 });
    }

    let t = 0;
    const draw = () => {
      t += 0.005;
      ctx.clearRect(0, 0, width, height);

      // Grid
      gridLines.forEach((l) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(251,146,60,${l.opacity})`;
        ctx.lineWidth = 1;
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.stroke();
      });

      // Particles + connections
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.02;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const pulsed = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(251,146,60,${pulsed})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(251,146,60,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      });

      // Orb glow
      const cx = width * 0.5 + Math.sin(t) * 40;
      const cy = height * 0.45 + Math.cos(t * 0.7) * 20;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 350);
      grad.addColorStop(0, "rgba(251,146,60,0.07)");
      grad.addColorStop(0.5, "rgba(234,88,12,0.03)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      animationId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-zinc-950 pt-20">
      {/* Animated canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 40%, transparent 30%, rgba(9,9,11,0.85) 100%)",
          zIndex: 1,
        }}
      />

      {/* Horizontal accent line */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: "50%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(251,146,60,0.15) 30%, rgba(251,146,60,0.15) 70%, transparent)",
          zIndex: 2,
        }}
      />

      {/* Main content */}
      <div
        className="relative w-full max-w-7xl mx-auto px-6 pt-16 pb-32 text-center"
        style={{ zIndex: 10 }}
      >
        {/* Eyebrow badge */}
        <div
          className={`inline-flex items-center gap-3 mb-8 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          style={{ transitionDelay: "100ms" }}
        >
          <div className="h-px w-8 bg-orange-400/60" />
          <span
            className="text-orange-400 text-xs font-semibold tracking-[0.3em] uppercase"
            style={{ fontFamily: "'DM Mono', 'Fira Mono', monospace" }}
          >
            Next-Generation Digital Engineering
          </span>
          <div className="h-px w-8 bg-orange-400/60" />
        </div>

        {/* Headline */}
        <h1
          className={`font-black leading-none tracking-tighter mb-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{
            fontFamily: "'Syne', 'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 9vw, 8rem)",
            transitionDelay: "200ms",
          }}
        >
          <span className="block text-white">Engineering</span>
          <span className="block relative">
            <span
              style={{
                background: "linear-gradient(100deg, #fb923c 0%, #f97316 40%, #fbbf24 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Intelligent
            </span>
          </span>
          <span className="block text-white">Digital Growth</span>
        </h1>

        {/* Subheadline */}
        <p
          className={`max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-14 leading-relaxed transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "350ms", fontFamily: "'DM Sans', sans-serif" }}
        >
          We fuse{" "}
          <span className="text-white font-medium border-b border-orange-500/40">AI</span>,{" "}
          <span className="text-white font-medium border-b border-orange-500/40">Cloud</span>, and{" "}
          <span className="text-white font-medium border-b border-orange-500/40">Software Engineering</span>{" "}
          to build intelligent platforms that scale with ambition.
        </p>

        {/* CTA buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "500ms" }}
        >
          <a
            href="/contact"
            className="group relative overflow-hidden px-10 py-4 rounded-full text-base font-semibold text-white transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #ea580c, #f97316)",
              boxShadow: "0 0 30px rgba(249,115,22,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
            }}
          >
            <span className="relative z-10 tracking-wide">Start Your Project</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, #f97316, #fbbf24)" }}
            />
          </a>

          <a
            href="#services"
            className="group flex items-center gap-2 px-10 py-4 rounded-full text-base font-semibold text-zinc-300 hover:text-white transition-all duration-300"
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(12px)",
            }}
          >
            <span className="tracking-wide">Explore Services</span>
            <svg
              className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Stats row */}
        <div
          className={`grid grid-cols-3 gap-0 max-w-2xl mx-auto mb-16 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ transitionDelay: "650ms" }}
        >
          {[
            { value: "150+", label: "Projects Shipped" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "40+", label: "Engineers" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center px-4 py-2"
              style={{
                borderRight: i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
              }}
            >
              <span
                className="text-3xl md:text-4xl font-black text-white leading-none mb-1"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  background: "linear-gradient(135deg, #fb923c, #fbbf24)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </span>
              <span
                className="text-xs text-zinc-500 tracking-widest uppercase"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div
          className={`transition-all duration-700 ${mounted ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "800ms" }}
        >
          <p
            className="text-zinc-600 text-xs tracking-[0.25em] uppercase mb-4"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Trusted by forward-thinking organizations
          </p>
          <div className="flex items-center justify-center gap-10 opacity-30 hover:opacity-50 transition-opacity duration-500">
            {["AWS", "Azure", "Google Cloud", "Vercel", "Stripe"].map((name) => (
              <span
                key={name}
                className="text-zinc-300 text-sm font-semibold tracking-widest"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-24 left-6 w-16 h-16 pointer-events-none" style={{ zIndex: 3 }}>
        <div className="absolute top-0 left-0 w-full h-px bg-orange-500/30" />
        <div className="absolute top-0 left-0 h-full w-px bg-orange-500/30" />
      </div>
      <div className="absolute top-24 right-6 w-16 h-16 pointer-events-none" style={{ zIndex: 3 }}>
        <div className="absolute top-0 right-0 w-full h-px bg-orange-500/30" />
        <div className="absolute top-0 right-0 h-full w-px bg-orange-500/30" />
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3"
        style={{ zIndex: 10 }}
      >
        <span
          className="text-zinc-600 text-xs tracking-[0.2em]"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          SCROLL
        </span>
        <div className="relative w-px h-14 overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-b from-orange-500/60 to-transparent"
            style={{
              animation: "scrollDrop 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500&family=DM+Mono:wght@400;500&display=swap');
        
        @keyframes scrollDrop {
          0% { transform: translateY(-100%); opacity: 1; }
          100% { transform: translateY(200%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}