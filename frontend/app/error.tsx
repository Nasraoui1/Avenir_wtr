'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './landing.module.css';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={styles.container}>
      <div className={styles.gridPattern} />
      <div className={styles.bg}>
        <div className={styles.orb1} style={{ background: 'radial-gradient(circle, rgba(244, 63, 94, 0.08) 0%, transparent 70%)' }} />
      </div>

      <div className={styles.hero} style={{ zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{
            width: '80px',
            height: '80px',
            background: 'var(--rose-glow)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 2rem',
            border: '1px solid var(--rose)',
            fontSize: '2rem'
          }}>
            ⚠️
          </div>
          <h1 className={styles.heroTitle} style={{ fontSize: '4rem', background: 'linear-gradient(135deg, var(--rose) 0%, #fb7185 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } as any}>
            Erreur Système
          </h1>
          <p className={styles.heroSubtitle}>
            Une erreur inattendue est survenue. Nos ingénieurs ont été notifiés.
          </p>
          <div className={styles.heroActions}>
            <button onClick={() => reset()} className="btn-primary">
              Réessayer
            </button>
            <a href="/" className="btn-ghost">
              Retour à l'accueil
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}


