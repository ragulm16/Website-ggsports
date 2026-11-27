"use client";

import Link from "next/link";

export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link className={`brand ${compact ? "brand-compact" : ""}`} href="/" aria-label="Gada Grime Sports home">
    <span className="brand-mark"><svg viewBox="0 0 54 52" aria-hidden="true"><path d="M25.7 6.1a17.3 17.3 0 1 0 11.8 28.2M26.1 18.3H48v21.1H29.6V27.2h10.2"/><path d="M28.5 29.4v17.1M10 17.6a16.7 16.7 0 0 1 28.4-4.9"/></svg></span>
    <span className="brand-copy"><strong>GADA GRIME</strong><em>SPORTS</em></span>
  </Link>;
}
