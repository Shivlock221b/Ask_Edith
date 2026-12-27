"use client";

import Image from "next/image";
import { useState } from "react";
import { solutions } from "@/data/siteConfig";
import { useAnchor } from "./useAnchor";
import { Icon } from "./icons";

const examples = [
  {
    icon: "tools", title: "Maintenance & field service",
    copy: "When a generator alarm returns, EDITH walks the technician through the approved checks for that model. A filter photo and the retest reading go into the service record.",
    photo: "service", alt: "Technician with an oil filter at a diesel generator",
    action: "View sample service report", status: "Service check", finding: "Capture the filter label and record the oil pressure.",
    after: { photo: "dashboard", alt: "Generator inspection report showing the gauge photograph", status: "Sample report", finding: "The supervisor can compare the 3.2 bar entry with the gauge photo." },
  },
  {
    icon: "focus", title: "Safety observations",
    copy: "Film a safety round with your phone or wearable. EDITH flags visible hazards against site guidance so you can check the scene, confirm a finding and document the fix.",
    photo: "aisle", alt: "A black hose lying across the marked pedestrian aisle",
    action: "Show follow-up photo", status: "Potential trip hazard", finding: "A hose crosses the marked walkway.",
    after: { photo: "clear", alt: "Follow-up view of the cleared walkway", status: "Follow-up evidence", finding: "The new photo shows a clear walkway. Both views stay with the finding." },
  },
  {
    icon: "shield", title: "SOP walkarounds",
    copy: "Choose a standard operating procedure (SOP) and film the job. EDITH checks applicable rules, flags possible deviations and prompts the auditor for evidence that’s still missing.",
    photo: "welding", alt: "A welder with a lowered face shield, with no extinguisher in the camera view",
    action: "Check the next requirement", status: "Shield observed", finding: "The welder’s face shield is down during the weld.",
    after: { photo: "welding", alt: "The camera view shows only the worker and welding bench", status: "Unverified", finding: "The extinguisher is out of view. Capture a wider shot to verify its location." },
  },
] as const;

function Example({ index }: { index: number }) {
  const [followUp, setFollowUp] = useState(false);
  const item = examples[index];
  const result = followUp ? item.after : item;

  return <figure className={"example example-" + result.photo}>
    <div className="example-photo">
      <Image fill unoptimized src={"/field/" + result.photo + ".webp"} alt={result.alt} />
      <span className="example-label">Illustrative example</span>
      {(!followUp || index === 2) && <div className={"detection " + (followUp ? "unverified" : "")} aria-hidden="true">
        <i /><i /><i /><i />
      </div>}
    </div>
    <figcaption>
      <div aria-live="polite">
        <strong><Icon name={followUp && index !== 2 ? "check" : index === 1 ? "alert" : "focus"} size={18} />{result.status}</strong>
        <p>{result.finding}</p>
      </div>
      <button className="text-link" onClick={() => setFollowUp(!followUp)}>
        {followUp ? "Back to check" : item.action}<Icon name={followUp ? "reset" : "arrow"} size={17} />
      </button>
    </figcaption>
  </figure>;
}

export function Solutions() {
  const [active, select] = useAnchor(solutions, 1);
  return <section className="light section solutions" id="solutions" aria-labelledby="solution-title">
    {solutions.map(({ id }) => <span className="anchor" key={id} id={id} />)}
    <div className="wrap">
      <div className="section-heading">
        <div>
          <p className="label">Solutions</p>
          <h2 id="solution-title">EDITH in the field.</h2>
        </div>
        <div className="deployment">
          <Icon name="plant" size={33} />
          <p>Deployed and tested at<br /><strong>UltraTech Cement’s APCW plant</strong></p>
        </div>
      </div>
      <div className="solution-grid">
        <div className="example-select">
          {examples.map(({ icon, title, copy }, index) => <div className="option" key={title}>
            <h3><button aria-expanded={index === active} aria-controls={"details-" + index} onClick={() => select(index)}>
              <Icon name={icon} size={25} />{title}<Icon name={index === active ? "minus" : "plus"} />
            </button></h3>
            <div id={"details-" + index} hidden={index !== active}>
              <p>{copy}</p>
              <a className="text-link" href="#contact">Book a demo <Icon name="diagonal" size={16} /></a>
            </div>
          </div>)}
        </div>
        <Example key={active} index={active} />
      </div>
    </div>
  </section>;
}
