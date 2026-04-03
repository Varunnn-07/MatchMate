'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import {
  Heart, Search, MessageCircle, User, LogOut, Sun, Moon,
} from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const { activeTab, setActiveTab, theme, toggleTheme } = useStore();

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'var(--nav-bg)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--color-border)',
      padding: '12px 28px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Heart size={16} color="white" fill="white" />
        </div>
        <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text)' }}>
          MateMatch
        </span>
      </div>

      <div style={{ display: 'flex', gap: 4 }}>
        {[
          { key: 'discover' as const, label: 'Discover', icon: Search, href: '/dashboard' },
          { key: 'chat' as const, label: 'Chat', icon: MessageCircle, href: '/chat' },
          { key: 'profile' as const, label: 'Profile', icon: User, href: '/profile' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); router.push(tab.href); }}
            style={{
              background: activeTab === tab.key ? 'var(--color-primary-muted)' : 'transparent',
              color: activeTab === tab.key ? 'var(--color-primary)' : 'var(--color-text-3)',
              border: 'none',
              borderRadius: 'var(--radius-full)',
              padding: '8px 16px',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 6,
              fontFamily: "'Inter', sans-serif",
              transition: 'all 0.2s ease',
            }}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Theme toggle switch */}
        <button
          className="theme-switch"
          data-active={theme === 'dark' ? 'true' : 'false'}
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <div className="theme-switch-knob">
            {theme === 'dark' ? (
              <Moon size={13} color="#c96a3a" />
            ) : (
              <Sun size={13} color="#d4820a" />
            )}
          </div>
        </button>

        <button
          onClick={() => router.push('/')}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--color-text-3)', display: 'flex', alignItems: 'center', gap: 6,
            fontSize: '0.82rem', fontWeight: 500,
          }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </nav>
  );
}
