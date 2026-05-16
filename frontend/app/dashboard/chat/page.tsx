'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSocket } from '@/hooks/useSocket';
import { useWebPush } from '@/hooks/useWebPush';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './chat.module.css';

export default function PrivateChatPage() {
  const { user, token } = useAuth();
  const { sendLocalNotification } = useWebPush();
  const [staff, setStaff] = useState<any[]>([]);
  const [selectedStaff, setSelectedStaff] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [otherUserTyping, setOtherUserTyping] = useState(false);

  const { socket, emit } = useSocket(user?.id || null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchContacts = async () => {
      const endpoint = user?.role === 'USER' ? 'staff' : 'clients';
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/users/${endpoint}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await res.json();
      setStaff(data);
    };
    if (token && user) fetchContacts();
  }, [token, user]);

  useEffect(() => {
    if (selectedStaff) {
      const fetchHistory = async () => {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/chat/private/${selectedStaff.id}`,
          { headers: { 'Authorization': `Bearer ${token}` } }
        );
        const data = await res.json();
        setMessages(data);
      };
      fetchHistory();
    }
  }, [selectedStaff, token]);

  useEffect(() => {
    if (socket) {
      socket.on('newPrivateMessage', (message: any) => {
        if (selectedStaff && (message.senderId === selectedStaff.id || message.senderId === user?.id)) {
          setMessages(prev => [...prev, message]);
        }
      });
      socket.on('userTyping', (data: any) => {
        if (selectedStaff && data.senderId === selectedStaff.id && data.type === 'PRIVATE') {
          setOtherUserTyping(data.isTyping);
        }
      });
    }
    return () => {
      if (socket) {
        socket.off('newPrivateMessage');
        socket.off('userTyping');
      }
    };
  }, [socket, selectedStaff, user?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedStaff) return;
    emit('sendPrivateMessage', { content: input, senderId: user?.id, receiverId: selectedStaff.id });
    setInput('');
    handleTyping(false);
  };

  const handleTyping = (typing: boolean) => {
    if (!selectedStaff) return;
    if (typing !== isTyping) {
      setIsTyping(typing);
      emit('typing', { senderId: user?.id, receiverId: selectedStaff.id, isTyping: typing, type: 'PRIVATE' });
    }
    if (typing) {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => handleTyping(false), 3000);
    }
  };

  const getInitials = (s: any) =>
    `${s.firstName?.[0] ?? ''}${s.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={styles.container}
    >

      <div className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarTitle}>Contacts</div>
          <div className={styles.sidebarSub}>
            {user?.role === 'USER' ? 'Vos conseillers' : 'Vos clients'}
          </div>
        </div>
        <div className={styles.staffList}>
          {staff.map(s => (
            <div
              key={s.id}
              className={`${styles.staffItem} ${selectedStaff?.id === s.id ? styles.active : ''}`}
              onClick={() => setSelectedStaff(s)}
            >
              <div className={styles.avatar}>{getInitials(s)}</div>
              <div className={styles.staffInfo}>
                <div className={styles.staffName}>{s.firstName} {s.lastName}</div>
                <div className={styles.staffRole}>{s.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.chatArea}>
        {selectedStaff ? (
          <>
            <div className={styles.chatHeader}>
              <div className={styles.chatHeaderInfo}>
                <div className={styles.chatName}>{selectedStaff.firstName} {selectedStaff.lastName}</div>
                <div className={styles.chatSub}>
                  <span className={styles.onlineDot} /> En ligne
                </div>
              </div>
              {otherUserTyping && (
                <span className={styles.typingIndicator}>est en train d'écrire...</span>
              )}
            </div>

            <div className={styles.messages}>
              {messages.map((m, i) => (
                <div key={i} className={`${styles.message} ${m.senderId === user?.id ? styles.own : ''}`}>
                  <div className={styles.messageBubble}>
                    <div className={styles.messageContent}>
                      {m.content}
                      <span className={styles.messageTime}>
                        {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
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
                placeholder="Écrivez votre message..."
              />
              <button type="submit" className={styles.sendBtn}>
                <Send size={18} />
              </button>
            </form>
          </>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>💬</div>
            <p className={styles.emptyText}>
              Sélectionnez un contact pour commencer votre conversation
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}


