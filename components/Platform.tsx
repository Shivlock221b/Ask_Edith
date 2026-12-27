"use client";

import { useState } from "react";
import Image from "next/image";
import { products } from "@/data/siteConfig";
import { Icon } from "./icons";
import { useAnchor } from "./useAnchor";
import { Dialog } from "./Dialog";

const details = [
  {
    title: "Keep both hands on the job.",
    description: "The helmet-mounted camera and microphone let technicians document a job as they work. Say “EDITH, capture” to save a part label or a gauge reading.",
    features: ["12 MP camera and voice capture", "Spoken prompts for service checks", "Photos and notes linked to the job"],
    photo: "helmet", caption: "EDITH wearable · Product illustration", alt: "Illustration of a hard hat fitted with the EDITH 12 MP camera and boom microphone",
  },
  {
    title: "Start with the phone you have.",
    description: "Run a safety round, follow an inspection checklist or film an SOP walkaround from an Android phone. The app works without a wearable.",
    features: ["Live findings during recording", "Photos, readings and narrated video", "A shared workspace for field teams"],
    photo: "workspace", caption: "Android app · Sample workspace", alt: "EDITH Android workspace with observation, SOP and inspection tools",
  },
  {
    title: "Review the evidence behind a finding.",
    description: "Supervisors can compare readings with photos, replay a flagged moment and check the relevant procedure before deciding what to include in the report.",
    features: ["Timestamped photos and clips", "Report review and export", "Plant access and library permissions"],
    photo: "dashboard", caption: "Web dashboard · Sample service report", alt: "EDITH supervisor dashboard with a service record and gauge photograph",
  },
];

export function Platform() {
  const [active, select] = useAnchor(products, 0);
  const [zoom, setZoom] = useState(false);
  const product = details[active];
  const src = "/field/" + product.photo + ".webp";
  return <section id="platform" className="platform section" aria-labelledby="platform-heading">
    {products.map(({ id }) => <span className="anchor" id={id} key={id} />)}
    <div className="wrap">
      <div className="section-heading">
        <div><p className="label">The platform</p><h2 id="platform-heading">Inside EDITH.</h2></div>
        <div className="product-buttons" role="group" aria-label="Explore products">
          {products.map(({ id, label }, index) => <button key={id} aria-pressed={active === index}
            onClick={() => select(index)}>{label}</button>)}
        </div>
      </div>
      <div className="product-layout" key={product.photo}>
        <button className={"product-photo view-" + product.photo} onClick={() => setZoom(true)} aria-label={"Enlarge " + product.caption}>
          <Image src={src} fill alt={product.alt} unoptimized />
          {product.photo === "workspace" && <>
            <Image src="/field/inspection.webp" className="second-phone" fill alt="" unoptimized />
            <Image src="/field/walkaround.webp" className="third-phone" fill alt="" unoptimized />
          </>}
          <span><Icon name="expand" /></span>
          <small>{product.caption}</small>
        </button>
        <div className="product-copy" aria-live="polite">
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <ul>{product.features.map(feature => <li key={feature}><Icon name="check" size={19} />{feature}</li>)}</ul>
          <a className="text-link" href="#contact">Request a walkthrough <Icon name="diagonal" size={17} /></a>
        </div>
      </div>
    </div>
    {zoom && <Dialog title={product.caption} onClose={() => setZoom(false)}>
      <div className="zoom-panel"><Image src={src} fill alt={product.alt} unoptimized /></div>
    </Dialog>}
  </section>;
}
