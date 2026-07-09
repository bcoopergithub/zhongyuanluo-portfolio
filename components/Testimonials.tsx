type Testimonial = {
  quote: string;
  name: string;
  location: string;
  stars: number;
  initials: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Zhongyuan's triple expertise as a REALTOR, Architect, and Contractor gave us a real advantage. He spotted potential to open up our floor plan before we even made an offer — something our previous agent never mentioned. We got the home and a full renovation plan on day one.",
    name: "The Chen Family",
    location: "Arcadia, CA",
    stars: 5,
    initials: "CF",
  },
  {
    quote:
      "The free concierge services were a complete game changer. Packing help, utility setup, mail forwarding — Zhongyuan's team handled everything seamlessly. We didn't have to lift a finger and felt completely taken care of every single step of the way.",
    name: "Jennifer & Mark T.",
    location: "Temple City, CA",
    stars: 5,
    initials: "JM",
  },
  {
    quote:
      "We were buying remotely from out of state. Zhongyuan did full video walkthroughs, gave honest contractor cost estimates, and flagged structural concerns without ever pushing us toward a sale. He genuinely had our best interests at heart. Couldn't be happier.",
    name: "The Wang Family",
    location: "San Marino, CA",
    stars: 5,
    initials: "WF",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-onyx py-20 lg:py-28" id="client-success">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Client Stories
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Real Experiences, Real Happiness
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto leading-relaxed">
            Nothing brings us more joy than seeing our clients find their perfect homes.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="bg-carbon rounded-2xl p-7 flex flex-col border border-white/5 hover:border-gold/20 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5" aria-label={`${t.stars} out of 5 stars`}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 text-gold" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-white/70 text-sm leading-relaxed flex-1 mb-7 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 text-gold font-bold text-xs"
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/35 text-xs mt-0.5">{t.location}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 border-2 border-gold text-gold font-semibold text-sm px-8 py-3 rounded hover:bg-gold hover:text-white transition-colors duration-200 group"
          >
            Read More Stories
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

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
