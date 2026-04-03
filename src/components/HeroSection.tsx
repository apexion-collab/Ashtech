"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Sun, ShieldCheck } from "lucide-react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className="hero-content">
          

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroTitle}
          >
            Powering Your Home with <span className={styles.highlight}>Precision & Reliabilty</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={styles.heroSubtitle}
          >
            From solar installations to repairs, Ashtech Electronics 
            delivers safe, reliable and sustainable electrical solutions for 
            your home and business.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className={styles.heroActions}
          >
            <a href="/services" className={`btn btn-primary ${styles.heroBtn}`}>
              Explore Services
            </a>
            <a href="/contact" className={`btn btn-secondary ${styles.heroBtn}`}>
              Get a Quote
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className={styles.heroStats}
          >
            
          </motion.div>
        </div>

      </div>
    </section>
  );
}
