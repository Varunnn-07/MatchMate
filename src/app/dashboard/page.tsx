'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { useEffect, useState, useMemo } from 'react';
import { Match } from '@/lib/types';
import Navbar from '@/components/Navbar';
import {
  Search, MessageCircle, SlidersHorizontal,
  Moon, Sun, Sparkles, MapPin,
  X, ChevronRight, User,
  Home, Volume2, Users as UsersIcon, Briefcase,
  Dog, Cigarette, Wine, IndianRupee,
} from 'lucide-react';

function CompatibilityRing({ score, size = 64 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? 'var(--color-green)' : score >= 60 ? 'var(--color-amber)' : 'var(--color-red)';

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="var(--color-border)" strokeWidth={4} fill="none" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color}
          strokeWidth={4} fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 800, fontSize: size * 0.28, color }}>
          {score}
        </span>
        <span style={{ fontSize: size * 0.14, color: 'var(--color-text-3)', fontWeight: 500 }}>%</span>
      </div>
    </div>
  );
}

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

function formatINR(amount: number) {
  return '₹' + amount.toLocaleString('en-IN');
}

function MatchCard({ match, onSelect, onChat }: { match: Match; onSelect: () => void; onChat: () => void }) {
  const { user, score, breakdown, tags } = match;
  const barColor = score >= 80 ? 'var(--color-green)' : score >= 60 ? 'var(--color-amber)' : 'var(--color-red)';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
      transition={{ duration: 0.3 }}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        cursor: 'pointer',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
      onClick={onSelect}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <AvatarCircle name={user.name} size={54} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h3 style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: '1.1rem', fontWeight: 700,
              }}>
                {user.name}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, fontSize: '0.82rem', color: 'var(--color-text-3)' }}>
                <span>{user.age} years</span>
                <span>·</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <MapPin size={12} />{user.location}
                </span>
              </div>
            </div>
            <CompatibilityRing score={score} size={56} />
          </div>

          {user.bio && (
            <p style={{
              marginTop: 12, fontSize: '0.875rem', color: 'var(--color-text-2)',
              lineHeight: 1.55, display: '-webkit-box', WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>
              {user.bio}
            </p>
          )}

          {tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              {tags.map((tag) => (
                <span key={tag} style={{
                  background: 'var(--color-primary-muted)',
                  color: 'var(--color-primary-dark)',
                  borderRadius: 'var(--radius-full)',
                  padding: '3px 10px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
            {[
              { label: 'Lifestyle', val: breakdown.lifestyle },
              { label: 'Logistics', val: breakdown.logistics },
              { label: 'Social', val: breakdown.social },
            ].map((b) => (
              <div key={b.label} style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-3)', fontWeight: 500 }}>{b.label}</span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-text-2)' }}>{b.val}%</span>
                </div>
                <div style={{ height: 3, background: 'var(--color-border)', borderRadius: 2 }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${b.val}%` }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ height: '100%', background: barColor, borderRadius: 2 }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button
              className="btn-primary"
              onClick={(e) => { e.stopPropagation(); onChat(); }}
              style={{ padding: '8px 18px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <MessageCircle size={14} /> Chat
            </button>
            <button
              className="btn-secondary"
              onClick={(e) => { e.stopPropagation(); onSelect(); }}
              style={{ padding: '8px 18px', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              View Profile <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProfileModal({ match, onClose, onChat }: { match: Match; onClose: () => void; onChat: () => void }) {
  const { user, score, breakdown, tags } = match;

  const traits = [
    { icon: user.sleepSchedule === 'Early Bird' ? Sun : user.sleepSchedule === 'Night Owl' ? Moon : Sparkles, label: user.sleepSchedule },
    { icon: Home, label: `Cleanliness ${user.cleanliness}/5` },
    { icon: Cigarette, label: user.smoking ? 'Smoker' : 'Non-smoker' },
    { icon: Wine, label: user.drinking },
    { icon: Dog, label: user.pets },
    { icon: User, label: user.personality },
    { icon: UsersIcon, label: `Guests: ${user.guestPolicy}` },
    { icon: Briefcase, label: user.workFromHome ? 'Works from home' : 'Goes to office' },
    { icon: Volume2, label: `Noise: ${user.noiseLevel}/5` },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(26,23,20,0.5)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          width: '100%',
          maxWidth: 520,
          maxHeight: '85vh',
          overflow: 'auto',
        }}
      >
        <div style={{
          padding: '28px 28px 20px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <AvatarCircle name={user.name} size={64} />
            <div>
              <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.35rem', fontWeight: 800 }}>
                {user.name}
              </h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-3)', marginTop: 4 }}>
                {user.age} · {user.gender} · {user.location}
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{
            background: 'var(--color-surface-2)', border: 'none', borderRadius: '50%',
            width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <X size={18} color="var(--color-text-3)" />
          </button>
        </div>

        <div style={{ padding: 28 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 24,
            background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
            padding: 20, marginBottom: 24,
          }}>
            <CompatibilityRing score={score} size={80} />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-2)' }}>
                Compatibility Score
              </span>
              <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
                {[
                  { label: 'Lifestyle', val: breakdown.lifestyle },
                  { label: 'Logistics', val: breakdown.logistics },
                  { label: 'Social', val: breakdown.social },
                ].map((b) => (
                  <div key={b.label}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-text-3)' }}>{b.label}</div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-text)' }}>{b.val}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {user.bio && (
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text-2)', marginBottom: 8 }}>About</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text)', lineHeight: 1.6 }}>{user.bio}</p>
            </div>
          )}

          {tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
              {tags.map((tag) => (
                <span key={tag} style={{
                  background: 'var(--color-primary-muted)',
                  color: 'var(--color-primary-dark)',
                  borderRadius: 'var(--radius-full)',
                  padding: '5px 12px',
                  fontSize: '0.8rem', fontWeight: 600,
                }}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 24 }}>
            {traits.map((t) => (
              <div key={t.label} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
                padding: '14px 8px',
              }}>
                <t.icon size={18} color="var(--color-primary)" />
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-2)', fontWeight: 500, textAlign: 'center' }}>
                  {t.label}
                </span>
              </div>
            ))}
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28,
          }}>
            <div style={{
              background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
              padding: 14,
            }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--color-text-3)', marginBottom: 4 }}>Budget</div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{formatINR(user.budgetMin)} – {formatINR(user.budgetMax)}</div>
            </div>
            <div style={{
              background: 'var(--color-surface-2)', borderRadius: 'var(--radius-md)',
              padding: 14,
            }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--color-text-3)', marginBottom: 4 }}>Move-in</div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                {new Date(user.moveInDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className="btn-primary"
              onClick={onChat}
              style={{ flex: 1, padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <MessageCircle size={16} /> Start Conversation
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FilterPanel({
  filters, setFilters, onClose,
}: {
  filters: { budgetMax: number; gender: string; minScore: number };
  setFilters: (f: Partial<typeof filters>) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        boxShadow: 'var(--shadow-md)',
        width: 280,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.05rem', fontWeight: 700 }}>Filters</h3>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <X size={18} color="var(--color-text-3)" />
        </button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          Max Budget: {formatINR(filters.budgetMax)}
        </label>
        <input
          type="range" min={5000} max={50000} step={1000}
          value={filters.budgetMax}
          onChange={(e) => setFilters({ budgetMax: +e.target.value })}
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          Gender
        </label>
        <select
          className="input-field"
          value={filters.gender}
          onChange={(e) => setFilters({ gender: e.target.value })}
          style={{ cursor: 'pointer', padding: '10px 14px' }}
        >
          <option>All</option>
          <option>Male</option>
          <option>Female</option>
          <option>Non-binary</option>
        </select>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          Min Score: {filters.minScore}%
        </label>
        <input
          type="range" min={0} max={90} step={5}
          value={filters.minScore}
          onChange={(e) => setFilters({ minScore: +e.target.value })}
        />
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const {
    matches, computeMatches, selectedMatch, setSelectedMatch,
    filters, setFilters,
    setActiveChatUserId,
  } = useStore();

  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (matches.length === 0) computeMatches();
  }, [matches.length, computeMatches]);

  const filteredMatches = useMemo(() => {
    return matches.filter((m) => {
      if (filters.gender !== 'All' && m.user.gender !== filters.gender) return false;
      if (m.user.budgetMax > filters.budgetMax) return false;
      if (m.score < filters.minScore) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!m.user.name.toLowerCase().includes(q) && !m.user.location.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [matches, filters, searchQuery]);

  const handleChat = (userId: string) => {
    setActiveChatUserId(userId);
    router.push('/chat');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ flex: 1, maxWidth: 960, width: '100%', margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ marginBottom: 32 }}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: '2rem', fontWeight: 800, marginBottom: 6,
            }}
          >
            Your Top Matches
          </motion.h1>
          <p style={{ color: 'var(--color-text-3)', fontSize: '0.95rem' }}>
            {filteredMatches.length} compatible roommates found
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 28, alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <Search size={18} color="var(--color-text-3)" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              className="input-field"
              placeholder="Search by name or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: 44 }}
            />
          </div>
          <button
            className="btn-secondary"
            onClick={() => setShowFilters(!showFilters)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '12px 18px', flexShrink: 0 }}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AnimatePresence mode="popLayout">
              {filteredMatches.map((match) => (
                <MatchCard
                  key={match.user.id}
                  match={match}
                  onSelect={() => setSelectedMatch(match)}
                  onChat={() => handleChat(match.user.id)}
                />
              ))}
            </AnimatePresence>

            {filteredMatches.length === 0 && (
              <div style={{
                textAlign: 'center', padding: '60px 20px',
                color: 'var(--color-text-3)',
              }}>
                <Search size={40} style={{ marginBottom: 16, opacity: 0.3 }} />
                <p style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 6 }}>No matches found</p>
                <p style={{ fontSize: '0.9rem' }}>Try adjusting your filters</p>
              </div>
            )}
          </div>

          <AnimatePresence>
            {showFilters && (
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                onClose={() => setShowFilters(false)}
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedMatch && (
          <ProfileModal
            match={selectedMatch}
            onClose={() => setSelectedMatch(null)}
            onChat={() => {
              handleChat(selectedMatch.user.id);
              setSelectedMatch(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
