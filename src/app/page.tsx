'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowRight, Sparkles, Users, MessageCircle, Shield, Heart, Zap, ChevronRight, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useStore } from '@/lib/store';

const HERO_FEATURES = [
  { icon: Sparkles, label: 'Smart Matching', desc: 'AI-powered compatibility scoring based on your lifestyle' },
  { icon: Users, label: 'Verified Profiles', desc: 'Real people, real preferences — no fake listings' },
  { icon: MessageCircle, label: 'Direct Chat', desc: 'Message your matches instantly and securely' },
];

const STATS = [
  { value: '10K+', label: 'Happy Roommates' },
  { value: '94%', label: 'Match Satisfaction' },
  { value: '48h', label: 'Avg. Match Time' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Create Your Profile', desc: 'Share your lifestyle, budget, and what matters most to you in a roommate.', icon: Shield },
  { step: '02', title: 'Get Smart Matches', desc: 'Our algorithm finds compatible people based on your actual preferences.', icon: Heart },
  { step: '03', title: 'Chat & Connect', desc: 'Message your top matches, discuss logistics, and find your perfect fit.', icon: Zap },
];

function FloatingOrb({ delay, size, x, y }: { delay: number; size: number; x: string; y: string }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,106,58,0.12) 0%, rgba(201,106,58,0) 70%)',
        left: x,
        top: y,
        pointerEvents: 'none',
      }}
      animate={{ y: [0, -15, 0], scale: [1, 1.05, 1] }}
      transition={{ duration: 6, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

export default function LandingPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useStore();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ overflow: 'hidden', position: 'relative' }}>
      {/* NAV */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 40px',
          background: scrollY > 50 ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none',
          borderBottom: scrollY > 50 ? '1px solid var(--color-border)' : '1px solid transparent',
          transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 12px rgba(201,106,58,0.3)',
          }}>
            <Heart size={18} color="white" fill="white" />
          </div>
          <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-text)' }}>
            MateMatch
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Theme toggle */}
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
            className="btn-primary"
            onClick={() => router.push('/onboarding')}
            style={{ padding: '10px 24px', fontSize: '0.875rem' }}
          >
            Get Started
          </button>
        </div>
      </motion.nav>

      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 80px',
        position: 'relative',
        textAlign: 'center',
      }}>
        <FloatingOrb delay={0} size={400} x="5%" y="20%" />
        <FloatingOrb delay={2} size={300} x="75%" y="10%" />
        <FloatingOrb delay={4} size={250} x="60%" y="65%" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--color-primary-muted)',
            border: '1px solid rgba(201,106,58,0.15)',
            borderRadius: 'var(--radius-full)',
            padding: '8px 18px',
            marginBottom: 32,
          }}
        >
          <Sparkles size={14} color="var(--color-primary)" />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>
            Compatibility-First Matching
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: 'clamp(2.75rem, 6vw, 4.5rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            maxWidth: 750,
            margin: '0 auto',
            letterSpacing: '-0.035em',
          }}
        >
          Find a roommate{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            who actually
          </span>{' '}
          gets you.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: '1.2rem', color: 'var(--color-text-2)',
            maxWidth: 520, margin: '28px auto 0', lineHeight: 1.65,
          }}
        >
          No more random listings. Our smart algorithm matches you based on lifestyle, budget, and personality across India — so you can focus on what matters.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', gap: 14, marginTop: 44, flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <button
            className="btn-primary"
            onClick={() => router.push('/onboarding')}
            style={{
              padding: '16px 36px',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            Find My Match <ArrowRight size={18} />
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{ padding: '16px 28px', fontSize: '1rem' }}
          >
            How It Works
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex', gap: 48, marginTop: 72,
            flexWrap: 'wrap', justifyContent: 'center',
          }}
        >
          {STATS.map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)',
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-3)', marginTop: 4, fontWeight: 500 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* FEATURES */}
      <section style={{
        padding: '80px 24px',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 20,
          maxWidth: 960,
          width: '100%',
        }}>
          {HERO_FEATURES.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="card"
              style={{
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                cursor: 'default',
                transition: 'all 0.3s cubic-bezier(0.16,1,0.3,1)',
              }}
              whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
            >
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: 'var(--color-primary-muted)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <f.icon size={22} color="var(--color-primary)" />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{f.label}</h3>
              <p style={{ fontSize: '0.925rem', color: 'var(--color-text-2)', lineHeight: 1.6 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{
        padding: '80px 24px 100px',
        maxWidth: 960,
        margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'var(--color-green-light)',
            border: '1px solid rgba(74,144,104,0.15)',
            borderRadius: 'var(--radius-full)',
            padding: '6px 14px',
            fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-green)',
            marginBottom: 20,
          }}>
            Simple Process
          </span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 800, letterSpacing: '-0.03em' }}>
            Three steps to your{' '}
            <span style={{ color: 'var(--color-primary)' }}>ideal roommate</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {HOW_IT_WORKS.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                background: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                padding: 36,
                border: '1px solid var(--color-border)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: 16, right: 20,
                fontSize: '4rem', fontWeight: 800,
                color: 'var(--color-border)',
                lineHeight: 1,
                fontFamily: "'Bricolage Grotesque', sans-serif",
              }}>
                {item.step}
              </div>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 24,
                boxShadow: '0 4px 16px rgba(201,106,58,0.25)',
              }}>
                <item.icon size={20} color="white" />
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 10, position: 'relative', zIndex: 1 }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-2)', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '60px 24px 100px',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(135deg, #1a1714, #2c2622)',
            borderRadius: 'var(--radius-xl)',
            padding: '64px 48px',
            textAlign: 'center',
            maxWidth: 800,
            width: '100%',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute', top: -50, right: -50,
            width: 200, height: 200, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201,106,58,0.25) 0%, transparent 70%)',
          }} />
          <h2 style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 800,
            color: 'white', letterSpacing: '-0.03em', marginBottom: 16,
          }}>
            Ready to find your perfect match?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.7)', marginBottom: 36, maxWidth: 460, margin: '0 auto 36px' }}>
            It takes just 2 minutes to set up your profile and start discovering compatible roommates across India.
          </p>
          <button
            className="btn-primary"
            onClick={() => router.push('/onboarding')}
            style={{
              background: 'white', color: '#1a1714',
              padding: '16px 36px', fontSize: '1rem',
              display: 'inline-flex', alignItems: 'center', gap: 10,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f3f1ee';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'white';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Get Started Free <ChevronRight size={18} />
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '32px 40px',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.85rem',
        color: 'var(--color-text-3)',
        flexWrap: 'wrap',
        gap: 16,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Heart size={14} color="var(--color-primary)" fill="var(--color-primary)" />
          <span style={{ fontWeight: 600, color: 'var(--color-text-2)' }}>MateMatch</span>
        </div>
        <span>© 2026 MateMatch. Find your people.</span>
      </footer>
    </div>
  );
}
