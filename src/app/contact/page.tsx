"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, Share2 } from "lucide-react";
import { useState } from "react";
import styles from "./contact.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert("Thank you for your message! Our team will contact you shortly.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      details: ["+263 784 094 268"],
      link: "tel:+263784094268"
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["info@ashtech.co.zw"],
      link: "mailto:moyomusawenkosi1521@gmail.com"
    },
    {
      icon: MapPin,
      title: "Our Location",
      details: ["Hwange, Zimbabwe"],
      link: "https://maps.google.com"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Fri: 8am - 6pm", "Emergency: 24/7"],
      link: null
    }
  ];

  return (
    <div className={styles.contactPage}>
      {/* Hero Header */}
      <section className={`${styles.contactHero} section-padding`}>
        <div className={`container ${styles.textCenter}`}>
          <h1 className={styles.pageTitle}>Contact <span className={styles.highlight}>Us</span></h1>
          <p className={styles.pageSubtitle}>
            Reach out to the experts at Ashtech Electronics today.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className={`section-padding ${styles.bgSlate}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            
            {/* Left Side: Contact Information (Simplified Text) */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={styles.infoSide}
            >
              <h2 className={styles.sectionTitle}>Get in Touch</h2>
              {contactInfo.map((info, index) => (
                <div key={index} className={styles.infoItem}>
                  <div className={styles.infoIcon}>
                    <info.icon size={24} />
                  </div>
                  <div className={styles.infoBody}>
                    <h3>{info.title}</h3>
                    <div className={styles.infoDetails}>
                      {info.link ? (
                        <a href={info.link} className={styles.infoLink}>
                          {info.details.map((d, i) => <p key={i}>{d}</p>)}
                        </a>
                      ) : (
                        info.details.map((d, i) => <p key={i} className={styles.infoText}>{d}</p>)
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Social Media - Structured like other items */}
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <Share2 size={24} />
                </div>
                <div className={styles.infoBody}>
                  <h3>Social Media</h3>
                  <div className={styles.socialLinks}>
                    <a href="https://wa.me/263784094268" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} title="WhatsApp">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.399-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </a>
                    <a href="#" className={styles.socialIcon} title="Facebook">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                    </a>
                    <a href="#" className={styles.socialIcon} title="TikTok">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.26 1.76-.23.76-.11 1.62.35 2.27.57.81 1.61 1.25 2.58 1.1 1-.12 1.85-.93 2.05-1.92.04-.33.05-.67.05-1.01V.02h.01z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side: Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={styles.formSide}
            >
              <h2 className={styles.sectionTitle}>Send a Message</h2>
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formGroup}>
                  <label>Your Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    placeholder="Thabani Moyo"
                    className={styles.inputField}
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    placeholder="thabani@gmail.com"
                    className={styles.inputField}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    placeholder="+263771122345"
                    className={styles.inputField}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Your Message</label>
                  <textarea 
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange} 
                    required 
                    rows={6}
                    placeholder="Describe your need..."
                    className={styles.textareaField}
                  ></textarea>
                </div>

                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
