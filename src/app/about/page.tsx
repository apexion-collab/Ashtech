"use client";

import { ShieldCheck, Zap, Heart, Trophy, Users } from "lucide-react";

export default function AboutPage() {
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
    <div className="about-page">
      {/* Hero Header */}
      <section className="about-header section-padding">
        <div className="container">
          <h1 className="page-title">About <span className="highlight">Ashtech electronics</span></h1>
          <p className="page-subtitle">
            Reliable. Safe. Professional. Your trusted electrical partners for over 15 years.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="section-padding">
        <div className="container story-grid">
          <div className="story-content">
            <h2 className="section-title">Our Mission</h2>
            <p className="story-text">
              At Ashtech electronics, our mission is to provide cutting-edge 
              electrical solutions that empower homes and businesses. We started 
              as a small family-owned wiring service and have grown into a 
              full-service provider including advanced solar installations 
              and large-scale commercial infrastructures.
            </p>
            <p className="story-text">
              Our growth is built on a foundation of trust. We understand that 
              electrical work isn't just about functionality—it's about the safety 
              and comfort of your loved ones and the productivity of your business.
            </p>
            
            <div className="experience-badge">
              <span className="years">15+</span>
              <span className="label">Years of Electrical Excellence</span>
            </div>
          </div>
          
          <div className="story-visual">
            <div className="img-frame">
              <div className="img-placeholder"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-slate">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Core Values</h2>
            <p className="section-subtitle">
              The principles that drive every project we undertake.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon"><value.icon size={32} /></div>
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
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              The skilled professionals behind Ashtech electronics' success.
            </p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-photo">
                  {/* Photo placeholder until user adds images */}
                  <div className="photo-placeholder">
                    <Users size={40} />
                  </div>
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-header {
          background-color: var(--secondary);
          color: white;
          padding-top: 10rem;
          text-align: center;
        }

        .page-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }

        .highlight { color: var(--primary); }

        .page-subtitle {
          font-size: 1.25rem;
          opacity: 0.8;
          max-width: 600px;
          margin: 0 auto;
        }

        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--secondary);
          margin-bottom: 1.5rem;
        }

        @media (prefers-color-scheme: dark) {
          .section-title { color: white; }
        }

        .story-text {
          font-size: 1.125rem;
          color: var(--muted);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .experience-badge {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-top: 3rem;
          padding: 1.5rem;
          background-color: var(--primary);
          color: var(--secondary);
          border-radius: 1rem;
          font-weight: 800;
        }

        .years { font-size: 2.5rem; }
        .label { font-size: 1.1rem; line-height: 1.2; }

        .img-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 1/1;
          background-color: var(--secondary);
          border-radius: 2rem;
          overflow: hidden;
        }

        .img-placeholder {
          width: 100%; height: 100%;
          background-image: url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800');
          background-size: cover;
          opacity: 0.8;
        }

        .bg-slate { background-color: var(--card); }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2.5rem;
          margin-top: 3rem;
        }

        .value-card {
          padding: 2.5rem;
          background-color: var(--background);
          border-radius: 1.5rem;
          border: 1px solid var(--border);
          text-align: center;
        }

        .value-icon {
          color: var(--primary);
          margin-bottom: 1.5rem;
          display: flex;
          justify-content: center;
        }

        .value-card h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--secondary);
        }

        @media (prefers-color-scheme: dark) {
          .value-card h3 { color: white; }
        }

        .value-card p {
          color: var(--muted);
          line-height: 1.6;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .team-card {
          background-color: var(--background);
          border-radius: 1.5rem;
          overflow: hidden;
          border: 1px solid var(--border);
          transition: all 0.3s ease;
          text-align: center;
        }

        @media (prefers-color-scheme: dark) {
          .team-card { background-color: #152238; }
        }

        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
          border-color: var(--primary);
        }

        .member-photo {
          width: 100%;
          aspect-ratio: 1/1;
          background-color: var(--secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .photo-placeholder {
          color: rgba(255, 255, 255, 0.2);
        }

        .member-info {
          padding: 1.5rem;
        }

        .member-info h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
          color: var(--secondary);
        }

        @media (prefers-color-scheme: dark) {
          .member-info h3 { color: white; }
        }

        .member-info p {
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
        }

        @media (max-width: 1024px) {
          .story-grid { grid-template-columns: 1fr; gap: 3rem; }
          .story-visual { order: -1; max-width: 500px; margin: 0 auto; }
          .page-title { font-size: 2.75rem; }
        }
      `}</style>
    </div>
  );
}
