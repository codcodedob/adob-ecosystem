import Link from "next/link";

const links = [
  { href: "/holdings", label: "Holdings" },
  { href: "/future-archives", label: "Future Archives Modern" },
  { href: "/adob-agency", label: "Adob Agency" },
  { href: "/dobe-labs", label: "Dobe Labs" },
  { href: "/dobe-finance", label: "Dobe Finance" },
  { href: "/dobe-capital", label: "Dobe Capital" },
  { href: "/hipsessions", label: "Hipsession" },
];

export function MainNav() {
  return (
    <nav className="flex flex-wrap gap-4 text-sm">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-slate-300 hover:text-white transition"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
