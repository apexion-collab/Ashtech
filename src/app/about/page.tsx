"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, Zap, Heart, Trophy, Users } from "lucide-react";
import styles from "./page.module.css";

export default function AboutPage() {
  const missionImages = [
    "/assets/solarinstall.jpeg",
    "/assets/team.jpeg",
    "/assets/teamroof.jpeg",
  ];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % missionImages.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [missionImages.length]);

  const values = [
    {
      icon: ShieldCheck,
      title: "Safety First",
      description: "We never compromise on safety standards. Every project follows strict electrical codes for your protection."
    },
    {
      icon: Zap,
      title: "Efficiency",
      description: "Our solutions are designed to optimize your energy consumption and reduce long-term costs."
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We provide honest assessments and fair pricing. No hidden fees, just professional service."
    },
    {
      icon: Trophy,
      title: "Excellence",
      description: "We aim for perfection in every wire we pull and every panel we install."
    }
  ];

  const teamMembers = [
    {
      name: "Team Member 1",
      role: "Chief Electrician",
      photo: "/images/team1.jpg" // User to add photo
    },
    {
      name: "Team Member 2",
      role: "Solar Specialist",
      photo: "/images/team2.jpg" // User to add photo
    },
    {
      name: "Team Member 3",
      role: "Project Manager",
      photo: "/images/team3.jpg" // User to add photo
    },
    {
      name: "Team Member 4",
      role: "Maintenance Lead",
      photo: "/images/team4.jpg" // User to add photo
    }
  ];

  return (
    <div className={styles.aboutPage}>
      {/* Hero Header */}
      <section className={`${styles.aboutHeader} section-padding`}>
        <div className="container">
          <h1 className={styles.pageTitle}>About <span className={styles.highlight}>Ashtech Electronics</span></h1>
          <p className={styles.pageSubtitle}>
            Reliable. Safe. Professional. Your trusted electrical partners for over 15 years.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="section-padding">
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyContent}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.storyText}>
              At Ashtech Electronics, our mission is to provide cutting-edge 
              electrical solutions that empower homes and businesses. We started 
              as a small family-owned wiring service and have grown into a 
              full-service provider including advanced solar installations 
              and large-scale commercial infrastructures.
            </p>
            <p className={styles.storyText}>
              Our growth is built on a foundation of trust. We understand that 
              electrical work isn't just about functionality—it's about the safety 
              and comfort of your loved ones and the productivity of your business.
            </p>
            
            <div className={styles.experienceBadge}>
              <span className={styles.years}>15+</span>
              <span className={styles.label}>Years of Electrical Excellence</span>
            </div>
          </div>
          
          <div className={styles.storyVisual}>
            <div className={styles.imgFrame}>
              {missionImages.map((image, index) => (
                <div
                  key={image}
                  className={`${styles.slideImage} ${index === activeSlide ? styles.slideActive : ""}`}
                  style={{ backgroundImage: `url('${image}')` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`section-padding ${styles.bgSlate}`}>
        <div className="container">
          <div className="section-header text-center">
            <h2 className={styles.sectionTitle}>Core Values</h2>
            <p className="section-subtitle">
              The principles that drive every project we undertake.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <div className={styles.valueIcon}><value.icon size={32} /></div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className={styles.sectionTitle}>Meet Our Team</h2>
            <p className="section-subtitle">
              The skilled professionals behind Ashtech Electronics' success.
            </p>
          </div>

          <div className={styles.teamGrid}>
            {teamMembers.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.memberPhoto}>
                  {/* Photo placeholder until user adds images */}
                  <div className={styles.photoPlaceholder}>
                    <Users size={40} />
                  </div>
                </div>
                <div className={styles.memberInfo}>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
