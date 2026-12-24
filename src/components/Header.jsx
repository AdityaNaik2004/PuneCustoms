import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#inventory", label: "Inventory" },
  { href: "#sell", label: "Sell Your Car" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#home" className="logo">Pune<span>Customs</span></a>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <nav className={`main-nav ${open ? "open" : ""}`}>
          {links.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
