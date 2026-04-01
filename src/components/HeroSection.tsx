"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Sun, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-badge"
          >
            <Zap size={16} fill="var(--primary)" />
            <span>Trusted Electrical Experts</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hero-title"
          >
            Powering Your Future with <span className="highlight">Precision & Care</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hero-subtitle"
          >
            From solar installations to emergency wiring, Ashtech electronics 
            delivers safe, reliable, and sustainable electrical solutions FOR 
            your home and business.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hero-actions"
          >
            <a href="/services" className="btn btn-primary hero-btn">
              Explore Services
              <ArrowRight size={20} className="btn-icon" />
            </a>
            <a href="/contact" className="btn btn-secondary hero-btn">
              Get a Free Quote
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="hero-stats"
          >
            <div className="stat-item">
              <Sun size={24} className="stat-icon" />
              <div>
                <strong>500+</strong>
                <span>Solar Installs</span>
              </div>
            </div>
            <div className="stat-item">
              <ShieldCheck size={24} className="stat-icon" />
              <div>
                <strong>15+</strong>
                <span>Years Experience</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hero-visual">
          <div className="visual-background"></div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="visual-img"
          >
            {/* Using a placeholder gradient for now, can be replaced with an image later */}
            <div className="img-placeholder"></div>
            <div className="floating-card solar-card">
              <Sun className="card-icon" />
              <span>Solar Experts</span>
            </div>
            <div className="floating-card electrical-card">
              <Zap className="card-icon" />
              <span>24/7 Support</span>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          padding: 10rem 0 6rem;
          min-height: 90vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background-color: var(--card);
        }

        @media (prefers-color-scheme: dark) {
          .hero { background-color: #0d1a2d; }
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background-color: rgba(245, 197, 24, 0.1);
          color: var(--secondary);
          font-weight: 700;
          border-radius: 50px;
          font-size: 0.85rem;
          margin-bottom: 2rem;
          border: 1px solid rgba(245, 197, 24, 0.3);
        }

        @media (prefers-color-scheme: dark) {
          .hero-badge {
            color: var(--primary);
            background-color: rgba(245, 197, 24, 0.05);
          }
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--secondary);
          margin-bottom: 1.5rem;
          letter-spacing: -1.5px;
        }

        @media (prefers-color-scheme: dark) {
          .hero-title { color: white; }
        }

        .highlight {
          color: var(--primary);
          position: relative;
          z-index: 1;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 580px;
        }

        .hero-actions {
          display: flex;
          gap: 1.25rem;
          margin-bottom: 4rem;
        }

        .hero-btn {
          gap: 0.75rem;
          font-size: 1.1rem;
          padding: 1rem 2rem;
        }

        .hero-stats {
          display: flex;
          gap: 3rem;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .stat-icon {
          color: var(--primary);
        }

        .stat-item strong {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--secondary);
        }

        @media (prefers-color-scheme: dark) {
          .stat-item strong { color: white; }
        }

        .stat-item span {
          font-size: 0.875rem;
          color: var(--muted);
        }

        .hero-visual {
          position: relative;
        }

        .visual-background {
          position: absolute;
          top: 10%;
          left: 10%;
          width: 80%;
          height: 80%;
          background: radial-gradient(circle, var(--primary) 0%, transparent 70%);
          opacity: 0.2;
          filter: blur(60px);
          z-index: 0;
        }

        .visual-img {
          position: relative;
          z-index: 1;
        }

        .img-placeholder {
          width: 100%;
          aspect-ratio: 1/1;
          background: linear-gradient(135deg, var(--secondary) 0%, #152238 100%);
          border-radius: 2rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          position: relative;
          overflow: hidden;
        }

        .img-placeholder::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: url('https://images.unsplash.com/photo-1620912189865-1e8a33da4c5e?auto=format&fit=crop&q=80&w=1000') center/cover;
          opacity: 0.6;
        }

        .floating-card {
          position: absolute;
          background: white;
          color: var(--secondary);
          padding: 1rem 1.5rem;
          border-radius: 1rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-weight: 700;
          z-index: 2;
        }

        @media (prefers-color-scheme: dark) {
          .floating-card { background-color: #1a2a44; color: white; }
        }

        .card-icon { color: var(--primary); }

        .solar-card {
          top: 10%;
          right: -5%;
          animation: float 4s ease-in-out infinite;
        }

        .electrical-card {
          bottom: 10%;
          left: -5%;
          animation: float 4s ease-in-out infinite 2s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @media (max-width: 1024px) {
          .hero-title { font-size: 3rem; }
          .hero-container { gap: 2rem; }
        }

        @media (max-width: 768px) {
          .hero { padding: 8rem 0 4rem; text-align: center; }
          .hero-container { grid-template-columns: 1fr; }
          .hero-badge { margin: 0 auto 2rem; }
          .hero-subtitle { margin: 0 auto 2.5rem; }
          .hero-actions { justify-content: center; flex-direction: column; }
          .hero-stats { justify-content: center; }
          .hero-visual { margin-top: 4rem; order: -1; }
          .img-placeholder { max-width: 400px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
