'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSocket } from '@/hooks/useSocket';
import { Send, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from '../chat/chat.module.css';

export default function GroupChatPage() {
  const { user, token } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());

  const { socket, emit } = useSocket(user?.id || null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/chat/group`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setMessages(data);
    };
    if (token) fetchHistory();
  }, [token]);

  useEffect(() => {
    if (socket) {
      socket.on('newGroupMessage', (message: any) => {
        setMessages(prev => [...prev, message]);
      });
      socket.on('userTyping', (data: any) => {
        if (data.type === 'GROUP' && data.senderId !== user?.id) {
          setTypingUsers(prev => {
            const next = new Set(prev);
            if (data.isTyping) next.add(data.senderId);
            else next.delete(data.senderId);
            return next;
          });
        }
      });
    }
    return () => {
      if (socket) {
        socket.off('newGroupMessage');
        socket.off('userTyping');
      }
    };
  }, [socket, user?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    emit('sendGroupMessage', { content: input, senderId: user?.id });
    setInput('');
    handleTyping(false);
  };

  const handleTyping = (typing: boolean) => {
    emit('typing', { senderId: user?.id, isTyping: typing, type: 'GROUP' });
  };

  const roleColor = (role: string) =>
    role === 'ADMIN' ? 'var(--gold)' : role === 'MODERATOR' ? 'var(--indigo-light)' : 'var(--emerald)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={styles.container}
    >
      <div className={styles.chatArea} style={{ flex: 1 }}>

        <div className={styles.chatHeader}>
          <div className={styles.chatHeaderInfo}>
            <div className={styles.chatName}>
              <Users size={15} style={{ display: 'inline', marginRight: '0.4rem' }} />
              Canal de Discussion Staff
            </div>
            <div className={styles.chatSub}>
              <span className={styles.onlineDot} />
              {messages.length > 0
                ? `${messages.length} messages dans ce canal`
                : 'Canal actif'}
            </div>
          </div>
          {typingUsers.size > 0 && (
            <span className={styles.typingIndicator}>
              {typingUsers.size === 1 ? 'Quelqu\'un écrit...' : 'Plusieurs personnes écrivent...'}
            </span>
          )}
        </div>

        <div className={styles.messages}>
          {messages.map((m, i) => (
            <div key={i} className={`${styles.message} ${m.senderId === user?.id ? styles.own : ''}`}>
              <div className={styles.messageBubble}>
                {m.senderId !== user?.id && (
                  <div className={styles.messageSender} style={{ color: roleColor(m.sender?.role) }}>
                    {m.sender?.firstName} · {m.sender?.role}
                  </div>
                )}
                <div className={styles.messageContent}>
                  {m.content}
                  <span className={styles.messageTime}>
                    {new Date(m.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className={styles.inputArea}>
          <input
            type="text"
            className={styles.inputField}
            value={input}
            onChange={(e) => { setInput(e.target.value); handleTyping(true); }}
            onBlur={() => handleTyping(false)}
            placeholder="Échangez avec vos collègues..."
          />
          <button type="submit" className={styles.sendBtn}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </motion.div>
  );
}


