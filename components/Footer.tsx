import Link from "next/link";

const navLinks = [
  { label: "Properties", href: "#" },
  { label: "Area Guides", href: "#" },
  { label: "Client Success", href: "#" },
  { label: "Services", href: "#" },
  { label: "Why Choose Zhongyuan", href: "#" },
];

const licenses = [
  { type: "REALTOR", number: "DRE #02245025" },
  { type: "Architect", number: "C-42119" },
  { type: "Contractor", number: "#1154692" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-onyx text-white/55 border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4 group" aria-label="Zhongyuan Luo home">
              <span className="font-serif text-2xl font-bold text-white tracking-wide group-hover:text-gold transition-colors duration-200">
                ZHONGYUAN LUO{" "}
                <span className="text-gold">阿罗</span>
              </span>
              <div className="text-[10px] text-white/30 tracking-[0.2em] uppercase mt-1 font-sans">
                WeTrust Realty
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Licensed REALTOR, Architect &amp; Contractor serving the Greater Los
              Angeles and San Gabriel Valley area with free concierge services.
            </p>
            <address className="not-italic text-sm space-y-2">
              <div>
                <a
                  href="tel:6269956993"
                  className="hover:text-gold transition-colors duration-200"
                >
                  (626) 995-6993
                </a>
              </div>
              <div>
                <a
                  href="mailto:z.luo@luorealty.com"
                  className="hover:text-gold transition-colors duration-200"
                >
                  z.luo@luorealty.com
                </a>
              </div>
              <div>
                <a
                  href="https://www.luorealty.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors duration-200"
                >
                  www.luorealty.com
                </a>
              </div>
            </address>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Licenses + WeChat */}
          <div>
            <h3 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">
              Licenses
            </h3>
            <div className="space-y-3 mb-8">
              {licenses.map((lic) => (
                <div key={lic.type} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-white text-xs font-semibold">{lic.type}</span>
                    <span className="text-white/30 text-xs ml-2 font-mono">{lic.number}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* WeChat placeholder */}
            <div className="inline-block p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-[10px] text-white/30 tracking-widest uppercase mb-2">
                WeChat
              </div>
              <div
                className="w-16 h-16 bg-white/10 rounded flex items-center justify-center"
                aria-label="WeChat QR code placeholder"
              >
                <svg className="w-10 h-10 text-white/20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="3" height="3" rx="0.5" />
                  <rect x="18" y="14" width="3" height="3" rx="0.5" />
                  <rect x="14" y="18" width="3" height="3" rx="0.5" />
                  <rect x="18" y="18" width="3" height="3" rx="0.5" />
                </svg>
              </div>
              <div className="text-[10px] text-white/25 mt-2">Scan to connect</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/25">
          <p>
            &copy; {year} Zhongyuan Luo &middot; WeTrust Realty. All rights reserved.
          </p>
          <p className="font-mono">
            DRE #02245025 &middot; Architect C-42119 &middot; Contractor #1154692
          </p>
        </div>
      </div>
    </footer>
  );
}
