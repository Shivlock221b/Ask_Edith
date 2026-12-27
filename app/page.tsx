import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Platform } from "@/components/Platform";
import { Solutions } from "@/components/Solutions";
import { DemoForm } from "@/components/DemoForm";
import { Navbar } from "@/components/Navbar";
import { Brand, Icon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { products, site, solutions } from "@/data/siteConfig";

const steps = [
  { icon: "book", title: "Add your procedures", copy: "Upload approved SOPs, manuals and site guidelines to the knowledge library. Your plant admin controls who can access them." },
  { icon: "camera", title: "Capture the work", copy: "Film a round or follow a service checklist. EDITH links findings to the relevant moment and prompts your team when a check needs more evidence." },
  { icon: "report", title: "Review and report", copy: "Confirm or dismiss each finding. Export the reviewed report with supporting photos, readings and references for the next shift." },
] as const;

export default function Home() {
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Navbar />
    <main id="main">
      <Hero />
      <Solutions />
      <Platform />
      <section className="section light workflow" id="how-it-works">
        <div className="wrap">
          <p className="label">How it works</p>
          <h2>From site rules to a reviewed report.</h2>
          <Reveal className="steps">
            {steps.map(({ icon, title, copy }, i) => <article key={title}>
              <div><Icon name={icon} size={30} /><span>0{i + 1}</span></div>
              <h3>{title}</h3><p>{copy}</p>
            </article>)}
          </Reveal>
          <Reveal className="draft">
            <div className="draft-art"><Image fill src="/field/log.webp" alt="Technician consulting a paper service record beside a generator" unoptimized /></div>
            <div>
              <p className="label">SOP creation</p>
              <h3>Turn a demonstration into a draft SOP.</h3>
              <p>Record an experienced technician explaining the job. EDITH combines narration, video and photos into a step-by-step draft in your format. Your team edits and approves it before use.</p>
              <a className="text-link" href="#contact">See SOP creation <Icon name="diagonal" size={17} /></a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="about light" id="about">
        <div className="wrap about-inner">
          <div><p className="label">About us</p><h2>Built in India.</h2></div>
          <div className="founder">
            <Image width={112} height={112} src="/media/shivam.jpg" alt="Shivam Tiwari" />
            <div>
              <h3>Shivam Tiwari <span>Founder, EDITH</span></h3>
              <p>Shivam built EDITH’s first wearable and its firmware. Today, Kaydaar Enterprises develops EDITH for the technicians, auditors and supervisors who keep industrial sites running.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="section contact">
        <div className="wrap contact-grid">
          <div>
            <p className="label">Book a demo</p>
            <h2>Bring EDITH to <br />your plant.</h2>
            <p>Choose a job your team handles every day. We’ll show you how EDITH supports the work and what your supervisor sees afterwards.</p>
            <a className="text-link" href={"mailto:" + site.email}><Icon name="mail" /> {site.email}</a>
          </div>
          <DemoForm />
        </div>
      </section>
    </main>
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div><Brand /><p>Industrial safety and maintenance</p></div>
          <div><strong>Solutions</strong>{solutions.map(s => <a key={s.id} href={"#" + s.id}>{s.label}</a>)}</div>
          <div><strong>Platform</strong>{products.map(s => <a key={s.id} href={"#" + s.id}>{s.label}</a>)}</div>
          <div><strong>Company</strong><a href="#about">About us</a><a href="#contact">Book a demo</a><a href={site.workspace}>Workspace sign in <Icon name="diagonal" size={14} /></a></div>
        </div>
        <div className="footnote">
          <span>© {new Date().getFullYear()} Kaydaar Enterprises</span>
          <a href="/privacy">Website privacy</a><a href={site.appPrivacy}>App privacy</a><a href={site.deleteAccount}>Account deletion</a>
        </div>
        <p className="fineprint">Product and field scenes are illustrations. Screens show sample data. AI findings require human review. Always follow your site’s approved procedures.</p>
      </div>
    </footer>
  </>;
}
