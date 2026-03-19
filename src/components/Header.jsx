'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home',     href: '/#home' },
  { label: 'About',    href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Contact',  href: '/#contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={`header${scrolled ? ' header--scrolled' : ''}`}
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="header__brand">
        <motion.span
          className="header__icon"
          animate={{ rotate: [0, 6, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
        >
          ⚖
        </motion.span>
        <span className="header__name">Martínez &amp; Associates</span>
      </div>

      <button
        className={`header__burger${open ? ' header__burger--open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`header__nav${open ? ' header__nav--open' : ''}`}>
        {NAV_LINKS.map(({ label, href }, i) => (
          <motion.a
            key={label}
            href={href}
            className="header__link"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
          >
            {label}
          </motion.a>
        ))}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.48 }}
        >
          <Link href="/leads" className="header__link header__link--leads" onClick={() => setOpen(false)}>
            Leads
          </Link>
        </motion.div>
      </nav>
    </motion.header>
  );
}
