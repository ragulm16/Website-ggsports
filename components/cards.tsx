import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { displayField } from "@/lib/format";
import { WhatsappEnquiry } from "@/components/whatsapp-enquiry";
import { GroundBooking } from "@/components/ground-booking";

export function ContentCard({ item, kind }: { item: ContentItem; kind: "event" | "class" | "ground" | "product" | "service" }) {
  return <article className={`content-card ${kind}-card`}>
    <div className="card-image" style={{ backgroundImage: `url('${item.image_url || "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1100&q=85"}')` }}>
      {displayField(item, "tag", displayField(item, "badge")) && <span className="image-tag">{displayField(item, "tag", displayField(item, "badge"))}</span>}
      {kind === "product" && <span className="price-pill">{displayField(item, "price", "Ask for price")}</span>}
    </div>
    <div className="card-body"><div className="card-topline"><span>{kind === "event" ? "MATCH DAY" : kind === "class" ? displayField(item, "level", "COACHING") : kind === "ground" ? "PLAY ARENA" : kind === "product" ? displayField(item, "category", "EQUIPMENT") : "GGSPORTS"}</span></div>
      <h3>{item.title}</h3><p>{item.description}</p>
      {kind === "event" && <div className="card-meta"><span><CalendarDays size={15} />{displayField(item, "date", "Dates announced soon")}</span><span><MapPin size={15} />{displayField(item, "location", "Gada Grime")}</span></div>}
      {kind === "class" && <div className="card-meta"><span><Clock3 size={15} />{displayField(item, "time", "Schedule on request")}</span><span>{displayField(item, "price", "Fees on request")}</span></div>}
      {kind === "ground" && <div className="card-meta"><span><MapPin size={15} />{displayField(item, "location", "Gada Grime")}</span><span>{displayField(item, "price", "Enquire for pricing")}</span></div>}
      {kind === "ground" && displayField(item, "facilities") && <p className="ground-facilities">{displayField(item, "facilities")}</p>}
      {kind === "ground" ? <GroundBooking item={item}/> : <WhatsappEnquiry item={item} kind={kind} label={kind === "event" ? "Register your team" : kind === "class" ? "Enquire about a batch" : kind === "product" ? "Ask about this product" : "Find out more"}/>}
    </div>
  </article>;
}

export function SectionHeading({ kicker, title, accent, body, href, linkText }: { kicker: string; title: string; accent?: string; body?: string; href?: string; linkText?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{kicker}</span><h2>{title} {accent && <em>{accent}</em>}</h2>{body && <p>{body}</p>}</div>{href && <Link className="outline-link" href={href}>{linkText || "View all"}<ArrowUpRight size={16} /></Link>}</div>;
}
