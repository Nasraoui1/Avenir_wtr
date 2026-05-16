'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './landing.module.css';

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.gridPattern} />
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>

      <div className={styles.hero} style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className={styles.heroTitle} style={{ fontSize: '10rem' }}>404</h1>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Page Introuvable
          </h2>
          <p className={styles.heroSubtitle}>
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <div className={styles.heroActions}>
            <Link href="/" className="btn-gold">
              Retour à l'accueil
            </Link>
            <Link href="/dashboard" className="btn-ghost">
              Tableau de bord
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


