'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@heroui/react';

const ORBS = [
  { size: 420, pos: { top: '-8%',  left: '-12%'  }, delay: 0,   dur: 11 },
  { size: 300, pos: { bottom: '0', right: '-10%'  }, delay: 2.5, dur: 13 },
  { size: 200, pos: { top: '38%',  left: '42%'   }, delay: 1.3, dur: 9  },
  { size: 140, pos: { top: '65%',  left: '18%'   }, delay: 3.5, dur: 8  },
];

export default function Hero() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const patternY  = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const innerY    = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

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
    <section id="home" className="hero" ref={sectionRef}>
      {/* Parallax SVG pattern */}
      <motion.div className="hero__pattern" style={{ y: patternY }} />
      <div className="hero__overlay" />

      {/* Floating ambient orbs */}
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="hero__orb"
          style={{ width: orb.size, height: orb.size, ...orb.pos }}
          animate={{ y: [0, -28, 0], x: [0, 14, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: orb.dur, delay: orb.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Content — moves slower than scroll for parallax */}
      <motion.div className="hero__inner" style={{ y: innerY }}>

        {/* Left: headline */}
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <motion.span
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            ★ Trusted since 2004
          </motion.span>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: 'easeOut' }}
          >
            Your defense starts with the best representation
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          >
            Over 20 years of experience protecting your rights with integrity, rigor, and unwavering commitment.
          </motion.p>

          <motion.div
            className="hero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {[
              { value: '20+', label: 'Years' },
              { value: '500+', label: 'Cases Won' },
              { value: '98%', label: 'Success Rate' },
            ].map(({ value, label }, i) => (
              <motion.div
                key={label}
                className="hero__stat"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.55 + i * 0.1, type: 'spring', stiffness: 200 }}
                whileHover={{ y: -4, scale: 1.05 }}
              >
                <span className="hero__stat-value">{value}</span>
                <span className="hero__stat-label">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: lead form */}
        <motion.div
          className="hero__form-wrap"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 0.2 }}
        >
          {submitted ? (
            <motion.div
              className="hero__form-success"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, type: 'spring', stiffness: 180 }}
            >
              <motion.span
                className="hero__form-success-icon"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.15, type: 'spring', stiffness: 200 }}
              >
                ✔
              </motion.span>
              <p>Thank you! We'll be in touch shortly.</p>
            </motion.div>
          ) : (
            <form className="hero__form" onSubmit={handleSubmit} noValidate>
              <div className="hero__form-header">
                <h2 className="hero__form-title">Free consultation</h2>
                <p className="hero__form-subtitle">We'll get back to you within 24 hours</p>
              </div>

              <div className="hero__form-fields">
                {[
                  { id: 'hf-name',    label: 'Full name',         type: 'text',  name: 'name',    placeholder: 'John Doe'            },
                  { id: 'hf-email',   label: 'Email',             type: 'email', name: 'email',   placeholder: 'john@email.com'      },
                  { id: 'hf-phone',   label: 'Phone',             type: 'tel',   name: 'phone',   placeholder: '+1 (555) 000-0000'   },
                ].map(({ id, label, type, name, placeholder }, i) => (
                  <motion.div
                    key={id}
                    className="hero__field"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                  >
                    <label className="hero__label" htmlFor={id}>{label}</label>
                    <input
                      id={id} className="hero__input" type={type} name={name}
                      placeholder={placeholder} value={form[name]} onChange={handleChange}
                      required={type !== 'tel'}
                    />
                  </motion.div>
                ))}

                <motion.div
                  className="hero__field"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.59 }}
                >
                  <label className="hero__label" htmlFor="hf-message">Brief description</label>
                  <textarea
                    id="hf-message" className="hero__input hero__textarea" name="message"
                    placeholder="Describe your case in a few words…" rows={3}
                    value={form.message} onChange={handleChange}
                  />
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.68 }}
              >
                <Button type="submit" className="hero__form-btn" size="lg" radius="sm" fullWidth>
                  <span className="hero__btn-shine" aria-hidden="true" />
                  Schedule a consultation
                </Button>
              </motion.div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
