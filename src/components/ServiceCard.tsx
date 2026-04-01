"use client";

import { motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  delay?: number;
}

export default function ServiceCard({ title, description, icon: Icon, href, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="service-card"
    >
      <div className="card-inner">
        <div className="icon-wrapper">
          <Icon size={32} strokeWidth={1.5} />
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
        <a href={href} className="card-link">
          Learn More
          <ArrowRight size={18} />
        </a>
      </div>

      <style jsx>{`
        .service-card {
          position: relative;
          background-color: var(--card);
          border-radius: 1.5rem;
          padding: 2.5rem;
          height: 100%;
          border: 1px solid var(--border);
          transition: all 0.3s ease;
          overflow: hidden;
        }

        @media (prefers-color-scheme: dark) {
          .service-card { background-color: #152238; border: 1px solid rgba(255, 255, 255, 0.05); }
        }

        .service-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
        }

        .card-inner {
          position: relative;
          z-index: 1;
        }

        .icon-wrapper {
          width: 64px;
          height: 64px;
          border-radius: 1rem;
          background-color: rgba(245, 197, 24, 0.1);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
          transition: 0.3s;
        }

        .service-card:hover .icon-wrapper {
          background-color: var(--primary);
          color: var(--secondary);
          transform: scale(1.1);
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--secondary);
        }

        @media (prefers-color-scheme: dark) {
          .card-title { color: white; }
        }

        .card-desc {
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 2rem;
          font-size: 1rem;
        }

        .card-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          color: var(--secondary);
          transition: 0.3s;
          font-size: 0.9rem;
        }

        @media (prefers-color-scheme: dark) {
          .card-link { color: var(--primary); }
        }

        .card-link:hover {
          gap: 0.75rem;
        }

        .service-card::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 100px;
          height: 100px;
          background: radial-gradient(circle at top right, rgba(245, 197, 24, 0.05), transparent 70%);
          z-index: 0;
        }
      `}</style>
    </motion.div>
  );
}
