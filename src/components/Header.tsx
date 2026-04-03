"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Header.module.css";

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

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1,
        when: "afterChildren",
      },
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    closed: { opacity: 0, x: 50 },
    open: { opacity: 1, x: 0 },
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      {/* Top bar: contact details */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topContact}>
            <a href="mailto:info@ashtech.co.zw" className={styles.topContactItem}>
              <Mail size={16} className={styles.topContactIcon} />
              <span>info@ashtech.co.zw</span>
            </a>
            <a href="tel:+263784094268" className={styles.topContactItem}>
              <Phone size={16} className={styles.topContactIcon} />
              <span>+263 784 094 268</span>
            </a>
            <span className={styles.topContactItem}>
              <MapPin size={16} className={styles.topContactIcon} />
              <span>Hwange, Zimbabwe</span>
            </span>
          </div>
        </div>
      </div>

      {/* Nav bar */}
      <div className={styles.navBar}>
        <div className={`container ${styles.navBarInner}`}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoText}>
              Ashtech <span className={styles.highlight}>Electronics</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className={`${styles.nav} ${styles.desktopNav}`}>
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Toggle */}
          <button className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.nav
                initial="closed"
                animate="open"
                exit="closed"
                variants={menuVariants}
                className={`${styles.nav} ${styles.mobileNav}`}
              >
                <div className="container">
                  <ul className={styles.navList}>
                    {navLinks.map((link) => (
                      <motion.li key={link.name} variants={itemVariants}>
                        <Link
                          href={link.href}
                          className={styles.navLink}
                          onClick={() => setIsOpen(false)}
                        >
                          {link.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
