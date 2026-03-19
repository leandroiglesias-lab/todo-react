'use client';

import { motion } from 'framer-motion';

const col = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <motion.div
        className="footer__container"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="footer__col" variants={col}>
          <h4 className="footer__heading">Martínez &amp; Associates</h4>
          <p className="footer__tagline">Justice with excellence.</p>
        </motion.div>

        <motion.div className="footer__col" variants={col}>
          <h4 className="footer__heading">Contact</h4>
          <motion.p className="footer__info" whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400 }}>
            📞 +1 (212) 555-0198
          </motion.p>
          <motion.p className="footer__info" whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400 }}>
            ✉ contact@martinezlaw.com
          </motion.p>
        </motion.div>

        <motion.div className="footer__col" variants={col}>
          <h4 className="footer__heading">Address</h4>
          <motion.p className="footer__info" whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400 }}>
            450 Lexington Ave, Floor 12
          </motion.p>
          <motion.p className="footer__info" whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400 }}>
            New York, NY 10017
          </motion.p>
          <motion.p className="footer__info" whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400 }}>
            United States
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.div
        className="footer__bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.35 }}
      >
        <p>© {new Date().getFullYear()} Martínez &amp; Associates. All rights reserved.</p>
      </motion.div>
    </footer>
  );
}
