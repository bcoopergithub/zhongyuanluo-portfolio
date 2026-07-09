type Listing = {
  id: number;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  area: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  tag: string;
  tagColor: string;
};

const listings: Listing[] = [
  {
    id: 1,
    price: "$1,450,000",
    beds: 4,
    baths: 3,
    sqft: "2,850",
    area: "Arcadia",
    description:
      "Stunning single-family home in prime Arcadia location with updated kitchen, spacious backyard, and top-rated school district.",
    gradientFrom: "#1C0D06",
    gradientTo: "#2a1810",
    tag: "Just Listed",
    tagColor: "bg-gold",
  },
  {
    id: 2,
    price: "$2,200,000",
    beds: 5,
    baths: 4,
    sqft: "3,600",
    area: "San Marino",
    description:
      "Elegant estate with exceptional architectural details, mature landscaping, and significant ADU development potential.",
    gradientFrom: "#0E0E1A",
    gradientTo: "#1a1a2e",
    tag: "Featured",
    tagColor: "bg-white/20",
  },
  {
    id: 3,
    price: "$980,000",
    beds: 3,
    baths: 2,
    sqft: "1,920",
    area: "Temple City",
    description:
      "Beautifully maintained family home near highly-rated schools, featuring great curb appeal and move-in ready condition.",
    gradientFrom: "#1A1206",
    gradientTo: "#2e2010",
    tag: "Open House",
    tagColor: "bg-green-600",
  },
];

export default function FeaturedListings() {
  return (
    <section className="bg-cream py-20 lg:py-28" id="properties">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4" aria-hidden="true">
              <div className="h-px w-10 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                Available Now
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-onyx leading-tight">
              Handpicked Homes
              <br className="hidden sm:block" /> Just for You
            </h2>
          </div>
          <a
            href="#"
            className="flex-shrink-0 inline-flex items-center gap-2 text-gold font-semibold text-sm tracking-wide group"
          >
            View All Properties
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

        {/* Listing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {listings.map((listing) => (
            <article
              key={listing.id}
              className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image placeholder */}
              <div
                className="relative h-52 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${listing.gradientFrom} 0%, ${listing.gradientTo} 100%)`,
                }}
              >
                {/* House icon watermark */}
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <svg
                    className="w-20 h-20 text-white/8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                </div>
                {/* Gold shimmer */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(201,168,76,0.12) 0%, transparent 60%)",
                  }}
                  aria-hidden="true"
                />
                {/* Tag */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`text-white text-xs font-bold px-2.5 py-1 rounded ${listing.tagColor}`}
                  >
                    {listing.tag}
                  </span>
                </div>
                {/* Price */}
                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white font-serif font-bold text-2xl">
                    {listing.price}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-pebble text-xs mb-2">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{listing.area}, CA</span>
                </div>
                <p className="text-pebble text-sm leading-relaxed mb-4">
                  {listing.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-carbon font-medium pt-4 border-t border-ivory">
                  <span className="flex items-center gap-1.5">
                    <BedIcon className="w-3.5 h-3.5 text-gold" />
                    {listing.beds} Beds
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BathIcon className="w-3.5 h-3.5 text-gold" />
                    {listing.baths} Baths
                  </span>
                  <span className="text-pebble">{listing.sqft} sqft</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BedIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
  );
}

function BathIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4h14v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"
        clipRule="evenodd"
      />
    </svg>
  );
}
