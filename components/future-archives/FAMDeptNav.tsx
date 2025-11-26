"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const departments = [
  { href: "/future-archives/art", label: "Art" },
  { href: "/future-archives/entertainment", label: "Entertainment" },
  { href: "/future-archives/cuisine", label: "Cuisine" },
  { href: "/future-archives/fashion", label: "Fashion" },
  { href: "/future-archives/health-fitness", label: "Health & Fitness" },
  { href: "/future-archives/science-tech", label: "Science & Tech" },
  { href: "/future-archives/community", label: "Community" },
];

export function FAMDeptNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex flex-wrap gap-2 justify-center mb-6"
      aria-label="Future Archives Departments"
      role="tablist"
    >
      {departments.map((d) => {
        const active = pathname === d.href;
        return (
          <Link
            key={d.href}
            href={d.href}
            role="tab"
            aria-selected={active}
            aria-current={active ? "page" : undefined}
            title={d.label}
            className={`px-3 py-1 rounded-full text-xs border transition ${
              active
                ? "border-slate-100 bg-slate-100 text-slate-900 shadow-sm"
                : "border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-400 hover:bg-slate-900"
            }`}
          >
            {d.label}
          </Link>
        );
      })}
    </nav>
  );
}
