"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.ctaStrip}>
        <div className={`container ${styles.ctaStripInner}`}>
          <a href="mailto:info@ashtech.co.zw" className={styles.ctaItem}>
            <Mail size={24} className={styles.ctaIcon} />
            <div>
              <p className={styles.ctaLabel}>Email</p>
              <p className={styles.ctaText}>info@ashtech.co.zw</p>
            </div>
          </a>

          <a href="tel:+263784094268" className={styles.ctaItem}>
            <Phone size={24} className={styles.ctaIcon} />
            <div>
              <p className={styles.ctaLabel}>Phone</p>
              <p className={styles.ctaText}>+263 784 094 268</p>
            </div>
          </a>

          <div className={styles.ctaItem}>
            <MapPin size={24} className={styles.ctaIcon} />
            <div>
              <p className={styles.ctaLabel}>Find Us</p>
              <p className={styles.ctaText}>Hwange, Zimbabwe</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoText}>Ashtech <span className={styles.highlight}>Electronics</span></span>
          </Link>
          <p className={styles.brandDesc}>
            Professional electrical services for residential and commercial needs. 
            
          </p>
          <div className={styles.socialIcons}>
            <a href="https://wa.me/263784094268" target="_blank" rel="noopener noreferrer" className={styles.socialLink} title="WhatsApp">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.399-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
            <a href="#" className={styles.socialLink} title="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
            <a href="#" className={styles.socialLink} title="TikTok">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.26 1.76-.23.76-.11 1.62.35 2.27.57.81 1.61 1.25 2.58 1.1 1-.12 1.85-.93 2.05-1.92.04-.33.05-.67.05-1.01V.02h.01z"/></svg>
            </a>
          </div>
        </div>

        <nav className={styles.footerLinks}>
          <h4 className={styles.footerTitle}>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav className={styles.footerServices}>
          <h4 className={styles.footerTitle}>Services</h4>
          <ul>
            <li><Link href="/services#solar">Solar Installation</Link></li>
            <li><Link href="/services#wiring">Wiring & Rewiring</Link></li>
            <li><Link href="/services#panel">Panel Upgrades</Link></li>
            <li><Link href="/services#emergency">Emergency Service</Link></li>
            <li><Link href="/services#repairs">Electrical Repairs</Link></li>
          </ul>
        </nav>

        <div className={styles.footerContact}>
          <h4 className={styles.footerTitle}>Contact Us</h4>
          <div className={styles.contactItem}>
            <Phone size={18} className={styles.contactIcon} />
            <a href="tel:+1234567890">+263 784 094 268</a>
          </div>
          <div className={styles.contactItem}>
            <Mail size={18} className={styles.contactIcon} />
            <a href="mailto:info@ashtech-elec.com">info@ashtech.co.zw</a>
          </div>
          <div className={styles.contactItem}>
            <MapPin size={18} className={styles.contactIcon} />
            <span>Hwange, Zimbabwe</span>
          </div>
        </div>
      </div>

      <div className={`container ${styles.footerBottom}`}>
        <p>&copy; {currentYear} Ashtech Electronics. All rights reserved.</p>
      </div>
    </footer>
  );
}
