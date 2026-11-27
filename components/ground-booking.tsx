"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { ContentItem } from "@/lib/types";

export function GroundBooking({ item }: { item: ContentItem }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(formData: FormData) {
    setBusy(true); setError("");
    const detail = { groundId: item.id, ground: item.title, name: String(formData.get("name") || ""), phone: String(formData.get("phone") || ""), date: String(formData.get("date") || ""), time: String(formData.get("time") || "") };
    try {
      const response = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(detail) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t check that time. Please try again.");
      const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
      const message = `Hi GGSPORTS! I'd like to enquire about booking ${item.title}.\nName: ${detail.name}\nPhone: ${detail.phone}\nDate: ${detail.date}\nTime: ${detail.time}\nPlease confirm availability.`;
      window.location.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); setBusy(false); }
  }
  return <div className="booking-widget"><button className="booking-toggle" onClick={() => setOpen(!open)}><CalendarDays size={16}/>{open ? "Close booking form" : "Book via WhatsApp"}<ArrowUpRight size={15}/></button>{open && <form action={submit} className="booking-form"><label>Your name<input required name="name" maxLength={80} placeholder="Full name"/></label><label>Phone number<input required name="phone" type="tel" pattern="[+0-9() -]{8,20}" maxLength={20} placeholder="+91 98765 43210"/></label><label>Date<input required name="date" type="date" min={new Date().toISOString().slice(0,10)}/></label><label>Preferred time<select required name="time" defaultValue=""><option value="" disabled>Select a slot</option>{["6:00 AM","7:00 AM","8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM","7:00 PM","8:00 PM"].map((t)=><option key={t}>{t}</option>)}</select></label>{error && <p className="form-error">{error}</p>}<button className="button button-orange" disabled={busy}>{busy ? "Checking…" : "Check & enquire on WhatsApp"}<ArrowUpRight size={15}/></button><small>We’ll confirm your slot on WhatsApp.</small></form>}</div>;
}
