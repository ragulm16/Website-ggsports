import Link from "next/link";
import { ArrowRight, ArrowUpRight, GraduationCap, ShoppingBag, Trophy, Users } from "lucide-react";
import { SiteHeader } from "@/components/site-shell";
import { AcademyPrograms, GroundShowcase, PlayerReviews, ShopGear, SplitFooter, TournamentBanner } from "@/components/split-home";
import { getPublished } from "@/lib/data";

const serviceRoutes: Record<string,string> = { events:"/events", academy:"/academy", "play arena":"/play-arena", shop:"/shop" };

export default async function HomePage() {
  const items = await getPublished();
  const events = items.filter((x) => x.type === "events");
  const classes = items.filter((x) => x.type === "classes");
  const grounds = items.filter((x) => x.type === "grounds");
  const products = items.filter((x) => x.type === "products");
  const services = items.filter((x) => x.type === "services").sort((a,b) => {
    const order=["events","academy","play arena","shop"];
    const ai=order.indexOf(a.title.toLowerCase()),bi=order.indexOf(b.title.toLowerCase());
    return (ai<0?order.length:ai)-(bi<0?order.length:bi);
  });

  return <main className="split-home min-h-screen">
    <div className="split-left">
      <SiteHeader/>
      <section className="hero"><div className="hero-photo"/><div className="hero-overlay"/><div className="hero-content wrap">
        <div className="hero-copy"><span className="hero-kicker"><span/> GADA GRIME SPORTS</span><h1>PLAY.<br/>TRAIN.<br/><em>COMPETE.</em></h1><span className="brush-line"/><p>A complete sports ecosystem for players,<br className="desktop-only"/> learners and sport lovers.</p><div className="hero-actions"><Link className="button button-orange" href="#services">Explore Services <ArrowRight size={17}/></Link><Link className="button button-glass" href="/about"><span className="play-icon">▶</span> Our Story</Link></div></div>
        <div className="hero-stats"><div><Trophy/><strong>50+</strong><small>Events</small></div><div><Users/><strong>300+</strong><small>Trained Players</small></div><div><GraduationCap/><strong>3</strong><small>Sports Grounds</small></div><div><ShoppingBag/><strong>100+</strong><small>Sports Products</small></div></div>
        <div className="hero-caption"><span>01 / THE GAME IS OURS</span><span>GADA GRIME · INDIA</span></div>
      </div></section>
      <section id="services" className="services-panel"><div className="split-heading"><div><span className="eyebrow">OUR SERVICES</span><h2>Everything for a Sports Lifestyle</h2></div><Link href="#services">View All Services <ArrowRight/></Link></div><div className="service-grid">{services.map((item)=>{
        const route=serviceRoutes[item.title.toLowerCase()] || "/about";
        const icon=route==="/events"?<Trophy/>:route==="/academy"?<GraduationCap/>:route==="/play-arena"?<Users/>:route==="/shop"?<ShoppingBag/>:<ArrowUpRight/>;
        return <Link href={route} className="service-tile" key={item.id} style={{backgroundImage:`linear-gradient(180deg,rgba(0,0,0,.02) 24%,rgba(0,0,0,.9) 100%),url('${item.image_url || ""}')`}}><span className="service-icon">{icon}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="circle-arrow"><ArrowUpRight/></span></Link>;
      })}</div></section>
      <section className="about-strip"><div className="about-strip-image"/><div className="about-strip-copy"><span className="eyebrow">ABOUT GGSPORTS</span><h2>More Than a Sports Brand</h2><p>GADA GRIME SPORTS (GGSPORTS) is a complete sports platform that brings together events, training, playing facilities and quality equipment to build a stronger sports community.</p><Link className="button button-outline-orange" href="/about">Know More <ArrowRight size={15}/></Link><div className="about-values"><span><Trophy/>Skill Development</span><span><Users/>Community</span><span><GraduationCap/>Sports Excellence</span><span><ArrowRight/>Player Support</span></div></div></section>
    </div>

    <div className="split-right">
      <AcademyPrograms items={classes}/>
      <GroundShowcase grounds={grounds}/>
      <TournamentBanner item={events[0]}/>
      <ShopGear items={products}/>
      <PlayerReviews/>
      <SplitFooter/>
    </div>
  </main>;
}
