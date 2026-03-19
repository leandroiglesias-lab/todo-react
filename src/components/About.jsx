'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const STATS = [
  { target: 20,  suffix: '+', label: 'Years of\nExperience' },
  { target: 500, suffix: '+', label: 'Cases\nWon'           },
  { target: 98,  suffix: '%', label: 'Client\nSuccess Rate' },
  { target: 3,   suffix: '',  label: 'Practice\nAreas'      },
];

function CountUp({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = Date.now();
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress >= 1) clearInterval(tick);
    }, 16);
    return () => clearInterval(tick);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}<span className="about__stat-accent">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        <motion.h2
          className="about__title"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Who We Are
        </motion.h2>

        <motion.div
          className="about__divider"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          style={{ originX: 0.5 }}
        />

        <motion.p
          className="about__text"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.25 }}
        >
          At <strong>Martínez &amp; Associates</strong> we believe every client deserves a strong,
          personalized defense grounded in ethics. Founded in 2004, our firm brings together a team
          of specialized attorneys committed to delivering effective, transparent, and accessible legal
          solutions. Our philosophy is built on listening, understanding, and acting with the precision
          each case demands.
        </motion.p>

        {/* Animated stat counters */}
        <motion.div
          className="about__stats"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {STATS.map(({ target, suffix, label }, i) => (
            <motion.div
              key={label}
              className="about__stat"
              variants={fadeUp}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.06 }}
            >
              <span className="about__stat-value">
                <CountUp target={target} suffix={suffix} />
              </span>
              <span className="about__stat-label" style={{ whiteSpace: 'pre-line' }}>{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
