import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, Clock3, MapPin, ShieldCheck, Truck, Users } from "lucide-react";
import { ContentCard } from "@/components/cards";
import { getPublished } from "@/lib/data";
import { displayField } from "@/lib/format";
import type { Collection } from "@/lib/types";
import { QuickEnquiry } from "@/components/quick-enquiry";
import { SiteHeader, SiteFooter } from "@/components/site-shell";

const pages: Record<string, { title: string; accent: string; intro: string; kind: Collection; card: "event"|"class"|"ground"|"product" }> = {
  events: { title: "Make it a", accent: "match day.", intro: "The calendar is filling up. Find your next fixture, get your team together and be part of the game.", kind: "events", card: "event" },
  academy: { title: "A little better", accent: "every day.", intro: "Good coaching starts with listening. Find your batch, put in the work and see where the game takes you.", kind: "classes", card: "class" },
  "play-arena": { title: "Your game. Your", accent: "ground.", intro: "A good game starts with a great place to play. Find a ground, choose your time and get the team together.", kind: "grounds", card: "ground" },
  shop: { title: "Ready for the", accent: "next innings.", intro: "Thoughtful gear for long days on the pitch. Ask us about sizing, availability and getting your kit sorted.", kind: "products", card: "product" },
  about: { title: "Good sport.", accent: "Good people.", intro: "Gada Grime Sports is built on a simple idea: sport should bring people together, help them grow and give them stories worth telling.", kind: "services", card: "event" },
};

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = pages[section];
  return { title: page ? `${section === "play-arena" ? "Play Arena" : section[0].toUpperCase() + section.slice(1)} | Gada Grime Sports` : "Gada Grime Sports" };
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = pages[section];
  if (!page) notFound();
  const items = await getPublished(page.kind);
  const schedules = section === "academy" ? await getPublished("schedules") : [];
  const isAbout = section === "about";
  return <><SiteHeader/><main className="inner-page min-h-screen">
    <section className="page-hero"><div className="page-hero-text wrap"><Link href="/" className="back-link"><ArrowLeft size={15}/> Back home</Link><span className="eyebrow">{isAbout ? "OUR STORY" : `GADA GRIME · ${section === "play-arena" ? "PLAY ARENA" : section.toUpperCase()}`}</span><h1>{page.title}<br/><em>{page.accent}</em></h1><p>{page.intro}</p><span className="page-hero-count">{items.length.toString().padStart(2,"0")} / THE GOOD STUFF</span></div><div className={`page-hero-image page-${section}`} /></section>
    {isAbout ? <><section className="section wrap about-story"><div><span className="eyebrow">WHY WE’RE HERE</span><h2>Where good sport<br/>has <em>room to grow.</em></h2></div><div><p>Gada Grime Sports began with a love for cricket and a belief that sport belongs to everyone. We bring the whole game together: coaching for the curious, grounds for the weekend, events worth showing up for and equipment that helps you play your best.</p><p>We’re building more than a sports club. We’re creating a place where young players learn confidence, teammates become friends and every innings is a fresh start.</p><div className="about-signoff">GADA GRIME <span>·</span> FOR THE LOVE OF THE GAME</div></div></section><section className="values-row"><div><Users/><h3>Everyone belongs</h3><p>Every age. Every level. Every story.</p></div><div><ShieldCheck/><h3>Play with respect</h3><p>Good sport starts with good people.</p></div><div><CheckCircle2/><h3>Always keep growing</h3><p>Small steps. Better days. Big moments.</p></div></section><section className="contact-panel wrap"><div><span className="eyebrow">COME SAY HELLO</span><h2>Let’s get a game <em>going.</em></h2><p>Questions, ideas or just want to know where the next game is? We’re all ears.</p></div><div className="contact-details"><QuickEnquiry label="Chat with us" service="GGSPORTS" className="contact-whatsapp"/><a href="mailto:info@gbsports.in"><span>EMAIL</span>info@gbsports.in <ArrowUpRight size={15}/></a><p><span>FIND US</span>Vellore, Tamil Nadu</p></div></section></> : <section className="section wrap listing-section">
      {section === "play-arena" && <div className="facility-notes"><span><CheckCircle2/> Well-kept grounds</span><span><Clock3/> Flexible time slots</span><span><Truck/> Easy parking</span><span><ShieldCheck/> Safe for all players</span></div>}
      {section === "academy" && <div className="facility-notes"><span><Users/> Small group coaching</span><span><CalendarDays/> Flexible batches</span><span><CheckCircle2/> All skill levels</span><span><ShieldCheck/> Experienced coaches</span></div>}
      {section === "shop" && <div className="facility-notes"><span><CheckCircle2/> Curated quality gear</span><span><Truck/> Local delivery</span><span><Users/> Player-tested picks</span></div>}
      {items.length ? <div className="card-grid">{items.map((item) => <div className="listing-card" key={item.id}><ContentCard item={item} kind={page.card}/></div>)}</div> : <div className="empty-state"><CalendarDays/><h2>{section === "events" ? "New fixtures are on the way." : section === "academy" ? "New batches are on the way." : section === "play-arena" ? "Ground details are coming soon." : "New gear is on the way."}</h2><p>Check back soon or message us for the latest.</p></div>}
      {section === "academy" && <><div className="schedule-block"><div className="section-heading"><div><span className="eyebrow">ON THE CALENDAR</span><h2>Find a time to <em>train.</em></h2></div></div><div className="schedule-grid">{schedules.map((slot)=><article className="schedule-card" key={slot.id}><span className="schedule-category">{displayField(slot,"category","SCHEDULE")}</span><h3>{slot.title}</h3><p>{slot.description}</p><div><span><CalendarDays/>{displayField(slot,"days","Ask for days")}</span><span><Clock3/>{displayField(slot,"time","Ask for time")}</span><span><MapPin/>{displayField(slot,"location","Gada Grime")}</span></div></article>)}</div></div><div className="academy-faq"><div><span className="eyebrow">FIRST TIME WITH US?</span><h2>Good questions.<br/><em>Good answers.</em></h2></div><div><details open><summary>Can beginners join?</summary><p>Absolutely. We group players by age and experience so everyone can learn at their own pace.</p></details><details><summary>What should I bring?</summary><p>Comfortable sportswear, water and your own equipment if you have it. We can help with the rest.</p></details><details><summary>Can I try a session first?</summary><p>We’d love to meet you. Send us a message and we’ll help arrange a first session.</p></details></div></div></>}
      </section>}
    <section className="page-cta"><div><span className="eyebrow">THE GAME’S BETTER TOGETHER</span><h2>Have a question?<br/><em>Let’s talk.</em></h2></div><QuickEnquiry label="Chat with us" service={section}/></section>
  </main><SiteFooter/></>;
}
