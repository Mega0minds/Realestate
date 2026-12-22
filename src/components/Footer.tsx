import Link from "next/link";

type Column = {
  heading: string;
  links: { label: string; href: string }[];
};

const NAV_COLUMNS: Column[] = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Projects", href: "#" },
      { label: "Insights", href: "#" },
    ],
  },
  {
    heading: "Our Services",
    links: [
      { label: "Construction & Development", href: "#" },
      { label: "Project Management", href: "#" },
      { label: "Renovation & Refurbishment", href: "#" },
      { label: "Facilities Management", href: "#" },
      { label: "Technical Maintenance", href: "#" },
      { label: "Office Fit-outs & Procurement", href: "#" },
    ],
  },
  {
    heading: "Partnerships",
    links: [
      { label: "Investment Opportunities", href: "#" },
      { label: "Development Partnerships", href: "#" },
    ],
  },
];

// No contact details have been supplied — show clearly labelled placeholders.
// Replace each placeholder with approved details once provided by the client.
const CONTACT_ITEMS: { label: string; value: string }[] = [
  { label: "Corporate Email", value: "To be confirmed" },
  { label: "Telephone", value: "To be confirmed" },
  { label: "WhatsApp", value: "To be confirmed" },
  { label: "Office Address", value: "To be confirmed" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto w-full max-w-350 px-6 py-16 md:px-10 md:py-20 lg:px-14">
        {/* Brand + navigation */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Company brand */}
          <div className="lg:col-span-4">
            <div className="text-base font-semibold tracking-[0.22em]">
              STARNOR
              <span className="mt-1 block text-[0.7rem] font-normal tracking-[0.42em] text-white/60">
                WEISE
              </span>
            </div>
            <p className="mt-6 text-sm text-white/60">
              Property &amp; Built Environment Solutions.
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              We manage, improve and deliver property assets through
              construction, project management, renovation and facilities
              management.
            </p>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {NAV_COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-white">
                  {column.heading}
                </h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Contact column */}
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-white">
                Contact
              </h3>
              <ul className="mt-5 flex flex-col gap-4">
                {CONTACT_ITEMS.map((item) => (
                  <li key={item.label}>
                    <p className="text-xs uppercase tracking-widest text-white/40">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm text-white/60">{item.value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            © 2026 STARNOR WEISE. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-white/50 transition-colors duration-200 hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-white/50 transition-colors duration-200 hover:text-white"
            >
              Terms of Use
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
