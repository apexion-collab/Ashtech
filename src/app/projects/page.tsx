"use client";

import { motion } from "framer-motion";
import { Zap, Sun, MapPin, Calendar } from "lucide-react";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Solar Array - East Riverside",
      category: "Solar Installation",
      location: "Riverside, CA",
      date: "March 2024",
      description: "A 15KW residential solar installation with Tesla Powerwall integration for full off-grid capability.",
      image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=800",
      icon: Sun
    },
    {
      title: "Warehouse High-Voltage Setup",
      category: "Commercial Electrical",
      location: "Downtown District",
      date: "January 2024",
      description: "Complete electrical infrastructure for a 50,000 sq ft logistics hub, including 3-phase power and LED high-bay lighting.",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800",
      icon: Zap
    },
    {
      title: "Historic Home Rewire",
      category: "Residential Wiring",
      location: "Old Town Heritage",
      date: "November 2023",
      description: "Full modernization of an early 1900s Victorian home, replacing knob-and-tube with modern grounded circuitry.",
      image: "https://images.unsplash.com/photo-1621905235858-62bfd727ce6a?auto=format&fit=crop&q=80&w=800",
      icon: Zap
    },
    {
      title: "Smart Office Integration",
      category: "Technology Systems",
      location: "Tech Park Central",
      date: "September 2023",
      description: "Installation of automated lighting, access controls, and integrated backup systems for a modern 3rd-floor office.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800",
      icon: Zap
    },
    {
      title: "EV Charging Infrastructure",
      category: "Specialized Equipment",
      location: "Suburban Mall",
      date: "July 2023",
      description: "Installation of 10 rapid EV charging stations with dedicated transformer and load management system.",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
      icon: Zap
    }
  ];

  return (
    <div className="projects-page">
      {/* Hero Header */}
      <section className="projects-hero section-padding">
        <div className="container text-center">
          <h1 className="page-title">Recent <span className="highlight">Projects</span></h1>
          <p className="page-subtitle">
            A showcase of our commitment to quality, safety, and innovation 
            across every electrical challenge.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-slate">
        <div className="container">
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="project-card"
              >
                <div className="project-img-wrapper">
                  <img src={project.image} alt={project.title} className="project-img" />
                  <div className="project-category">
                    <project.icon size={16} />
                    <span>{project.category}</span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-meta">
                    <span className="meta-item"><MapPin size={14} /> {project.location}</span>
                    <span className="meta-item"><Calendar size={14} /> {project.date}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project CTA */}
      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title">Have a specific project in mind?</h2>
          <p className="section-subtitle">We handle custom electrical projects of all sizes and complexities.</p>
          <a href="/contact" className="btn btn-primary cta-btn">Discuss Your Project</a>
        </div>
      </section>

      <style jsx>{`
        .projects-hero {
          background-color: var(--secondary);
          color: white;
          padding-top: 10rem;
        }

        .text-center { text-align: center; }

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

        .bg-slate { background-color: var(--card); }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
          gap: 2.5rem;
        }

        .project-card {
           background-color: var(--background);
           border-radius: 1.5rem;
           overflow: hidden;
           border: 1px solid var(--border);
           transition: all 0.3s ease;
           display: flex;
           flex-direction: column;
           height: 100%;
        }

        .project-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .project-img-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16/10;
          overflow: hidden;
        }

        .project-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .project-card:hover .project-img {
          transform: scale(1.05);
        }

        .project-category {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background-color: var(--primary);
          color: var(--secondary);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .project-body {
          padding: 2rem;
          flex-grow: 1;
        }

        .project-meta {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1rem;
          font-size: 0.85rem;
          color: var(--muted);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .project-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--secondary);
          margin-bottom: 1rem;
        }

        @media (prefers-color-scheme: dark) {
          .project-card { background-color: #152238; }
          .project-title { color: white; }
        }

        .project-desc {
          color: var(--muted);
          font-size: 1rem;
          line-height: 1.6;
        }

        .cta-btn { margin-top: 2rem; padding: 1rem 2.5rem; }

        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr; }
          .page-title { font-size: 2.75rem; }
        }
      `}</style>
    </div>
  );
}
