'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Home, MessageSquare, Newspaper, LogOut, Users, BarChart2 } from 'lucide-react';
import styles from './sidebar.module.css';

const NAV_ITEMS = [
  { href: '/dashboard',            icon: Home,           label: 'Tableau de bord' },
  { href: '/dashboard/chat',       icon: MessageSquare,  label: 'Messagerie' },
  { href: '/dashboard/news',       icon: Newspaper,      label: 'Actualités' },
];

const STAFF_ITEMS = [
  { href: '/dashboard/group-chat', icon: Users, label: 'Salon Staff', badge: 'Staff' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/dashboard' ? pathname === href : pathname.startsWith(href);

  const initials = user
    ? `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase()
    : '?';

  const isStaff = user?.role === 'MODERATOR' || user?.role === 'ADMIN';

  return (
    <div className={styles.sidebar}>

      <div className={styles.logoSection}>
        <div className={styles.logoMark}>
          <div className={styles.logoIcon}>🏦</div>
          <div>
            <div className={styles.logoText}>AVENIR</div>
            <div className={styles.logoTagline}>Banque digitale</div>
          </div>
        </div>
      </div>

      <nav className={styles.nav}>
        <span className={styles.navLabel}>Navigation</span>

        {NAV_ITEMS.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={`${styles.link} ${isActive(href) ? styles.activeLink : ''}`}
          >
            <span className={styles.linkIcon}><Icon size={17} /></span>
            <span className={styles.linkText}>{label}</span>
          </Link>
        ))}

        {isStaff && (
          <>
            <span className={styles.navLabel}>Administration</span>
            {STAFF_ITEMS.map(({ href, icon: Icon, label, badge }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.link} ${isActive(href) ? styles.activeLink : ''}`}
              >
                <span className={styles.linkIcon}><Icon size={17} /></span>
                <span className={styles.linkText}>{label}</span>
                {badge && <span className={styles.staffBadge}>{badge}</span>}
              </Link>
            ))}
          </>
        )}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userCard}>
          <div className={styles.avatar}>{initials}</div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>{user?.firstName} {user?.lastName}</div>
            <div className={styles.userRole}>{user?.role}</div>
          </div>
        </div>

        <button onClick={logout} className={styles.logoutBtn}>
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>
    </div>
  );
}


