"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Zap } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container header-container">
        <Link href="/" className="logo">
          <Zap size={28} className="logo-icon" fill="var(--primary)" />
          <span className="logo-text">Ashtech <span className="highlight">electronics</span></span>
        </Link>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Desktop Nav */}
        <nav className={`nav ${isOpen ? "open" : ""}`}>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  className="nav-link"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="header-cta">
            <a href="tel:+1234567890" className="btn btn-primary cta-btn">
              <Phone size={18} className="btn-icon" />
              Emergency Help
            </a>
          </div>
        </nav>
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
          background-color: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          z-index: 1000;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .header.scrolled {
          height: 70px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        @media (prefers-color-scheme: dark) {
          .header {
            background-color: rgba(10, 22, 40, 0.95);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--secondary);
          letter-spacing: -0.5px;
        }

        @media (prefers-color-scheme: dark) {
          .logo { color: white; }
        }

        .highlight {
          color: var(--primary);
        }

        .logo-icon {
          color: var(--primary);
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-list {
          display: flex;
          gap: 2rem;
        }

        .nav-link {
          font-weight: 500;
          color: var(--secondary);
          opacity: 0.8;
          transition: all 0.2s;
          position: relative;
        }

        @media (prefers-color-scheme: dark) {
          .nav-link { color: white; }
        }

        .nav-link:hover {
          opacity: 1;
          color: var(--primary);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--primary);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .header-cta {
          margin-left: 1rem;
        }

        .cta-btn {
          gap: 0.5rem;
          font-size: 0.9rem;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--secondary);
          cursor: pointer;
        }

        @media (prefers-color-scheme: dark) {
          .mobile-toggle { color: white; }
        }

        @media (max-width: 768px) {
          .mobile-toggle {
            display: block;
          }

          .nav {
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            max-height: 0;
            overflow: hidden;
            flex-direction: column;
            background-color: var(--background);
            transition: max-height 0.3s ease-in-out;
            padding: 0;
            gap: 0;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          }

          .nav.open {
            max-height: 100vh;
            padding: 2rem 0;
          }

          .nav-list {
            flex-direction: column;
            align-items: center;
            width: 100%;
            margin-bottom: 2rem;
          }

          .nav-link {
            font-size: 1.25rem;
            padding: 1rem;
            display: block;
          }

          .header-cta {
            margin-left: 0;
          }
        }
      `}</style>
    </header>
  );
}
