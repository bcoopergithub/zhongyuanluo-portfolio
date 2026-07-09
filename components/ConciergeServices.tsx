type ServiceItem = { title: string; tagline: string };
type ServiceGroup = { category: string; items: ServiceItem[] };

const services: ServiceGroup[] = [
  {
    category: "For Buyers",
    items: [
      { title: "Initial consultation", tagline: "clarify before commitment" },
      { title: "Mortgage lender referrals", tagline: "trusted lender connections" },
      { title: "Insurance referrals", tagline: "peace of mind" },
      { title: "Local move on us", tagline: "move in stress-free" },
      { title: "Utility transfer coordination", tagline: "lights on from day one" },
      { title: "Mail forwarding setup", tagline: "never miss a letter" },
      { title: "Contractor referrals", tagline: "move-in improvement" },
      { title: "Zoning review", tagline: "unlock your property's potential" },
      { title: "Design consultation", tagline: "embrace your vision" },
      { title: "ADU feasibility check", tagline: "unlock hidden income" },
      { title: "Exclusive trade discounts", tagline: "unavailable to the public" },
    ],
  },
  {
    category: "For Sellers",
    items: [
      { title: "Home preparation", tagline: "ready to sell" },
      { title: "Packing assistance", tagline: "boxes done, stress gone" },
      { title: "Contractor referrals", tagline: "coordination for touchups" },
      { title: "Mail forwarding setup", tagline: "your mail follows you" },
      { title: "Utility transfer coordination", tagline: "lights on from day one" },
      { title: "Donation center drop-offs", tagline: "less to move" },
    ],
  },
  {
    category: "After Closing",
    items: [
      { title: "Closing gift", tagline: "from our family to yours" },
      { title: "Housewarming party coordination", tagline: "" },
      { title: "HVAC filter change", tagline: "every 4 months" },
      { title: "Maintenance walkthrough", tagline: "every 6 months" },
      { title: "Annual home value update", tagline: "" },
    ],
  },
];

type CardVariant = "dark" | "charcoal" | "gold";

const cardStyles: Record<CardVariant, { wrapper: string; dot: string; check: string; title: string; tagline: string; border: string }> = {
  dark: {
    wrapper: "bg-onyx text-white",
    dot: "bg-gold",
    check: "text-gold",
    title: "text-white",
    tagline: "text-white/55",
    border: "border-white/10",
  },
  charcoal: {
    wrapper: "bg-carbon text-white",
    dot: "bg-gold",
    check: "text-gold",
    title: "text-white",
    tagline: "text-white/55",
    border: "border-white/10",
  },
  gold: {
    wrapper: "bg-gold text-onyx",
    dot: "bg-onyx",
    check: "text-onyx",
    title: "text-onyx",
    tagline: "text-onyx/60",
    border: "border-onyx/15",
  },
};

const variants: CardVariant[] = ["dark", "charcoal", "gold"];

export default function ConciergeServices() {
  return (
    <section className="bg-cream py-20 lg:py-28" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4" aria-hidden="true">
            <div className="h-px w-10 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              At No Extra Cost
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-onyx mb-4">
            Free Concierge Services
          </h2>
          <p className="text-pebble text-lg max-w-2xl mx-auto leading-relaxed">
            Provided by Zhongyuan Luo — because your journey doesn&apos;t end at closing.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const style = cardStyles[variants[idx]];
            return (
              <article
                key={service.category}
                className={`rounded-2xl p-7 flex flex-col ${style.wrapper}`}
              >
                {/* Card header */}
                <div className={`flex items-center gap-3 mb-6 pb-5 border-b ${style.border}`}>
                  <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${style.dot}`} aria-hidden="true" />
                  <h3 className={`font-serif font-bold text-xl ${style.title}`}>
                    {service.category}
                  </h3>
                </div>

                {/* Items */}
                <ul className="space-y-3.5 flex-1">
                  {service.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-3 text-sm">
                      <CheckIcon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${style.check}`} />
                      <span>
                        <strong className={`font-semibold ${style.title}`}>
                          {item.title}
                        </strong>
                        {item.tagline && (
                          <span className={style.tagline}>, {item.tagline}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}
