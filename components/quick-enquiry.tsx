"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle, X } from "lucide-react";

export function QuickEnquiry({ label, service, className = "" }: { label: string; service: string; className?: string }) {
  const [open, setOpen] = useState(false);
  function submit(formData: FormData) {
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const date = String(formData.get("date") || "");
    const time = String(formData.get("time") || "");
    const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const message = `Hi GGSPORTS! I'd like to enquire about ${service}.\nName: ${name}\nPhone: ${phone}\nPreferred date: ${date}\nPreferred time: ${time}`;
    window.location.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }
  return <div className={`quick-enquiry ${className}`}><button type="button" aria-label={label || `Enquire about ${service}`} className="quick-enquiry-trigger" onClick={() => setOpen(!open)}>{label}{open ? <X size={15}/> : <ArrowUpRight size={15}/>}</button>{open && <form action={submit} className="quick-enquiry-panel"><div className="quick-enquiry-title"><span>ENQUIRE · {service.toUpperCase()}</span><button type="button" onClick={()=>setOpen(false)} aria-label="Close"><X size={15}/></button></div><label>Your name<input required name="name" maxLength={80} placeholder="Full name"/></label><label>Phone number<input required name="phone" type="tel" pattern="[+0-9() -]{8,20}" maxLength={20} placeholder="+91 98765 43210"/></label><label>Preferred date<input required name="date" type="date" min={new Date().toISOString().slice(0,10)}/></label><label>Preferred time<select required name="time" defaultValue=""><option value="" disabled>Select a time</option>{["6:00 AM","7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM"].map((t)=><option key={t}>{t}</option>)}</select></label><button className="button button-orange"><MessageCircle size={14}/> Continue on WhatsApp</button></form>}</div>;
}
