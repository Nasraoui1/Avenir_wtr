'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import styles from './login.module.css';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error('Identifiants invalides. Veuillez réessayer.');

      const data = await res.json();
      login(data.access_token, data.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>

      <div className={styles.rightPanel}>
        <div className={styles.formWrapper}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className={styles.card}>

              <div className={styles.header}>
                <div className={styles.iconRing}>🛡️</div>
                <h1 className={styles.title}>AVENIR</h1>
                <p className={styles.subtitle}>Connectez-vous à votre espace client</p>
              </div>

              <div className={styles.formDivider} />

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                  <label className={styles.label}>
                    <span>✉</span> Adresse Email
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      type="email"
                      className={styles.inputField}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.fr"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>
                    <span>🔑</span> Mot de passe
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      type="password"
                      className={styles.inputField}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      autoComplete="current-password"
                    />
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={styles.error}
                  >
                    ⚠ {error}
                  </motion.div>
                )}

                <button
                  type="submit"
                  className={`btn-gold ${styles.submitBtn}`}
                  disabled={loading}
                >
                  {loading ? '⏳ Connexion...' : '→ Accéder à mes comptes'}
                </button>
              </form>

              <div className={styles.quickLogin}>
                <div className={styles.quickLoginTitle}>Comptes de test (Démo)</div>
                <div className={styles.quickLoginGrid}>
                  <button
                    type="button"
                    className={styles.quickLoginBtn}
                    onClick={() => { setEmail('client@avenir.fr'); setPassword('password123'); }}
                  >
                    <span>👤</span> Client
                  </button>
                  <button
                    type="button"
                    className={styles.quickLoginBtn}
                    onClick={() => { setEmail('advisor@avenir.fr'); setPassword('password123'); }}
                  >
                    <span>👔</span> Conseiller
                  </button>
                  <button
                    type="button"
                    className={styles.quickLoginBtn}
                    onClick={() => { setEmail('admin@avenir.fr'); setPassword('password123'); }}
                  >
                    <span>🔑</span> Admin
                  </button>
                </div>
              </div>

              <div className={styles.footer}>
                <span className={styles.footerSsl}>
                  🔒 Connexion chiffrée SSL 256-bit
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}


