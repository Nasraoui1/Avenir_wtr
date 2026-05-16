'use client';

import { usePathname } from 'next/navigation';
import { Bell, Search, Settings, HelpCircle } from 'lucide-react';
import styles from './header.module.css';

export default function Header() {
  const pathname = usePathname();

  const segments = pathname.split('/').filter(Boolean);
  const currentPage = segments[segments.length - 1] || 'Dashboard';
  const capitalizedPage = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.breadcrumb}>
          <span>Dashboard</span>
          <span className={styles.breadcrumbSeparator}>/</span>
          <span className={styles.breadcrumbCurrent}>{capitalizedPage === 'Dashboard' ? 'Aperçu' : capitalizedPage}</span>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.status}>
          <span className={styles.dot} />
          Système Opérationnel
        </div>

        <div className={styles.divider} />

        <div className={styles.actions}>
          <button className={styles.actionBtn} title="Recherche">
            <Search size={18} />
          </button>
          <button className={styles.actionBtn} title="Notifications">
            <Bell size={18} />
          </button>
          <button className={styles.actionBtn} title="Paramètres">
            <Settings size={18} />
          </button>
          <button className={styles.actionBtn} title="Aide">
            <HelpCircle size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}


