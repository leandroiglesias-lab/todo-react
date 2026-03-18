'use client';

import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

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
      </div>
    </section>
  );
}
