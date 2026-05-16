'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSSE } from '@/hooks/useSSE';
import { Plus, Newspaper, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './news.module.css';

export default function NewsPage() {
  const { user, token } = useAuth();
  const [news, setNews] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const latestNews = useSSE<any>(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/news/stream`);

  useEffect(() => {
    if (latestNews) setNews(prev => [latestNews, ...prev]);
  }, [latestNews]);

  useEffect(() => {
    const fetchNews = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/news`);
      const data = await res.json();
      setNews(data);
    };
    fetchNews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/news`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
      });

      if (res.ok) {
        setTitle('');
        setContent('');
        setShowForm(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const isStaff = user?.role === 'MODERATOR' || user?.role === 'ADMIN';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={styles.container}
    >

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Actualités</h1>
          <p className={styles.pageSub}>Flux d'informations en temps réel</p>
        </div>
        {isStaff && (
          <button
            className={showForm ? 'btn-ghost' : 'btn-gold'}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? <><X size={16} /> Annuler</> : <><Plus size={16} /> Publier</>}
          </button>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`glass ${styles.formCard}`}
          >
            <div className={styles.formTitle}>
              📢 Nouvelle Actualité
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <input
                className={styles.formInput}
                type="text"
                placeholder="Titre de l'actualité..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <textarea
                className={`${styles.formInput} ${styles.formTextarea}`}
                placeholder="Contenu de l'actualité..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
              <div className={styles.formActions}>
                <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn-primary">
                  Publier en direct
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {news.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📰</div>
          <p>Aucune actualité pour le moment</p>
        </div>
      ) : (
        <div className={styles.list}>
          {news.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={styles.newsItem}
            >
              <div className={styles.icon}>
                <Newspaper size={20} />
              </div>
              <div className={styles.newsBody}>
                <h4 className={styles.newsItemTitle}>{item.title}</h4>
                <p className={styles.newsItemContent}>{item.content}</p>
                <div className={styles.meta}>
                  <span>{item.author?.firstName ?? 'Admin'}</span>
                  <span className={styles.metaDot} />
                  <span>{new Date(item.createdAt).toLocaleDateString('fr-FR', {
                    day: 'numeric', month: 'long', year: 'numeric'
                  })}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}


