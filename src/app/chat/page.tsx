'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useEffect, useState, useRef } from 'react';
import { MOCK_USERS } from '@/lib/mockData';
import Navbar from '@/components/Navbar';
import {
  Search, MessageCircle, Send, ArrowLeft,
  Phone, Video, MoreHorizontal, Smile,
  ChevronRight,
} from 'lucide-react';
import { Message } from '@/lib/types';

const SEED_MESSAGES: Record<string, Message[]> = {
  u4: [
    { id: '1', senderId: 'u4', receiverId: 'current', content: 'Hey! I saw we have a really high match score. I\'m also looking for a place in Bangalore! 🎉', timestamp: new Date('2026-04-02T10:30:00'), read: true },
    { id: '2', senderId: 'current', receiverId: 'u4', content: 'Hi Aisha! Yes, the compatibility looks great. Which area of Bangalore are you looking at?', timestamp: new Date('2026-04-02T10:35:00'), read: true },
    { id: '3', senderId: 'u4', receiverId: 'current', content: 'I\'m flexible but leaning towards Koramangala or HSR Layout. My budget is around ₹7,000-14,000. What about you?', timestamp: new Date('2026-04-02T10:38:00'), read: true },
    { id: '4', senderId: 'current', receiverId: 'u4', content: 'That works perfectly! I\'m looking at a similar range. Do you have any places spotted already?', timestamp: new Date('2026-04-02T10:42:00'), read: true },
  ],
  u5: [
    { id: '5', senderId: 'u5', receiverId: 'current', content: 'Hi there! I noticed we\'re both night owls who love pets. I have a very chill cat named Pixel 🐱', timestamp: new Date('2026-04-01T14:00:00'), read: true },
    { id: '6', senderId: 'current', receiverId: 'u5', content: 'Aww that\'s adorable! I love cats. What\'s Pixel like?', timestamp: new Date('2026-04-01T14:15:00'), read: true },
  ],
};

function AvatarCircle({ name, size = 48 }: { name: string; size?: number }) {
  const colors = [
    '#c96a3a', '#4a9068', '#6b5ce7', '#d4820a', '#3a8bc9', '#c94a6b',
    '#5c9e3a', '#9e5c3a', '#3a9e9e', '#9e3a7a',
  ];
  const colorIndex = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${colors[colorIndex]}, ${colors[(colorIndex + 3) % colors.length]})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'white', fontWeight: 700, fontSize: size * 0.36,
      fontFamily: "'Bricolage Grotesque', sans-serif",
      flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

function ChatSidebar({
  conversations, activeId, onSelect,
}: {
  conversations: { userId: string; name: string; lastMessage: string; time: string; unread: boolean }[];
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const [searchQ, setSearchQ] = useState('');
  const filtered = conversations.filter(c => c.name.toLowerCase().includes(searchQ.toLowerCase()));

  return (
    <div style={{
      width: 320,
      borderRight: '1px solid var(--color-border)',
      display: 'flex', flexDirection: 'column',
      background: 'var(--color-surface)',
      height: '100%',
    }}>
      <div style={{ padding: '20px 20px 12px' }}>
        <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.25rem', fontWeight: 800, marginBottom: 16 }}>
          Messages
        </h2>
        <div style={{ position: 'relative' }}>
          <Search size={16} color="var(--color-text-3)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            className="input-field"
            placeholder="Search conversations..."
            value={searchQ}
            onChange={(e) => setSearchQ(e.target.value)}
            style={{ paddingLeft: 38, padding: '10px 12px 10px 38px', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '8px 12px' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--color-text-3)' }}>
            <MessageCircle size={32} style={{ marginBottom: 12, opacity: 0.3 }} />
            <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>No conversations yet</p>
            <p style={{ fontSize: '0.8rem', marginTop: 4 }}>Match with someone to start chatting!</p>
          </div>
        )}
        {filtered.map((conv) => (
          <motion.button
            key={conv.userId}
            onClick={() => onSelect(conv.userId)}
            whileHover={{ backgroundColor: 'var(--color-surface-2)' }}
            style={{
              width: '100%',
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              background: activeId === conv.userId ? 'var(--color-primary-muted)' : 'transparent',
              border: activeId === conv.userId ? '1px solid rgba(201,106,58,0.15)' : '1px solid transparent',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s ease',
              fontFamily: "'Inter', sans-serif",
              marginBottom: 4,
            }}
          >
            <AvatarCircle name={conv.name} size={44} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: conv.unread ? 700 : 500, fontSize: '0.9rem', color: 'var(--color-text)' }}>
                  {conv.name}
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--color-text-3)' }}>{conv.time}</span>
              </div>
              <p style={{
                fontSize: '0.8rem',
                color: conv.unread ? 'var(--color-text)' : 'var(--color-text-3)',
                fontWeight: conv.unread ? 500 : 400,
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                marginTop: 2,
              }}>
                {conv.lastMessage}
              </p>
            </div>
            {conv.unread && (
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)', flexShrink: 0 }} />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function ChatWindow({ userId, onBack }: { userId: string; onBack: () => void }) {
  const { chatMessages, addMessage } = useStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const user = MOCK_USERS.find(u => u.id === userId);

  const allMessages = [...(SEED_MESSAGES[userId] || []), ...(chatMessages[userId] || [])];

  const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); };

  useEffect(() => { scrollToBottom(); }, [allMessages.length]);

  const handleSend = () => {
    if (!input.trim()) return;
    const msg: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'current',
      receiverId: userId,
      content: input.trim(),
      timestamp: new Date(),
      read: false,
    };
    addMessage(userId, msg);
    setInput('');

    setTimeout(() => {
      const replies = [
        "That sounds great! Let's definitely discuss more.",
        "I totally agree! 😊",
        "That's a good point. When would you like to meet up?",
        "Awesome! I'm excited about this potential setup!",
        "Absolutely, that works for me. Any other questions?",
        "Haha, nice! I think we'd get along really well.",
        "Let me think about that and get back to you.",
        "Sounds perfect! Let me check out some PG listings this week.",
      ];
      const reply: Message = {
        id: `msg-${Date.now() + 1}`,
        senderId: userId,
        receiverId: 'current',
        content: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date(),
        read: false,
      };
      addMessage(userId, reply);
    }, 1200 + Math.random() * 1500);
  };

  if (!user) return null;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{
        padding: '14px 20px',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--color-surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--color-text-3)' }}>
            <ArrowLeft size={20} />
          </button>
          <AvatarCircle name={user.name} size={38} />
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{user.name}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-green)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-green)' }} />
              Online
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-3)' }}><Phone size={18} /></button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-3)' }}><Video size={18} /></button>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-3)' }}><MoreHorizontal size={18} /></button>
        </div>
      </div>

      <div style={{
        flex: 1, overflow: 'auto', padding: '20px 24px',
        display: 'flex', flexDirection: 'column', gap: 8,
        background: 'var(--color-bg)',
      }}>
        {allMessages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--color-text-3)' }}>
            <MessageCircle size={36} style={{ marginBottom: 12, opacity: 0.3 }} />
            <p style={{ fontWeight: 600, marginBottom: 4 }}>Start a conversation!</p>
            <p style={{ fontSize: '0.85rem' }}>Say hi to {user.name} and discuss your roommate compatibility.</p>
          </div>
        )}
        {allMessages.map((msg, i) => {
          const isSent = msg.senderId === 'current';
          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2, delay: i > allMessages.length - 3 ? 0.1 : 0 }}
              style={{ display: 'flex', justifyContent: isSent ? 'flex-end' : 'flex-start' }}
            >
              <div className={isSent ? 'chat-bubble-sent' : 'chat-bubble-recv'}>
                {msg.content}
                <div style={{
                  fontSize: '0.65rem',
                  color: isSent ? 'rgba(255,255,255,0.6)' : 'var(--color-text-3)',
                  marginTop: 4, textAlign: 'right',
                }}>
                  {new Date(msg.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </motion.div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div style={{
        padding: '14px 20px',
        borderTop: '1px solid var(--color-border)',
        background: 'var(--color-surface)',
        display: 'flex', gap: 10, alignItems: 'center',
      }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-3)' }}><Smile size={20} /></button>
        <input
          className="input-field"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          style={{ flex: 1, padding: '10px 16px' }}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          style={{
            width: 40, height: 40, borderRadius: '50%',
            background: input.trim() ? 'var(--color-primary)' : 'var(--color-border)',
            color: input.trim() ? 'white' : 'var(--color-text-3)',
            border: 'none', cursor: input.trim() ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s ease, color 0.2s ease',
          }}
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
}

export default function ChatPage() {
  const router = useRouter();
  const { activeChatUserId, setActiveChatUserId, chatMessages, setActiveTab, matches, computeMatches } = useStore();

  useEffect(() => {
    setActiveTab('chat');
    if (matches.length === 0) computeMatches();
  }, [matches.length, computeMatches, setActiveTab]);

  const conversations = (() => {
    const userIds = new Set<string>();
    Object.keys(SEED_MESSAGES).forEach(id => userIds.add(id));
    Object.keys(chatMessages).forEach(id => userIds.add(id));

    return Array.from(userIds).map(userId => {
      const user = MOCK_USERS.find(u => u.id === userId);
      if (!user) return null;
      const allMsgs = [...(SEED_MESSAGES[userId] || []), ...(chatMessages[userId] || [])];
      const lastMsg = allMsgs[allMsgs.length - 1];
      return {
        userId,
        name: user.name,
        lastMessage: lastMsg?.content || 'No messages yet',
        time: lastMsg ? new Date(lastMsg.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : '',
        unread: lastMsg ? lastMsg.senderId !== 'current' && !lastMsg.read : false,
      };
    }).filter(Boolean) as { userId: string; name: string; lastMessage: string; time: string; unread: boolean }[];
  })();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', height: 'calc(100vh - 60px)' }}>
        <ChatSidebar conversations={conversations} activeId={activeChatUserId} onSelect={(id) => setActiveChatUserId(id)} />

        {activeChatUserId ? (
          <ChatWindow userId={activeChatUserId} onBack={() => setActiveChatUserId(null)} />
        ) : (
          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            color: 'var(--color-text-3)', background: 'var(--color-bg)',
          }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'var(--color-surface-2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20,
            }}>
              <MessageCircle size={32} color="var(--color-text-3)" style={{ opacity: 0.4 }} />
            </div>
            <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>
              Select a conversation
            </p>
            <p style={{ fontSize: '0.9rem', maxWidth: 300, textAlign: 'center', lineHeight: 1.5 }}>
              Choose a conversation from the sidebar or find new matches on the discover page.
            </p>
            <button
              className="btn-primary"
              onClick={() => { setActiveTab('discover'); router.push('/dashboard'); }}
              style={{ marginTop: 24, padding: '10px 24px', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 8 }}
            >
              Find Matches <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
