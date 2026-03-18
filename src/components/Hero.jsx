'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@heroui/react';

export default function Hero() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setSubmitted(true);
  }

  return (
    <section id="home" className="hero">
      <div className="hero__overlay" />
      <div className="hero__inner">

        {/* Left: headline */}
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h1 className="hero__title">Your defense starts with the best representation</h1>
          <p className="hero__subtitle">
            Over 20 years of experience protecting your rights with integrity, rigor, and unwavering commitment.
          </p>
        </motion.div>

        {/* Right: lead form */}
        <motion.div
          className="hero__form-wrap"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        >
          {submitted ? (
            <motion.div
              className="hero__form-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <span className="hero__form-success-icon">✔</span>
              <p>Thank you! We'll be in touch shortly.</p>
            </motion.div>
          ) : (
            <form className="hero__form" onSubmit={handleSubmit} noValidate>
              <div className="hero__form-header">
                <h2 className="hero__form-title">Free consultation</h2>
                <p className="hero__form-subtitle">We'll get back to you within 24 hours</p>
              </div>

              <div className="hero__form-fields">
                <div className="hero__field">
                  <label className="hero__label" htmlFor="hf-name">Full name</label>
                  <input id="hf-name" className="hero__input" type="text" name="name"
                    placeholder="John Doe" value={form.name} onChange={handleChange} required />
                </div>
                <div className="hero__field">
                  <label className="hero__label" htmlFor="hf-email">Email</label>
                  <input id="hf-email" className="hero__input" type="email" name="email"
                    placeholder="john@email.com" value={form.email} onChange={handleChange} required />
                </div>
                <div className="hero__field">
                  <label className="hero__label" htmlFor="hf-phone">Phone</label>
                  <input id="hf-phone" className="hero__input" type="tel" name="phone"
                    placeholder="+1 (555) 000-0000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="hero__field">
                  <label className="hero__label" htmlFor="hf-message">Brief description</label>
                  <textarea id="hf-message" className="hero__input hero__textarea" name="message"
                    placeholder="Describe your case in a few words…" rows={3}
                    value={form.message} onChange={handleChange} />
                </div>
              </div>

              <Button type="submit" className="hero__form-btn" size="lg" radius="sm" fullWidth>
                Schedule a consultation
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
