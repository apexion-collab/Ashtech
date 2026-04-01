"use client";

import { Sun, Zap, ShieldAlert, Settings, Wrench, ShieldCheck, CheckCircle2 } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";

export default function ServicesPage() {
  const allServices = [
    {
      id: "solar",
      title: "Solar Installation",
      description: "Complete design, permitting, and installation of residential and commercial solar arrays using high-efficiency panels and smart monitoring.",
      icon: Sun,
      features: ["Custom System Design", "Energy Savings Analysis", "Local Permitting & Incentives", "Battery Backup Solutions"]
    },
    {
      id: "wiring",
      title: "Wiring & Rewiring",
      description: "From modernizing historic homes to wiring new construction projects, our team ensures your electrical infrastructure is safe and code-compliant.",
      icon: Zap,
      features: ["Whole-House Rewiring", "Kitchen & Bath Renovation Wiring", "Safety Inspections", "Code Compliance Updates"]
    },
    {
      id: "panel",
      title: "Panel Upgrades",
      description: "Eliminate flickering lights and circuit trips by upgrading your main service panel to 200 Amps or more to handle modern electricity needs.",
      icon: Settings,
      features: ["Main Breaker Panel Swap", "Sub-panel Installation", "Fuse-to-Breaker Conversion", "Surge Protection"]
    },
    {
      id: "emergency",
      title: "Emergency Service",
      description: "Critical electrical failure? Our rapid response team is available 24/7 to handle hazardous situations and restoration of safe power.",
      icon: ShieldAlert,
      features: ["Hazardous Sparking/Arcing", "Full Power Outage Recovery", "Post-Storm Damage Repair", "Emergency Generator Setup"]
    },
    {
      id: "repairs",
      title: "General Electrical Repairs",
      description: "Quick and reliable fixes for everyday issues. Our troubleshooting experts find the root cause and fix it right the first time.",
      icon: Wrench,
      features: ["Outlet & Switch Replacement", "Lighting Fixture Installs", "Circuit Breaker Replacement", "Ceiling Fan Installation"]
    },
    {
      id: "commercial",
      title: "Commercial Services",
      description: "Specialized electrical solutions for businesses, including retail fit-outs, industrial machinery wiring, and security lighting.",
      icon: ShieldCheck,
      features: ["Tenant Improvements", "Warehouse Lighting", "Three-Phase Power Systems", "Structured Cabling"]
    }
  ];

  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-hero section-padding">
        <div className="container text-center">
          <h1 className="page-title">Expert Electrical <span className="highlight">Services</span></h1>
          <p className="page-subtitle">
            Reliable solutions for every electrical need, from advanced solar 
            systems to emergency repairs.
          </p>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="section-padding bg-slate">
        <div className="container">
          {allServices.map((service, index) => (
            <div key={service.id} id={service.id} className={`service-detail ${index % 2 === 1 ? 'reversed' : ''}`}>
              <div className="detail-content">
                <div className="service-header">
                  <div className="service-icon"><service.icon size={32} /></div>
                  <h2>{service.title}</h2>
                </div>
                <p className="service-desc">{service.description}</p>
                <div className="feature-grid">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="feature-tag">
                      <CheckCircle2 size={18} className="tag-icon" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="cta-area">
                  <a href="/contact" className="btn btn-primary">Book This Service</a>
                </div>
              </div>
              <div className="detail-visual">
                <div className="visual-box"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .page-hero {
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
          max-width: 700px;
          margin: 0 auto;
        }

        .bg-slate { background-color: var(--card); }

        .service-detail {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6rem;
          align-items: center;
          margin-bottom: 8rem;
        }

        .service-detail:last-child { margin-bottom: 0; }

        .reversed { direction: rtl; }
        .reversed .detail-content, .reversed .detail-visual { direction: ltr; }

        .service-header {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .service-icon {
          width: 56px; height: 56px;
          background-color: var(--primary);
          color: var(--secondary);
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .service-header h2 {
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--secondary);
        }

        @media (prefers-color-scheme: dark) {
          .service-header h2 { color: white; }
        }

        .service-desc {
          font-size: 1.125rem;
          color: var(--muted);
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .feature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 3rem;
        }

        .feature-tag {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 600;
          color: var(--secondary);
        }

        @media (prefers-color-scheme: dark) {
          .feature-tag { color: white; }
        }

        .tag-icon { color: var(--primary); }

        .detail-visual {
          position: relative;
        }

        .visual-box {
          width: 100%;
          aspect-ratio: 4/3;
          background-color: var(--secondary);
          border-radius: 2rem;
          position: relative;
          overflow: hidden;
        }

        .visual-box::after {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), 
                      url('https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800');
          background-size: cover;
          background-position: center;
        }

        .reversed .visual-box::after {
          background-image: url('https://images.unsplash.com/photo-1592833159057-6fd14a6d9722?auto=format&fit=crop&q=80&w=800');
        }

        @media (max-width: 1024px) {
          .service-detail { grid-template-columns: 1fr; gap: 3rem; }
          .reversed { direction: ltr; }
          .page-title { font-size: 2.75rem; }
        }

        @media (max-width: 768px) {
          .feature-grid { grid-template-columns: 1fr; }
          .service-header h2 { font-size: 1.75rem; }
        }
      `}</style>
    </div>
  );
}
