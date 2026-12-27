"use client";

import { useState, type FormEvent } from "react";
import { site, solutions } from "@/data/siteConfig";
import { Icon } from "./icons";

export function DemoForm() {
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const [fallback, setFallback] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const body = [data.name + " · " + data.company, data.email, data.industry, data.workforce, data.interest, data.message].join("\n");
    const mailto = "mailto:" + site.email + "?subject=EDITH%20demo%20request&body=" + encodeURIComponent(body);
    setState("busy");
    setFallback("");
    try {
      const result = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
      });
      const reply = await result.json();
      if (result.status === 400) {
        setMessage(reply.error);
        setState("failed");
        return;
      }
      if (!result.ok || !reply.ok) throw new Error("Unavailable");
      setState("sent");
    } catch {
      setMessage("We couldn’t confirm your request. Try again or send your details by email.");
      setFallback(mailto);
      setState("failed");
    }
  }

  if (state === "sent") return <div className="form-confirmation" role="status">
    <Icon name="check" size={40} />
    <h3>Thanks for your interest.</h3>
    <p>We’ve received your request. The EDITH team will email you to arrange a demo.</p>
    <button className="text-link" onClick={() => setState("idle")}>Send another request <Icon name="arrow" size={16} /></button>
  </div>;

  return <form className="demo-form" onSubmit={submit} method="post" action="/api/demo"
    onChange={() => { if (state === "failed") setState("idle"); }}>
    <input hidden name="website" autoComplete="off" tabIndex={-1} aria-label="Leave blank" />
    <label>Full name<input name="name" autoComplete="name" placeholder="Your name" maxLength={120} required /></label>
    <label>Work email<input type="email" name="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required /></label>
    <label>Company<input name="company" autoComplete="organization" placeholder="Company name" maxLength={160} required /></label>
    <label>Area of interest<select name="interest">
      <option>Full platform</option>
      {solutions.map(s => <option key={s.id}>{s.label}</option>)}
      <option>Wearable camera</option>
      <option>SOP creation</option>
    </select></label>
    <label>Industry <span>(optional)</span><input name="industry" placeholder="e.g. Manufacturing" maxLength={100} /></label>
    <label>Workforce size <span>(optional)</span><select name="workforce" defaultValue="">
      <option value="">Select a range</option>
      {["1–49", "50–249", "250–999", "1,000–4,999", "5,000+"].map(range => <option key={range}>{range}</option>)}
    </select></label>
    <label className="wide">What would you like to see? <span>(optional)</span>
      <textarea name="message" placeholder="Tell us about a task or inspection at your site." maxLength={1500} rows={3} />
    </label>
    <p className="form-notice wide">We use these details to respond to your enquiry. <a href="/privacy">Privacy notice</a></p>
    {state === "failed" && <p role="alert" className="wide form-error">{message} {fallback && <a href={fallback}>Open email draft</a>}</p>}
    <button className="button primary" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Request demo"} <Icon name="diagonal" size={18} /></button>
  </form>;
}
