'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar/Sidebar';
import { useSSE } from '@/hooks/useSSE';
import { useWebPush } from '@/hooks/useWebPush';
import { useSocket } from '@/hooks/useSocket';
import Header from '@/components/Header/Header';
import styles from './dashboard.module.css';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const [toast, setToast] = useState<{ title: string; content: string } | null>(null);
  const { sendLocalNotification } = useWebPush();
  const { socket } = useSocket(user?.id || null);

  const latestNews = useSSE<any>(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/news/stream`);

  const notificationUrl = user?.id ? `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/notifications/stream/${user.id}` : "";
  const latestNotification = useSSE<any>(notificationUrl);

  useEffect(() => {
    if (socket) {
      socket.on('newPrivateMessage', (message: any) => {
        if (message.senderId !== user?.id) {
          const title = 'Nouveau Message';
          const content = `De ${message.sender.firstName} : ${message.content.substring(0, 30)}...`;
          setToast({ title, content });
          sendLocalNotification(title, content);
          setTimeout(() => setToast(null), 5000);
        }
      });

      socket.on('newGroupMessage', (message: any) => {
        if (message.senderId !== user?.id) {
          const title = 'Salon Staff';
          const content = `${message.sender.firstName} : ${message.content.substring(0, 30)}...`;
          setToast({ title, content });
          sendLocalNotification(title, content);
          setTimeout(() => setToast(null), 5000);
        }
      });
    }
    return () => {
      if (socket) {
        socket.off('newPrivateMessage');
        socket.off('newGroupMessage');
      }
    };
  }, [socket, user?.id]);

  useEffect(() => {
    if (latestNews) {
      const title = 'Nouvelle Actualité';
      const content = latestNews.title;
      setToast({ title, content });
      sendLocalNotification(title, content);
      setTimeout(() => setToast(null), 5000);
    }
  }, [latestNews]);

  useEffect(() => {
    if (latestNotification && latestNotification.type !== 'MESSAGE') {
      const title = 'Alerte AVENIR';
      const content = latestNotification.content;
      setToast({ title, content });
      sendLocalNotification(title, content);
      setTimeout(() => setToast(null), 5000);
    }
  }, [latestNotification]);

  if (loading || !user) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.loadingSpinner} />
        <p className={styles.loadingText}>Chargement de votre espace...</p>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <Header />
        {toast && (
          <div className={styles.toast}>
            <strong>🔔 {toast.title}</strong>
            <p>{toast.content}</p>
          </div>
        )}
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}


