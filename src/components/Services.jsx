'use client';

import { motion } from 'framer-motion';

const services = [
  {
    icon: '🏢',
    title: 'Corporate Law',
    description:
      'Comprehensive advisory for businesses on entity formation, commercial contracts, mergers and acquisitions, regulatory compliance, and corporate governance.',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Family Law',
    description:
      'Sensitive and strategic representation in divorce, child custody, alimony, adoption proceedings, and prenuptial agreements.',
  },
  {
    icon: '⚖',
    title: 'Litigation',
    description:
      'Defense and representation before civil, criminal, and administrative courts, with a methodical approach focused on achieving the best possible outcomes for our clients.',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const card = {
  hidden: { opacity: 0, y: 48, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="services__container">

        <motion.h2
          className="services__title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          Our Services
        </motion.h2>

        <motion.div
          className="services__divider"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, ease: 'easeOut', delay: 0.15 }}
          style={{ originX: 0.5 }}
        />

        <motion.div
          className="services__grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              className="services__card"
              variants={card}
              whileHover={{
                y: -10,
                transition: { duration: 0.25, ease: 'easeOut' },
              }}
            >
              <span className="services__card-icon">{s.icon}</span>
              <h3 className="services__card-title">{s.title}</h3>
              <p className="services__card-text">{s.description}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
