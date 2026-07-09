import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(150deg, #1a1208 0%, #2a1a0e 30%, #1a1a1a 65%, #0d0d0d 100%)",
        }}
        aria-hidden="true"
      />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #C9A84C 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(201,168,76,0.25) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Gold top accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 border border-gold/40 bg-gold/10 text-gold text-xs font-semibold tracking-widest uppercase px-5 py-2 rounded-full mb-10">
          <span className="w-1.5 h-1.5 bg-gold rounded-full" aria-hidden="true" />
          WeTrust Realty · Greater Los Angeles
          <span className="w-1.5 h-1.5 bg-gold rounded-full" aria-hidden="true" />
        </div>

        {/* H1 */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4.5rem] font-bold text-white leading-[1.1] mb-7">
          How Can I Simplify
          <br />
          Your{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #E8D090 50%, #C9A84C 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Real Estate Journey?
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-white/65 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          Your trusted REALTOR, Architect &amp; Contractor in the Greater LA and
          San Gabriel Valley area — with free concierge services from day one.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="#"
            className="inline-flex items-center justify-center gap-2.5 bg-gold text-white font-semibold text-base px-8 py-4 rounded hover:bg-gold-warm transition-colors duration-200 shadow-lg"
          >
            <HomeIcon className="w-5 h-5" />
            Buying a Home
          </Link>
          <Link
            href="#"
            className="inline-flex items-center justify-center gap-2.5 bg-white/10 border border-white/25 text-white font-semibold text-base px-8 py-4 rounded hover:bg-white/18 transition-colors duration-200 backdrop-blur-sm"
          >
            <DollarIcon className="w-5 h-5" />
            Selling a Home
          </Link>
        </div>

        {/* Stats bar */}
        <div className="border-t border-white/10 pt-10 grid grid-cols-3 gap-4 max-w-xl mx-auto">
          {[
            { value: "3×", label: "Professional Licenses" },
            { value: "10+", label: "Years of Experience" },
            { value: "Free", label: "Concierge Services" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-3xl sm:text-4xl font-bold text-gold mb-1.5">
                {stat.value}
              </div>
              <div className="text-white/40 text-[11px] tracking-widest uppercase leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25"
        aria-hidden="true"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <svg
          className="w-4 h-4 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );
}

function DollarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
