type ContactItem = {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
};

import type React from "react";

const contactItems: ContactItem[] = [
  {
    label: "Phone",
    value: "(626) 995-6993",
    href: "tel:6269956993",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "z.luo@luorealty.com",
    href: "mailto:z.luo@luorealty.com",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
      </svg>
    ),
  },
  {
    label: "Website",
    value: "www.luorealty.com",
    href: "https://www.luorealty.com",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16A8 8 0 0010 2zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
];

export default function ContactCTA() {
  return (
    <section className="bg-carbon py-20 lg:py-28" id="contact">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <div className="flex items-center justify-center gap-3 mb-6" aria-hidden="true">
          <div className="h-px w-10 bg-gold" />
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">
            Let&apos;s Connect
          </span>
          <div className="h-px w-10 bg-gold" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Your Journey to the Perfect Home{" "}
          <span className="text-gold">Starts Here</span>
        </h2>
        <p className="text-white/55 text-lg max-w-2xl mx-auto mb-14 leading-relaxed">
          Whether you&apos;re buying, selling, or simply exploring your options, Zhongyuan is
          here to provide expert guidance and personalized service. The first consultation
          is always free.
        </p>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-3 p-6 rounded-xl bg-onyx/50 hover:bg-onyx border border-white/8 hover:border-gold/30 transition-all duration-200 group"
              aria-label={`${item.label}: ${item.value}`}
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-colors duration-200">
                {item.icon}
              </div>
              <div className="text-white/35 text-xs tracking-widest uppercase">{item.label}</div>
              <div className="text-white font-semibold text-sm text-center break-all">
                {item.value}
              </div>
            </a>
          ))}
        </div>

        {/* Primary CTA */}
        <a
          href="tel:6269956993"
          className="inline-flex items-center gap-3 bg-gold text-white font-bold text-base px-10 py-4 rounded hover:bg-gold-warm transition-colors duration-200 shadow-lg"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          Call (626) 995-6993
        </a>
      </div>
    </section>
  );
}
