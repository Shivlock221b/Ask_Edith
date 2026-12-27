"use client";

import Image from "next/image";
import { useState } from "react";
import { solutions } from "@/data/siteConfig";
import { Dialog } from "./Dialog";
import { Icon } from "./icons";

const slides = [
  {
    id: "overview", label: "Overview", photo: "field-edith", first: "Your AI co-pilot", second: "on the ", highlight: "plant floor.",
    alt: "Illustration of a technician wearing EDITH’s helmet camera and microphone",
    intro: "Spot hazards, check work against SOPs and guide repairs with EDITH’s wearable camera or Android app.",
  },
  {
    ...solutions[0], photo: "service", first: "The right check", second: "at the ", highlight: "machine.",
    alt: "Technician checking the filter on a diesel generator",
    intro: "Guide technicians through approved service checks and keep each reading, part label and retest with the job.",
  },
  {
    ...solutions[1], photo: "aisle", first: "Spot hazards", second: "as you ", highlight: "walk.",
    alt: "A hose crossing a marked factory walkway",
    intro: "Film your round and review potential hazards while you’re still on site. Capture a follow-up photo after the team clears the area.",
  },
  {
    ...solutions[2], photo: "welding", first: "See where work", second: "differs from ", highlight: "the SOP.",
    alt: "A welder working behind a lowered face shield",
    intro: "Compare the job with an approved procedure. EDITH flags possible deviations and asks for a closer look when evidence is missing.",
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const slide = slides[active];

  function step(offset: number) {
    setActive(previous => (previous + slides.length + offset) % slides.length);
  }

  return <section className={"hero hero-" + slide.id} aria-label="EDITH highlights" aria-roledescription="carousel">
    <div className="hero-art" key={slide.photo}>
      <Image src={"/field/" + slide.photo + ".webp"} alt={slide.alt} fill priority={active === 0} unoptimized />
    </div>
    <div className="wrap hero-inner">
      <div className="hero-body">
        <p className="label">Industrial AI platform</p>
        <div className="slide-copy" aria-live="polite" aria-atomic="true">
          <div key={slide.id}>
            <h1>{slide.first}<br />{slide.second}<em>{slide.highlight}</em></h1>
            <p>{slide.intro}</p>
          </div>
        </div>
        <div className="hero-buttons">
          {active === 0
            ? <a className="button primary" href="#contact">Book a demo <Icon name="diagonal" /></a>
            : <a className="button primary" href={"#" + slide.id}>Explore solution <Icon name="down" /></a>}
          <button className="watch" onClick={() => setPlaying(true)}><span><Icon name="play" size={18} /></span> Watch overview</button>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="slide-list" role="group" aria-label="Choose a highlight">
          {slides.map((item, index) => <button key={item.id} onClick={() => setActive(index)}
            aria-label={item.label} aria-pressed={active === index}>
            <span>0{index + 1}</span><strong>{item.label}</strong>
          </button>)}
        </div>
        <div className="slide-controls">
          <button aria-label="Previous highlight" onClick={() => step(-1)}><Icon name="arrow" className="back" /></button>
          <button aria-label="Next highlight" onClick={() => step(1)}><Icon name="arrow" /></button>
        </div>
      </div>
    </div>
    {playing && <Dialog title="EDITH in action" onClose={() => setPlaying(false)}>
      <video src="/field/overview.mp4" aria-label="Captioned EDITH product overview with illustrative scenes and sample records" poster="/field/poster.jpg" playsInline controls autoPlay muted>
        <track kind="descriptions" src="/field/descriptions.vtt" srcLang="en" label="English" />
      </video>
      <a className="transcript" target="_blank" rel="noopener" href="/field/transcript.txt">Read the transcript</a>
    </Dialog>}
  </section>;
}
