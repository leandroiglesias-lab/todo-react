'use client';

import { motion } from 'framer-motion';

const col = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <motion.div
        className="footer__container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <motion.div className="footer__col" variants={col}>
          <h4 className="footer__heading">Martínez &amp; Associates</h4>
          <p className="footer__tagline">Justice with excellence.</p>
        </motion.div>
        <motion.div className="footer__col" variants={col}>
          <h4 className="footer__heading">Contact</h4>
          <p className="footer__info">📞 +1 (212) 555-0198</p>
          <p className="footer__info">✉ contact@martinezlaw.com</p>
        </motion.div>
        <motion.div className="footer__col" variants={col}>
          <h4 className="footer__heading">Address</h4>
          <p className="footer__info">450 Lexington Ave, Floor 12</p>
          <p className="footer__info">New York, NY 10017</p>
          <p className="footer__info">United States</p>
        </motion.div>
      </motion.div>

      <motion.div
        className="footer__bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p>© {new Date().getFullYear()} Martínez &amp; Associates. All rights reserved.</p>
      </motion.div>
    </footer>
  );
}
