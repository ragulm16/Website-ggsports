"use client";

import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ContentItem } from "@/lib/types";

export function WhatsappEnquiry({ item, label, kind }: { item: ContentItem; label: string; kind: string }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  function submit(formData: FormData) {
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const date = String(formData.get("date") || "");
    const time = String(formData.get("time") || "");
    if (!name || !phone || !date || !time) { setError("Please complete every field."); return; }
    const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const message = `Hi GGSPORTS! I'd like to enquire about ${item.title}.\nType: ${kind}\nName: ${name}\nPhone: ${phone}\nPreferred date: ${date}\nPreferred time: ${time}`;
    window.location.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }
  return <div className="whatsapp-enquiry"><button className="text-link" type="button" onClick={() => { setOpen(!open); setError(""); }}>{label}<ArrowUpRight size={16}/></button>{open && <form action={submit} className="booking-form"><label>Your name<input required name="name" maxLength={80} placeholder="Full name"/></label><label>Phone number<input required name="phone" type="tel" pattern="[+0-9() -]{8,20}" maxLength={20} placeholder="+91 98765 43210"/></label><label>Preferred date<input required name="date" type="date" min={new Date().toISOString().slice(0,10)}/></label><label>Preferred time<select required name="time" defaultValue=""><option value="" disabled>Select a time</option>{["6:00 AM","7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM"].map((t)=><option key={t}>{t}</option>)}</select></label>{error && <p className="form-error">{error}</p>}<button className="button button-orange"><MessageCircle size={15}/> Continue on WhatsApp</button><small>Your enquiry details go straight to WhatsApp.</small></form>}</div>;
}
