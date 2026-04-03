'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import {
  Moon, Sun, Sparkles, MapPin, IndianRupee, Calendar,
  Home, Volume2, Users as UsersIcon, Briefcase,
  Dog, Cigarette, Wine, Coffee, Edit3,
  PartyPopper, Shield,
} from 'lucide-react';

function AvatarCircle({ name, size = 48 }: { name: string; size?: number }) {
  const colors = ['#c96a3a', '#4a9068', '#6b5ce7', '#d4820a', '#3a8bc9'];
  const colorIndex = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${colors[colorIndex]}, ${colors[(colorIndex + 2) % colors.length]})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'white', fontWeight: 700, fontSize: size * 0.36,
      fontFamily: "'Bricolage Grotesque', sans-serif",
    }}>
      {initials}
    </div>
  );
}

function formatINR(amount: number) {
  return '₹' + amount.toLocaleString('en-IN');
}

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, setActiveTab } = useStore();

  useEffect(() => {
    setActiveTab('profile');
  }, [setActiveTab]);

  const sleepIcon = currentUser.sleepSchedule === 'Early Bird' ? Sun
    : currentUser.sleepSchedule === 'Night Owl' ? Moon : Sparkles;

  const traits = [
    { icon: sleepIcon, label: 'Sleep', value: currentUser.sleepSchedule, color: 'var(--color-primary)' },
    { icon: Home, label: 'Cleanliness', value: `${currentUser.cleanliness}/5`, color: 'var(--color-green)' },
    { icon: Cigarette, label: 'Smoking', value: currentUser.smoking ? 'Yes' : 'No', color: 'var(--color-red)' },
    { icon: Wine, label: 'Drinking', value: currentUser.drinking, color: 'var(--color-amber)' },
    { icon: Dog, label: 'Pets', value: currentUser.pets, color: '#6b5ce7' },
    { icon: Coffee, label: 'Personality', value: currentUser.personality, color: '#3a8bc9' },
    { icon: PartyPopper, label: 'Guests', value: currentUser.guestPolicy, color: 'var(--color-primary)' },
    { icon: Briefcase, label: 'WFH', value: currentUser.workFromHome ? 'Yes' : 'No', color: 'var(--color-green)' },
    { icon: Volume2, label: 'Noise', value: `${currentUser.noiseLevel}/5`, color: 'var(--color-amber)' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ flex: 1, maxWidth: 680, width: '100%', margin: '0 auto', padding: '40px 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 36,
            textAlign: 'center',
            marginBottom: 24,
            position: 'relative',
          }}
        >
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 100,
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
            borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
            opacity: 0.1,
          }} />

          <AvatarCircle name={currentUser.name || 'You'} size={88} />
          <h1 style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '1.75rem', fontWeight: 800, marginTop: 16,
          }}>
            {currentUser.name || 'Your Profile'}
          </h1>
          <p style={{ color: 'var(--color-text-3)', fontSize: '0.9rem', marginTop: 6 }}>
            {currentUser.age} years · {currentUser.gender || 'Not specified'} · {currentUser.location}
          </p>
          {currentUser.bio && (
            <p style={{
              color: 'var(--color-text-2)', fontSize: '0.925rem',
              maxWidth: 420, margin: '16px auto 0', lineHeight: 1.6,
            }}>
              {currentUser.bio}
            </p>
          )}

          <button
            className="btn-secondary"
            onClick={() => router.push('/onboarding')}
            style={{ marginTop: 24, display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <Edit3 size={15} /> Edit Profile
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 28,
            marginBottom: 24,
          }}
        >
          <h3 style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '1.1rem', fontWeight: 700, marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <Shield size={18} color="var(--color-primary)" /> Your Preferences
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {traits.map((t) => (
              <div key={t.label} style={{
                background: 'var(--color-surface-2)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 14px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                textAlign: 'center',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: `${t.color}15`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <t.icon size={18} color={t.color} />
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--color-text-3)', fontWeight: 500 }}>{t.label}</div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, marginTop: 2 }}>{t.value}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            padding: 28,
          }}
        >
          <h3 style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '1.1rem', fontWeight: 700, marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <MapPin size={18} color="var(--color-primary)" /> Logistics
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            <div style={{
              background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
              padding: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <IndianRupee size={14} color="var(--color-green)" />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-3)' }}>Budget</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{formatINR(currentUser.budgetMin)} – {formatINR(currentUser.budgetMax)}</div>
            </div>
            <div style={{
              background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
              padding: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <MapPin size={14} color="var(--color-primary)" />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-3)' }}>Location</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{currentUser.location}</div>
            </div>
            <div style={{
              background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
              padding: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Calendar size={14} color="var(--color-amber)" />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-3)' }}>Move-in</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                {new Date(currentUser.moveInDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
