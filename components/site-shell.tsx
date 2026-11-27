import Link from "next/link";
import { Menu } from "lucide-react";
import { QuickEnquiry } from "@/components/quick-enquiry";
import { Brand } from "@/components/brand";

const nav = [["Home", "/"], ["Events", "/events"], ["Academy", "/academy"], ["Play Arena", "/play-arena"], ["Shop", "/shop"], ["About", "/about"]];

export function SiteHeader() {
  return <header className="site-header"><div className="header-inner"><Brand />
    <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([label, href]) => <Link key={href} href={href} className={href === "/" ? "active" : ""}>{label}</Link>)}</nav>
    <QuickEnquiry className="header-cta" label="Enquire on WhatsApp" service="GGSPORTS"/>
    <details className="mobile-menu"><summary aria-label="Open navigation"><Menu /></summary><nav>{nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<div className="mobile-enquiry"><QuickEnquiry label="WhatsApp enquiry" service="GGSPORTS"/></div></nav></details>
  </div></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top"><div><Brand /><p>Good sport. Good people.<br />A little more game in every day.</p></div><div className="footer-links"><div><span className="eyebrow">EXPLORE</span>{nav.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div><div><span className="eyebrow">GET IN TOUCH</span><QuickEnquiry label="WhatsApp us" service="GGSPORTS"/><a href="mailto:info@gbsports.in">info@gbsports.in</a></div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Gada Grime Sports</span><span>Made for the love of the game <span className="orange">●</span></span></div></footer>;
}
