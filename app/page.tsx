// app/page.tsx
import Link from "next/link";

const projects = [
  {
    title: "Landing + Identidad",
    tag: "Brand / Web",
    desc: "Sitio corporativo con estética premium, animaciones sutiles y performance alto.",
  },
  {
    title: "Dashboard Operativo",
    tag: "Full‑stack",
    desc: "Panel de control con roles, auditoría, métricas y diseño consistente.",
  },
  {
    title: "E‑commerce Modular",
    tag: "Commerce",
    desc: "Catálogo, pagos y backoffice con componentes reutilizables y escalables.",
  },
];

const services = [
  { title: "Web apps", desc: "Next.js, React, TypeScript, SSR/ISR, APIs." },
  { title: "UI/UX", desc: "Sistemas de diseño, motion sutil, interfaces claras." },
  { title: "Backend", desc: "Auth, bases de datos, integraciones y despliegue." },
  { title: "Branding tech", desc: "Identidad moderna para productos digitales." },
];

export default function Page() {
  return (
    <main className="min-h-dvh bg-[#07080B] text-zinc-100 selection:bg-white/20">
      {/* Background */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        {/* Diagonal gradients (look premium/dark) */}
        <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_25%_25%,rgba(255,255,255,0.08),transparent_60%),radial-gradient(700px_450px_at_75%_70%,rgba(255,255,255,0.05),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_35%,rgba(255,255,255,0.03))] opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.65)_100%)]" />
        {/* Soft noise */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-soft-light [background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22200%22 height=%22200%22 filter=%22url(%23n)%22 opacity=%220.35%22/%3E%3C/svg%3E')]" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 backdrop-blur">
            <span className="text-sm font-semibold tracking-[0.35em] pl-[0.15em]">
              AC
            </span>
          </div>
          <div className="leading-tight">
            <p className="text-xs tracking-[0.35em] text-white/70">AC SOFTWARE LABS</p>
            <p className="text-[11px] text-white/45">Creative • Strategic • Engineering</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <a className="text-sm text-white/70 hover:text-white" href="#servicios">
            Servicios
          </a>
          <a className="text-sm text-white/70 hover:text-white" href="#proyectos">
            Proyectos
          </a>
          <a className="text-sm text-white/70 hover:text-white" href="#contacto">
            Contacto
          </a>
          <Link
            href="#contacto"
            className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85 backdrop-blur hover:bg-white/10"
          >
            Agendar llamada
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-10 pb-12 md:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div>
            <p className="text-xs tracking-[0.45em] text-white/55">
              STRATEGIC PROPOSAL • 2025
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              AC Software Labs
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Construcción de productos digitales con una estética sobria y moderna,
              enfocada en performance, claridad visual y resultados medibles.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#proyectos"
                className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
              >
                Ver portafolio
              </Link>
              <Link
                href="#contacto"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/85 backdrop-blur hover:bg-white/10"
              >
                Cotizar proyecto
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl">
              {[
                { k: "Entrega", v: "Rápida" },
                { k: "Stack", v: "Moderno" },
                { k: "Calidad", v: "Premium" },
              ].map((it) => (
                <div
                  key={it.k}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                >
                  <p className="text-[11px] tracking-[0.35em] text-white/55">{it.k}</p>
                  <p className="mt-2 text-lg font-medium">{it.v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right card: big monogram vibe */}
          <div className="relative">
            <div className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(600px_300px_at_50%_30%,rgba(255,255,255,0.10),transparent_60%)] blur-xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur">
              <div className="p-6">
                <p className="text-xs tracking-[0.45em] text-white/55">CREATIVE</p>

                <div className="mt-6 grid place-items-center rounded-3xl border border-white/10 bg-black/30 p-8">
                  <div className="relative">
                    <div className="text-[120px] font-semibold leading-none tracking-tight text-white/90 md:text-[140px]">
                      AC
                    </div>
                    {/* subtle “code braces” vibe */}
                    <div className="absolute -left-10 top-5 text-5xl text-white/25">{`{`}</div>
                    <div className="absolute -right-10 top-5 text-5xl text-white/25">{`}`}</div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm text-white/65">Diseño + Ingeniería</p>
                  <span className="text-xs tracking-[0.45em] text-white/45">ACSOFTWARE</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-6 py-4">
                <p className="text-xs text-white/55">Disponible para nuevos proyectos</p>
                <span className="h-2 w-2 rounded-full bg-white/70 shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold">Servicios</h2>
            <p className="mt-2 text-white/65">
              Componentes sólidos, estética consistente y ejecución rápida.
            </p>
          </div>
          <div className="hidden md:block text-xs tracking-[0.45em] text-white/45">
            AC SOFTWARE LABS
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur hover:bg-white/[0.07] transition"
            >
              <p className="text-xs tracking-[0.45em] text-white/55">CAPABILITY</p>
              <h3 className="mt-3 text-lg font-medium">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="proyectos" className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold">Portafolio</h2>
            <p className="mt-2 text-white/65">
              Ejemplos de entregables típicos (ajustables a tu caso real).
            </p>
          </div>
          <a
            href="#contacto"
            className="text-sm text-white/70 hover:text-white"
          >
            Solicitar casos → 
          </a>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/[0.07]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs tracking-[0.45em] text-white/55">{p.tag}</p>
                <span className="text-xs text-white/45 group-hover:text-white/70">
                  Ver →
                </span>
              </div>
              <h3 className="mt-3 text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{p.desc}</p>

              <div className="mt-5 h-px w-full bg-white/10" />

              <ul className="mt-4 space-y-2 text-sm text-white/65">
                <li>• UI premium y consistente</li>
                <li>• Componentes reutilizables</li>
                <li>• Optimización de performance</li>
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold">Contacto</h2>
          <p className="mt-2 max-w-2xl text-white/65">
            Enviar una breve descripción del proyecto (objetivo, deadline, presupuesto aproximado)
            y el stack deseado.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-zinc-200"
              href="mailto:hello@acsoftware.dev?subject=Nuevo%20proyecto%20-%20AC%20Software%20Labs"
            >
              Enviar email
            </a>
            <Link
              className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/85 backdrop-blur hover:bg-white/10"
              href="#"
            >
              Descargar PDF
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-10 pt-4">
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs tracking-[0.35em] text-white/45">
            AC SOFTWARE LABS
          </p>
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} • Building premium software
          </p>
        </div>
      </footer>
    </main>
  );
}
