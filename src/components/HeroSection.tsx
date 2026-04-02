"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Sun, ShieldCheck } from "lucide-react";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroBadge}
          >
            <Zap size={16} fill="var(--primary)" />
            <span>Trusted Electrical Experts</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={styles.heroTitle}
          >
            Powering Your Future with <span className={styles.highlight}>Precision & Care</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={styles.heroSubtitle}
          >
            From solar installations to emergency wiring, Ashtech Electronics 
            delivers safe, reliable, and sustainable electrical solutions FOR 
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
              <ArrowRight size={20} className="btn-icon" />
            </a>
            <a href="/contact" className={`btn btn-secondary ${styles.heroBtn}`}>
              Get a Free Quote
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className={styles.heroStats}
          >
            <div className={styles.statItem}>
              <Sun size={24} className={styles.statIcon} />
              <div>
                <strong>500+</strong>
                <span>Solar Installs</span>
              </div>
            </div>
            <div className={styles.statItem}>
              <ShieldCheck size={24} className={styles.statIcon} />
              <div>
                <strong>15+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualBackground}></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={styles.visualImg}
          >
            {/* Using a placeholder gradient for now, can be replaced with an image later */}
            <div className={styles.imgPlaceholder}></div>
            <div className={`${styles.floatingCard} ${styles.solarCard}`}>
              <Sun className={styles.cardIcon} />
              <span>Solar Experts</span>
            </div>
            <div className={`${styles.floatingCard} ${styles.electricalCard}`}>
              <Zap className={styles.cardIcon} />
              <span>24/7 Support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
