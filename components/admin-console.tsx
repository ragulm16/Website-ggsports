"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Check, ChevronDown, CirclePlus, ImagePlus, LogOut, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { collectionLabels, collections, type Collection, type ContentItem } from "@/lib/types";

type Draft = { id?: string; title: string; slug: string; description: string; image_url: string; status: "draft"|"published"; dataText: string };
const blank = (): Draft => ({ title: "", slug: "", description: "", image_url: "", status: "draft", dataText: "{}" });
const slugify = (v: string) => v.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const detailFields: Record<Collection, [string, string][]> = {
  events: [["date","Event date"],["location","Location"],["tag","Label"],["prize","Prize / highlights"]],
  classes: [["ages","Age group"],["days","Training days"],["time","Class time"],["price","Monthly fee"],["level","Skill level"]],
  schedules: [["days","Days"],["time","Time"],["location","Location"],["category","Schedule type"]],
  grounds: [["location","Location"],["price","Price per hour"],["facilities","Facilities"],["size","Ground size"]],
  products: [["price","Price"],["category","Product category"],["badge","Product label"]],
  services: [["detail","Service detail"]],
};
function readDetails(value: string): Record<string, unknown> { try { const parsed = JSON.parse(value); return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {}; } catch { return {}; } }

export function AdminConsole() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(""); const [busy, setBusy] = useState(false);
  const [section, setSection] = useState<Collection>("events"); const [items, setItems] = useState<ContentItem[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null); const [notice, setNotice] = useState(""); const [error, setError] = useState("");

  const loadItems = useCallback(async () => {
    const res = await fetch(`/api/admin/${section}`);
    if (res.status === 401) { setLoggedIn(false); return; }
    const result = await res.json(); if (!res.ok) { setLoggedIn(true); throw new Error(result.error); }
    setItems(result.items); setLoggedIn(true);
  }, [section]);
  useEffect(() => { loadItems().catch((e) => setError(e.message)); }, [loadItems]);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setLoginError("");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const result = await res.json(); setBusy(false);
    if (!res.ok) { setLoginError(result.error); return; }
    setLoggedIn(true); setPassword(""); await loadItems();
  }
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!draft) return; setBusy(true); setError(""); setNotice("");
    try {
      let data: Record<string, unknown>; try { data = JSON.parse(draft.dataText); if (!data || Array.isArray(data) || typeof data !== "object") throw new Error(); } catch { throw new Error("Extra details must be a valid JSON object."); }
      const body = { ...(draft.id ? { id: draft.id } : {}), title: draft.title.trim(), slug: draft.slug.trim(), description: draft.description.trim(), image_url: draft.image_url || null, status: draft.status, data };
      const res = await fetch(`/api/admin/${section}`, { method: draft.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const result = await res.json(); if (!res.ok) throw new Error(result.error);
      setDraft(null); setNotice(draft.status === "published" ? "Published. Your website now shows the latest changes." : "Draft saved."); await loadItems();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save."); } finally { setBusy(false); }
  }
  function edit(item: ContentItem) { setDraft({ id: item.id, title: item.title, slug: item.slug, description: item.description || "", image_url: item.image_url || "", status: item.status, dataText: JSON.stringify(item.data || {}, null, 2) }); setError(""); }
  function updateDetail(key: string, value: string) { setDraft((old) => { if (!old) return old; const details = readDetails(old.dataText); details[key] = value; return { ...old, dataText: JSON.stringify(details, null, 2) }; }); }
  async function remove(item: ContentItem) {
    if (!window.confirm(`Delete “${item.title}” permanently?`)) return;
    const res = await fetch(`/api/admin/${section}?id=${encodeURIComponent(item.id)}`, { method: "DELETE" }); const result = await res.json();
    if (!res.ok) { setError(result.error); return; } setNotice("Item deleted."); await loadItems();
  }
  async function upload(file?: File) {
    if (!file) return; setBusy(true); setError("");
    try { const form = new FormData(); form.set("file", file); const res = await fetch("/api/admin/upload", { method: "POST", body: form }); const result = await res.json(); if (!res.ok) throw new Error(result.error); setDraft((old) => old ? { ...old, image_url: result.url } : old); }
    catch (e) { setError(e instanceof Error ? e.message : "Upload failed."); } finally { setBusy(false); }
  }
  async function logout() { await fetch("/api/admin/logout", { method: "POST" }); setLoggedIn(false); setItems([]); setDraft(null); }

  if (loggedIn === null) return <div className="admin-loading"><span className="spinner"/> Loading your dashboard…</div>;
  if (!loggedIn) return <div className="admin-login"><div className="admin-login-brand"><Brand/><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to site</Link></div><div className="admin-login-card"><span className="eyebrow">GADA GRIME SPORTS · ADMIN</span><h1>Welcome <em>back.</em></h1><p>Sign in to manage your website.</p><form onSubmit={login}><label>Email address<input required type="email" autoComplete="username" value={email} onChange={(e)=>setEmail(e.target.value)}/></label><label>Password<input required type="password" autoComplete="current-password" value={password} onChange={(e)=>setPassword(e.target.value)}/></label>{loginError && <p className="form-error">{loginError}</p>}<button className="button button-orange" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></form><small>Admin access is granted by your site administrator.</small></div></div>;

  return <div className="admin-shell"><aside className="admin-sidebar"><Brand/><div className="admin-nav-label">MANAGE</div>{collections.map((key) => <button key={key} className={key === section ? "selected" : ""} onClick={()=>{setSection(key);setDraft(null);setNotice("");}}>{collectionLabels[key]}<ChevronDown size={13}/></button>)}<div className="admin-sidebar-bottom"><Link href="/" target="_blank"><ArrowLeft size={15}/> View website</Link><button onClick={logout}><LogOut size={15}/> Sign out</button></div></aside>
    <section className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">CONTENT MANAGER</span><h1>{collectionLabels[section]}</h1></div><button className="button button-orange" onClick={()=>{setDraft(blank());setError("");setNotice("");}}><Plus size={17}/> Add new</button></header>
      {(notice || error) && <div className={error ? "admin-alert error" : "admin-alert"}>{error || notice}<button onClick={()=>{setError("");setNotice("");}}><X size={15}/></button></div>}
      <div className="admin-content-layout"><div className="admin-list"><div className="admin-list-head"><span>{items.length} ITEM{items.length === 1 ? "" : "S"}</span><span>STATUS</span></div>{items.map((item) => <article className="admin-item" key={item.id}><div className="admin-item-thumb" style={{backgroundImage:item.image_url ? `url('${item.image_url}')` : "none"}}>{!item.image_url && <ImagePlus/>}</div><div className="admin-item-copy"><h3>{item.title}</h3><small>/{item.slug}</small></div><span className={`status-badge ${item.status}`}>{item.status === "published" ? <><Check size={12}/> Live</> : "Draft"}</span><div className="admin-item-actions"><button aria-label="Edit" onClick={()=>edit(item)}><Pencil size={16}/></button><button aria-label="Delete" onClick={()=>remove(item)}><Trash2 size={16}/></button></div></article>)}{!items.length && <div className="admin-empty"><CirclePlus/><h3>Nothing here yet</h3><p>Add your first item to get started.</p></div>}</div>
      {draft && <form className="admin-editor" onSubmit={save}><div className="editor-header"><div><span className="eyebrow">{draft.id ? "EDIT ITEM" : "NEW ITEM"}</span><h2>{draft.id ? "Make it yours." : "Add to the line-up."}</h2></div><button type="button" onClick={()=>setDraft(null)} aria-label="Close"><X/></button></div>
        <label>Title<input required maxLength={120} value={draft.title} onChange={(e)=>{const title=e.target.value;setDraft((d)=>d?{...d,title,...(!d.id && !d.slug ? {slug:slugify(title)}:{})}:d)}}/></label>
        <label>Page slug<div className="slug-input"><span>/</span><input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={draft.slug} onChange={(e)=>setDraft((d)=>d?{...d,slug:e.target.value}:d)}/></div></label>
        <label>Description<textarea rows={3} maxLength={1500} value={draft.description} onChange={(e)=>setDraft((d)=>d?{...d,description:e.target.value}:d)}/></label>
        <label>Cover image URL<input value={draft.image_url} onChange={(e)=>setDraft((d)=>d?{...d,image_url:e.target.value}:d)} placeholder="https://…"/></label>
        <label className="upload-button"><ImagePlus size={15}/> Upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={(e)=>upload(e.target.files?.[0])}/><small>JPG, PNG or WebP · max 5 MB</small></label>
        {draft.image_url && <div className="editor-preview" style={{backgroundImage:`url('${draft.image_url}')`}}/>}
        <div className="admin-detail-fields"><span className="admin-field-label">ITEM DETAILS</span><div className="admin-detail-grid">{detailFields[section].map(([key,label])=><label key={key}>{label}<input value={String(readDetails(draft.dataText)[key] ?? "")} onChange={(e)=>updateDetail(key,e.target.value)} placeholder={label}/></label>)}</div></div>
        <details className="advanced-details"><summary>Advanced details</summary><label>Extra item details (JSON)<textarea className="json-textarea" rows={6} value={draft.dataText} onChange={(e)=>setDraft((d)=>d?{...d,dataText:e.target.value}:d)}/></label></details>
        <label>Visibility<select value={draft.status} onChange={(e)=>setDraft((d)=>d?{...d,status:e.target.value as "draft"|"published"}:d)}><option value="draft">Draft — hidden from website</option><option value="published">Published — visible on website</option></select></label>
        <div className="editor-actions"><button type="button" className="button button-subtle" onClick={()=>setDraft(null)}>Cancel</button><button className="button button-orange" disabled={busy}>{busy ? "Saving…" : <><Save size={16}/> Save changes</>}</button></div>
      </form>}
      </div><p className="admin-footnote">Changes you publish appear on the website automatically.</p>
    </section></div>;
}
