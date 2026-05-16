'use client';

import Link from 'next/link';
import styles from './landing.module.css';

const FEATURES = [
  {
    icon: '🔒',
    cls: 'gold',
    title: 'Sécurité bancaire renforcée',
    desc: 'Chiffrement SSL 256-bit et authentification à double facteur pour protéger vos avoirs.',
  },
  {
    icon: '⚡',
    cls: 'indigo',
    title: 'Virements instantanés',
    desc: 'Transactions en temps réel 24h/24, 7j/7 sans frais cachés ni délais.',
  },
  {
    icon: '📊',
    cls: 'emerald',
    title: 'Analytique avancée',
    desc: 'Tableaux de bord intelligents pour piloter vos investissements au quotidien.',
  },
  {
    icon: '💬',
    cls: 'rose',
    title: 'Conseiller dédié',
    desc: 'Un expert AVENIR disponible en messagerie privée pour répondre à vos besoins.',
  },
];

const STATS = [
  { value: '98K+', label: 'Clients actifs' },
  { value: '€2.4B', label: 'Actifs gérés' },
  { value: '99.9%', label: 'Disponibilité' },
  { value: '< 1s',  label: 'Temps de réponse' },
];

export default function Home() {
  return (
    <div className={styles.container}>

      <div className={styles.gridPattern} />
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.orb3} />
      </div>

      <nav className={styles.nav}>
        <span className={styles.navLogo}>AVENIR</span>
        <div className={styles.navActions}>
          <span className={styles.navLink}>À propos</span>
          <span className={styles.navLink}>Services</span>
          <Link href="/login" className="btn-gold" style={{ padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
            Connexion
          </Link>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroEyebrow}>
          <span className={styles.heroEyebrowDot} />
          Banque digitale nouvelle génération
        </div>
        <h1 className={styles.heroTitle}>AVENIR</h1>
        <p className={styles.heroSubtitle}>
          L'Alliance de Valeurs Économiques et Nationales Investies Responsablement.
          Une banque pensée pour demain, disponible aujourd'hui.
        </p>
        <div className={styles.heroActions}>
          <Link href="/login" className={`btn-gold ${styles.heroCta}`}>
            Accéder à mon espace
          </Link>
          <button className={`btn-ghost ${styles.heroCta}`}>
            Découvrir nos offres
          </button>
        </div>
      </section>

      <div className={styles.statsRow}>
        {STATS.map((s) => (
          <div key={s.label} className={styles.statItem}>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.features}>
        {FEATURES.map((f) => (
          <div key={f.title} className={styles.featureCard}>
            <div className={`${styles.featureIcon} ${styles[f.cls as keyof typeof styles]}`}>
              {f.icon}
            </div>
            <div className={styles.featureTitle}>{f.title}</div>
            <div className={styles.featureDesc}>{f.desc}</div>
          </div>
        ))}
      </div>

      <div className={styles.footerNote}>
        © 2026 AVENIR — Établissement de crédit agréé par l'ACPR · Dépôts garantis jusqu'à 100 000 €
      </div>
    </div>
  );
}


