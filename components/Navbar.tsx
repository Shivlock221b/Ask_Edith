"use client";

import { useEffect, useRef, useState } from "react";
import { products, site, solutions } from "@/data/siteConfig";
import { Brand, Icon } from "./icons";

const groups = [
  { title: "Solutions", items: solutions },
  { title: "Platform", items: products },
];

export function Navbar() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  function close() {
    setMenu(false);
    setActive("");
  }

  useEffect(() => {
    if (!menu && !active) return;
    function outside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (menu) toggle.current?.focus();
        else nav.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        close();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, active]);

  const login = <a className="sign-in" href={site.workspace}>Sign in <Icon name="diagonal" size={15} /></a>;

  return <header className="site-header">
    <nav className="wrap header-inner" ref={nav} aria-label="Main"
      onClick={event => { if ((event.target as HTMLElement).closest("a")) close(); }}>
      <Brand />
      <div className="nav-actions">
        {login}
        <a className="button primary header-cta" href="#contact">Book a demo <Icon name="diagonal" size={16} /></a>
        <button ref={toggle} className="hamburger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}
          aria-controls="navigation" onClick={() => { setMenu(!menu); setActive(""); }}>
          <Icon name={menu ? "close" : "menu"} size={26} />
        </button>
      </div>
      <div className="nav-links" id="navigation" data-open={menu}>
        {groups.map(({ title, items }) => <div className="nav-group" key={title}>
          <button aria-expanded={title === active} aria-controls={title + "-links"}
            onClick={() => setActive(title === active ? "" : title)}>{title} <Icon name="chevron" size={14} /></button>
          <div className="nav-dropdown" id={title + "-links"} hidden={title !== active}>
            {items.map(({ label, id }) => <a key={id} href={"#" + id}>{label} <Icon name="arrow" size={17} /></a>)}
          </div>
        </div>)}
        <a href="#how-it-works">How it works</a>
        <a href="#about">About us</a>
        {login}
      </div>
    </nav>
  </header>;
}
