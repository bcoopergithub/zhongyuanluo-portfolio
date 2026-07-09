const credentials = [
  {
    title: "Licensed REALTOR",
    license: "DRE #02245025",
    description:
      "Expert market knowledge, pricing strategy, and negotiation skills to secure the best outcome for every client.",
    bgColor: "bg-cream",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
      </svg>
    ),
  },
  {
    title: "Licensed Architect",
    license: "#C-42119",
    description:
      "A rare architectural eye for spatial potential — spotting ADU opportunities, renovation possibilities, and hidden value before anyone else does.",
    bgColor: "bg-cream",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: "Licensed Contractor",
    license: "#1154692",
    description:
      "Real, accurate cost estimates for repairs and upgrades — backed by contractor-grade knowledge and trusted trade relationships.",
    bgColor: "bg-cream",
    icon: (
      <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function ValueProp() {
  return (
    <section className="bg-white py-20 lg:py-28" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-gold" aria-hidden="true" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                Your Advantage
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-onyx mb-6 leading-tight">
              We&apos;re With You{" "}
              <span className="text-gold">Every Step</span> of the Way
            </h2>
            <p className="text-pebble text-base lg:text-lg leading-relaxed mb-6">
              What sets Zhongyuan apart? He&apos;s not just your REALTOR — he&apos;s also a
              licensed Architect and Contractor. That means he can see beyond the
              listing price to assess renovation costs, ADU potential, and true
              property value in ways most agents simply cannot.
            </p>
            <p className="text-pebble text-base leading-relaxed mb-10">
              From your first consultation all the way through closing and beyond,
              Zhongyuan provides personalized service, expert guidance, and free
              concierge services that take the stress out of every transaction.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-gold font-semibold text-sm tracking-wide group"
            >
              Why Choose Zhongyuan
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          {/* Right: Credential Cards */}
          <div className="flex flex-col gap-4">
            {credentials.map((cred) => (
              <div
                key={cred.title}
                className="flex gap-5 p-6 rounded-xl border border-ivory hover:border-gold/40 hover:shadow-md transition-all duration-300 bg-cream group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center transition-colors duration-200">
                  {cred.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <h3 className="font-serif font-bold text-onyx text-lg leading-none">
                      {cred.title}
                    </h3>
                    <span className="text-xs text-pebble bg-ivory px-2 py-0.5 rounded font-mono flex-shrink-0">
                      {cred.license}
                    </span>
                  </div>
                  <p className="text-pebble text-sm leading-relaxed">{cred.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
