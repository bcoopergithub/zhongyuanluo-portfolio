type Area = {
  name: string;
  from: string;
  to: string;
};

const areas: Area[] = [
  { name: "Arcadia", from: "#2C1810", to: "#1a1208" },
  { name: "San Marino", from: "#1C1C2E", to: "#2a2a3e" },
  { name: "Pasadena", from: "#1A2433", to: "#0d1a26" },
  { name: "Temple City", from: "#2E1A10", to: "#1a0d06" },
  { name: "San Gabriel", from: "#1E2820", to: "#0f1a10" },
  { name: "Monterey Park", from: "#28201A", to: "#1a1208" },
  { name: "Alhambra", from: "#1A2028", to: "#0d1420" },
  { name: "Rosemead", from: "#2A1E14", to: "#1a1208" },
  { name: "Diamond Bar", from: "#1C2820", to: "#101a14" },
  { name: "Walnut", from: "#2E2214", to: "#1a1208" },
  { name: "Rowland Heights", from: "#1A1C2E", to: "#0d0f1a" },
  { name: "Hacienda Heights", from: "#281A1A", to: "#1a0d0d" },
  { name: "West Covina", from: "#1A2820", to: "#0d1a0d" },
  { name: "El Monte", from: "#2A2014", to: "#1a140d" },
  { name: "Covina", from: "#281E16", to: "#1a1208" },
];

export default function AreaGuides() {
  return (
    <section className="bg-white py-20 lg:py-28" id="area-guides">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Areas We Serve
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-onyx mb-4">
            Discover the Vibrant Communities We Serve
          </h2>
          <p className="text-pebble text-lg max-w-2xl mx-auto leading-relaxed">
            Explore market trends, neighborhood insights, schools, and top
            businesses in the San Gabriel Valley and Greater LA.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-4 mb-10">
          {areas.map((area) => (
            <a
              key={area.name}
              href="#"
              className="relative group overflow-hidden rounded-xl aspect-[4/3] flex items-end p-3 hover:scale-[1.03] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-gold"
              style={{
                background: `linear-gradient(135deg, ${area.from} 0%, ${area.to} 100%)`,
              }}
              aria-label={`Area guide for ${area.name}`}
            >
              {/* Gold shimmer on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />
              {/* Gradient text bg */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />
              <span className="relative z-10 text-white font-semibold text-sm leading-tight group-hover:text-gold transition-colors duration-200">
                {area.name}
              </span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 border-2 border-gold text-gold font-semibold text-sm px-8 py-3 rounded hover:bg-gold hover:text-white transition-colors duration-200 group"
          >
            View All Communities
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
      </div>
    </section>
  );
}
