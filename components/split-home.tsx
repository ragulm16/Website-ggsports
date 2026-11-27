"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, MapPin, Quote, ShoppingBag, Star, Trophy } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { displayField } from "@/lib/format";
import { GroundBooking } from "@/components/ground-booking";
import { WhatsappEnquiry } from "@/components/whatsapp-enquiry";
import { QuickEnquiry } from "@/components/quick-enquiry";
import { Brand } from "@/components/brand";

export function AcademyPrograms({ items }: { items: ContentItem[] }) {
  return <section className="side-section academy-side"><div className="side-section-heading"><div><span className="eyebrow">ACADEMY</span><h2>Join Our Coaching Programs</h2></div><Link href="/academy">View All Classes <ArrowRight/></Link></div>
    {items.length ? <div className="program-grid">{items.slice(0,3).map((item)=><article className="program-card" key={item.id}><div className="program-image" style={{backgroundImage:`url('${item.image_url || "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=500&q=80"}')`}}/><div className="program-info"><h3>{item.title}</h3><span><CalendarDays/> {displayField(item,"days","Schedule on request")}</span><span><Clock3/> {displayField(item,"time","Ask for timings")}</span><WhatsappEnquiry item={item} kind="coaching batch" label="Enquire Now"/></div></article>)}</div> : <div className="side-empty">New coaching batches are coming soon.</div>}
  </section>;
}

export function GroundShowcase({ grounds }: { grounds: ContentItem[] }) {
  const [active, setActive] = useState(0);
  if (!grounds.length) return <section className="side-section ground-side"><div className="side-section-heading"><div><span className="eyebrow">PLAY ARENA</span><h2>Book Our Sports Grounds</h2></div><Link href="/play-arena">View Grounds <ArrowRight/></Link></div><div className="side-empty">Ground details are coming soon.</div></section>;
  const item=grounds[active % grounds.length];
  return <section className="side-section ground-side"><div className="side-section-heading"><div><span className="eyebrow">PLAY ARENA</span><h2>Book Our Sports Grounds</h2></div><Link href="/play-arena">View Grounds <ArrowRight/></Link></div><div className="ground-feature"><div className="ground-photo" style={{backgroundImage:`linear-gradient(0deg,rgba(0,0,0,.72),transparent 55%),url('${item.image_url || "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1000&q=85"}')`}}><button className="ground-arrow ground-prev" aria-label="Previous ground" onClick={()=>setActive((active+grounds.length-1)%grounds.length)}><ArrowLeft/></button><strong>{item.title}</strong><button className="ground-arrow ground-next" aria-label="Next ground" onClick={()=>setActive((active+1)%grounds.length)}><ArrowRight/></button><div className="ground-dots">{grounds.slice(0,5).map((g,i)=><button key={g.id} className={i===active%grounds.length?"selected":""} aria-label={`Show ground ${i+1}`} onClick={()=>setActive(i)}/>)}</div></div><div className="ground-facts"><span><MapPin/>{displayField(item,"location","Vellore, TN")}</span><span><Trophy/>{displayField(item,"sport","Cricket / Football")}</span><span><Clock3/>6:00 AM – 11:00 PM</span><span><ShoppingBag/>{displayField(item,"surface","Artificial Turf")}</span><small className="ground-price">{displayField(item,"price","Ask for pricing")}</small><GroundBooking key={item.id} item={item}/></div></div></section>;
}

export function TournamentBanner({ item }: { item?: ContentItem }) {
  if (!item) return <section className="side-section event-side"><div className="side-section-heading"><div><span className="eyebrow">EVENTS</span><h2>Tournaments & Special Events</h2></div><Link href="/events">View All Events <ArrowRight/></Link></div><div className="side-empty">New fixtures are on the way.</div></section>;
  return <section className="side-section event-side"><div className="side-section-heading"><div><span className="eyebrow">EVENTS</span><h2>Tournaments & Special Events</h2></div><Link href="/events">View All Events <ArrowRight/></Link></div><article className="tournament-banner" style={{backgroundImage:`linear-gradient(90deg,rgba(10,10,9,.05),rgba(10,10,9,.84) 47%,rgba(10,10,9,.9)),url('${item.image_url || "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1100&q=85"}')`}}><div className="tournament-copy"><strong>{item.title}</strong><span>{displayField(item,"tag","TOURNAMENT")}</span></div><div className="tournament-date"><span>{displayField(item,"date","DATE TBA")}</span><small>{displayField(item,"location","GADA GRIME")}</small></div><WhatsappEnquiry item={item} kind="tournament registration" label="Register Now"/></article></section>;
}

export function ShopGear({ items }: { items: ContentItem[] }) {
  return <section className="side-section shop-side"><div className="side-section-heading"><div><span className="eyebrow">SHOP</span><h2>Sports Equipment & Gear</h2></div><Link href="/shop">Visit Shop <ArrowRight/></Link></div>{items.length ? <div className="gear-grid">{items.slice(0,4).map((item)=><article className="gear-card" key={item.id}><div className="gear-image" style={{backgroundImage:`url('${item.image_url || "https://images.unsplash.com/photo-1624880357913-a8539238245b?auto=format&fit=crop&w=500&q=80"}')`}}/><h3>{item.title}</h3><strong>{displayField(item,"price","Ask for price")}</strong><WhatsappEnquiry item={item} kind="sports product" label="Ask on WhatsApp"/></article>)}</div> : <div className="side-empty">New gear is coming soon.</div>}</section>;
}

export function PlayerReviews() {
  const reviews=[
    {quote:"Great coaching and support. I’ve improved a lot here!",name:"Arun K.",role:"Academy Player",image:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"},
    {quote:"The turf is well maintained and best for friendly matches.",name:"Vignesh R.",role:"Regular Player",image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80"},
    {quote:"Complete sports hub — academy, ground and equipment in one place.",name:"Hari S.",role:"Event Participant",image:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"},
  ];
  return <section className="side-section reviews-side"><div className="side-section-heading"><h2>What Players Say</h2><span className="review-rating"><Star fill="currentColor"/> 4.9 / 5</span></div><div className="review-grid">{reviews.map((review)=><article className="review-card" key={review.name}><Quote/><p>“{review.quote}”</p><div><img src={review.image} alt=""/><span><strong>{review.name}</strong><small>{review.role}</small></span></div></article>)}</div></section>;
}

export function SplitFooter() {
  const phone=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? `+${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}` : "WhatsApp";
  return <footer className="split-footer"><div className="split-footer-top"><div className="split-footer-brand"><Brand/></div><div><strong>Quick Links</strong><Link href="/">Home</Link><Link href="/events">Events</Link><Link href="/academy">Academy</Link><Link href="/play-arena">Play Arena</Link><Link href="/shop">Shop</Link></div><div><strong>Support</strong><Link href="/about">Contact Us</Link><Link href="/policy/faq">FAQ</Link><Link href="/policy/terms">Terms & Conditions</Link><Link href="/policy/privacy">Privacy Policy</Link></div><div><strong>Get in Touch</strong><QuickEnquiry label={phone} service="GGSPORTS"/><a href="mailto:info@gbsports.in">info@gbsports.in</a><span>Vellore, Tamil Nadu</span></div></div><div className="split-footer-bottom">© {new Date().getFullYear()} GADA GRIME SPORTS. All rights reserved.<span><span>▶</span><span>◎</span><span>f</span></span></div></footer>;
}
