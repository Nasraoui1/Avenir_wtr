'use client';

import { useAuth } from '@/context/AuthContext';
import { useSSE } from '@/hooks/useSSE';
import { useWebPush } from '@/hooks/useWebPush';
import { useEffect, useState } from 'react';
import { CreditCard, TrendingUp, Bell, Newspaper, ArrowUpRight, Shield, Zap } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import styles from './page.module.css';

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] as any }
  },
};

export default function DashboardPage() {
  const { user, token } = useAuth();
  const { sendLocalNotification } = useWebPush();
  const [news, setNews] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  const latestNews = useSSE<any>(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/news/stream`);
  const latestNotification = useSSE<any>(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/notifications/stream/${user?.id}`);

  useEffect(() => {
    if (latestNews) setNews(prev => [latestNews, ...prev].slice(0, 5));
  }, [latestNews]);

  useEffect(() => {
    if (latestNotification) setNotifications(prev => [latestNotification, ...prev].slice(0, 5));
  }, [latestNotification]);

  useEffect(() => {
    const fetchData = async () => {
      const newsRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/news`);
      const newsData = await newsRes.json();
      setNews(newsData.slice(0, 5));

      if (user && token) {
        const notifRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/notifications`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const notifData = await notifRes.json();
        setNotifications(notifData.slice(0, 5));
      }
    };
    fetchData();
  }, [user, token]);

  const now = new Date().toLocaleString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  return (
    <motion.div variants={container} initial="hidden" animate="show">

      <motion.header variants={item} className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <p className={styles.greeting}>{now}</p>
            <h1 className={styles.headerTitle}>Tableau de bord</h1>
            <p className={styles.headerSub}>
              Bonjour, <strong>{user?.firstName}</strong> — votre compte est à jour.
            </p>
          </div>
          <div className={styles.liveIndicator}>
            <span className="pulse-dot" />
            En direct
          </div>
        </div>
      </motion.header>

      <motion.div variants={item} className={styles.kpiRow}>
        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.gold}`}>💰</div>
          <div className={styles.kpiLabel}>Solde disponible</div>
          <div className={`${styles.kpiValue} ${styles.gold}`}>12 450,00 €</div>
          <div className={`${styles.kpiChange} ${styles.up}`}>
            <TrendingUp size={12} /> +2.4% ce mois
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.indigo}`}>📩</div>
          <div className={styles.kpiLabel}>Notifications</div>
          <div className={`${styles.kpiValue} ${styles.indigo}`}>{notifications.length}</div>
          <div className={`${styles.kpiChange} ${styles.up}`}>
            <ArrowUpRight size={12} /> Non lues
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={`${styles.kpiIcon} ${styles.emerald}`}>📰</div>
          <div className={styles.kpiLabel}>Actualités</div>
          <div className={`${styles.kpiValue} ${styles.green}`}>{news.length}</div>
          <div className={`${styles.kpiChange} ${styles.up}`}>
            <Zap size={12} /> Temps réel
          </div>
        </div>
      </motion.div>

      <div className={styles.grid}>

        <motion.div variants={item} whileHover={{ y: -3 }} className={`glass-card ${styles.card}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>Mon Compte</span>
            <div className={`${styles.cardIcon} ${styles.gold}`}>
              <CreditCard size={16} />
            </div>
          </div>

          <div className={styles.balanceSection}>
            <div className={styles.balanceLabel}>Solde total</div>
            <div className={styles.balance}>12 450,00 €</div>
            <div className={styles.trend}>
              <TrendingUp size={14} /> +2.4% ce mois
            </div>
          </div>

          <div className={styles.accountMeta}>
            <div className={styles.accountMetaRow}>
              <span className={styles.accountMetaLabel}>IBAN</span>
              <span className={styles.accountMetaValue}>FR76 •••• •••• •••• 4821</span>
            </div>
            <div className={styles.accountMetaRow}>
              <span className={styles.accountMetaLabel}>Type</span>
              <span className={styles.accountMetaValue}>Compte courant</span>
            </div>
            <div className={styles.accountMetaRow}>
              <span className={styles.accountMetaLabel}>Sécurité</span>
              <span className={styles.accountMetaValue} style={{ color: 'var(--emerald)' }}>
                ✓ SSL 256-bit
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} whileHover={{ y: -3 }} className={`glass-card ${styles.card}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>Dernières Alertes</span>
            <div className={`${styles.cardIcon} ${styles.indigo}`}>
              <Bell size={16} />
            </div>
          </div>

          <div className={styles.list}>
            {notifications.length === 0 ? (
              <p className={styles.empty}>Aucune notification pour le moment</p>
            ) : (
              notifications.map((notif, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={styles.listItem}
                >
                  <div className={styles.listItemDot} />
                  <div className={styles.listItemContent}>
                    <p className={styles.listItemText}>{notif.content}</p>
                    <span className={styles.listItemTime}>
                      {new Date(notif.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        <motion.div variants={item} className={`glass-card ${styles.card} ${styles.fullWidth}`}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>Actualités en Direct</span>
            <div className={`${styles.cardIcon} ${styles.emerald}`}>
              <Newspaper size={16} />
            </div>
          </div>

          {news.length === 0 ? (
            <p className={styles.newsEmpty}>Aucune actualité pour le moment</p>
          ) : (
            <div className={styles.newsList}>
              {news.map((item, i) => (
                <div key={i} className={styles.newsItem}>
                  <div className={styles.newsHeader}>
                    <h4 className={styles.newsTitle}>{item.title}</h4>
                    <span className={styles.newsBadge}>En direct</span>
                  </div>
                  <p className={styles.newsContent}>{item.content}</p>
                  <div className={styles.newsFooter}>
                    <span>{new Date(item.createdAt).toLocaleDateString('fr-FR')}</span>
                    <span>Par {item.author?.firstName || 'Admin'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}


