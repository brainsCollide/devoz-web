"use client";

import { useState } from "react";
import { Send, ArrowUpRight } from "lucide-react";
import { waUrl } from "@/lib/wa";

const input = "h-12 w-full rounded-xl border border-line bg-white px-4 text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";

export default function ContactSection({ settings, options }) {
  const [type, setType] = useState(options[0]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const disabled = !form.name || !form.email || !form.message;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const text = `Halo, aku ${form.name}\n\nEmail: ${form.email}\nJenis proyek: ${type}\n\nKebutuhan:\n${form.message}`;
    window.open(waUrl(settings, text), "_blank");
  }

  const rows = [
    { k: "WhatsApp", v: `+${settings.whatsapp}`, href: waUrl(settings, "Halo DevOz, aku mau konsultasi website."), note: "Respon tercepat" },
    { k: "Email", v: settings.email, href: `mailto:${settings.email}?subject=Konsultasi Website`, note: "Lebih santai" },
    settings.instagram && { k: "Instagram", v: "@devoz.dev", href: settings.instagram, note: "Intip update" },
  ].filter(Boolean);

  return (
    <section className="section-y">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label">Langsung aja</p>
          <ul className="mt-6 border-t border-line">
            {rows.map((r) => (
              <li key={r.k}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-b border-line py-6">
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-mute">{r.k} · {r.note}</span>
                    <span className="mt-1.5 block break-all text-xl font-semibold tracking-tight text-navy transition group-hover:text-brand">{r.v}</span>
                  </span>
                  <ArrowUpRight className="shrink-0 text-mute transition group-hover:text-brand" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-6 rounded-[20px] border border-line bg-surface p-6 md:p-10 lg:col-span-7">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-ink">Nama<input className={input} placeholder="Nama kamu" value={form.name} onChange={set("name")} /></label>
            <label className="flex flex-col gap-2 text-sm font-medium text-ink">Email<input type="email" className={input} placeholder="kamu@email.com" value={form.email} onChange={set("email")} /></label>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium text-ink">Jenis proyek</span>
            <div className="flex flex-wrap gap-2">
              {options.map((o) => (
                <button key={o} type="button" onClick={() => setType(o)} className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${type === o ? "border-navy bg-navy text-white" : "border-line bg-white text-ink2 hover:border-navy"}`}>{o}</button>
              ))}
            </div>
          </div>
          <label className="flex flex-col gap-2 text-sm font-medium text-ink">
            Ceritain kebutuhanmu
            <textarea className="min-h-[130px] resize-none rounded-xl border border-line bg-white p-4 text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" placeholder="Tujuan websitenya apa, deadline kapan, atau lagi ada kendala apa..." value={form.message} onChange={set("message")} />
          </label>
          <button type="submit" disabled={disabled} className={`flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${disabled ? "cursor-not-allowed bg-line text-mute" : "bg-brand text-white hover:bg-navy active:scale-[0.98]"}`}>
            Kirim via WhatsApp <Send size={16} />
          </button>
          <p className="text-center font-mono text-[11px] text-mute">Form ini bakal kebuka di WhatsApp, tinggal kamu kirim.</p>
        </form>
      </div>
    </section>
  );
}
