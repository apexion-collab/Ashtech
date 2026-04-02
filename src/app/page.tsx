"use client";

import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Sun, Zap, ShieldAlert, Settings, Wrench, ShieldCheck, Clock, Award } from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  const services = [
    {
      title: "Solar Installation",
      description: "Harness the power of the sun with our professional solar panel installations. Efficient, sustainable, and custom-designed for your property.",
      icon: Sun,
      href: "/services#solar",
      delay: 0.1
    },
    {
      title: "Wiring & Rewiring",
      description: "Full residential and commercial wiring services including safety audits, complete property rewiring, and new construction installation.",
      icon: Zap,
      href: "/services#wiring",
      delay: 0.2
    },
    {
      title: "Panel Upgrades",
      description: "Modernize your electrical capacity. We handle main breaker panel upgrades to ensure your home can handle all modern electronics and appliances safely.",
      icon: Settings,
      href: "/services#panel",
      delay: 0.3
    },
    {
      title: "Emergency Service",
      description: "Available 24/7 for urgent electrical issues. From power outages to hazardous sparking, our quick response team is ready to help.",
      icon: ShieldAlert,
      href: "/services#emergency",
      delay: 0.4
    },
    {
      title: "Electrical Repairs",
      description: "Fault detection and repairs for outlets, lighting, and circuits. No job is too small for our expert certified electricians.",
      icon: Wrench,
      href: "/services#repairs",
      delay: 0.5
    },
    {
      title: "Commercial Expert",
      description: "Expertise in high-voltage industrial systems, large-scale office electrical layouts, and custom commercial lighting controls.",
      icon: ShieldCheck,
      href: "/services",
      delay: 0.6
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "We're always on call for any electrical emergency."
    },
    {
      icon: ShieldCheck,
      title: "Certified Experts",
      description: "Fully licensed, bonded, and insured professionals."
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "We stand behind our work with a full satisfaction guarantee."
    }
  ];

  return (
    <div className={styles.main}>
      <HeroSection />

      {/* Services Section */}
      <section className={`section-padding ${styles.bgSlate}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Our Expert Services</h2>
            <p className={styles.sectionSubtitle}>
              From solar to sparking outlets, we've got you covered with 
              professional-grade electrical work.
            </p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container">
          <div className={styles.featuresLayout}>
            <div className={styles.featuresContent}>
              <h2 className={styles.sectionTitle}>Why Ashtech Electronics?</h2>
              <p className={styles.sectionSubtitle}>
                We've built our reputation on reliability and excellence. 
                Whether it's a simple fix or a major solar project, we treat 
                every job with the same professional standard.
              </p>
              
              <div className={styles.featuresList}>
                {features.map((feature, index) => (
                  <div key={index} className={styles.featureItem}>
                    <div className={styles.featureIcon}>
                      <feature.icon size={24} />
                    </div>
                    <div>
                      <h4 className={styles.featureTitle}>{feature.title}</h4>
                      <p className={styles.featureDesc}>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.featuresImg}>
              <div className={styles.imgWrapper}></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Full Width */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <div className="container">
            <h2 className={styles.ctaTitle}>Ready to start your electrical project</h2>
            <p className={styles.ctaDesc}>Get in touch with us today for consultation</p>
            <div className={styles.ctaActions}>
              <a href="/contact" className={`btn btn-primary ${styles.ctaBtn}`}>Contact Us Today</a>
              <a href="tel:+263784094268" className={`btn btn-secondary ${styles.ctaBtn}`}>Call +263 784 094 268</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
