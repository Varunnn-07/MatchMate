'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { INDIAN_LOCATIONS } from '@/lib/mockData';
import { useState } from 'react';
import {
  ArrowLeft, ArrowRight, Moon, Sun, Sparkles,
  Home, Users, Heart, Check,
  Cigarette, Wine, Dog, Volume2,
  User, MapPin, Calendar, IndianRupee,
  UserCircle, Coffee, PartyPopper,
} from 'lucide-react';
import { UserProfile } from '@/lib/types';

const TOTAL_STEPS = 4;

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

function OptionCard({
  selected, onClick, children, style,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      style={{
        background: selected ? 'var(--color-primary-muted)' : 'var(--color-surface)',
        border: selected ? '2px solid var(--color-primary)' : '1.5px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.925rem',
        fontWeight: selected ? 600 : 500,
        color: selected ? 'var(--color-primary-dark)' : 'var(--color-text)',
        transition: 'all 0.2s cubic-bezier(0.16,1,0.3,1)',
        position: 'relative',
        textAlign: 'left',
        width: '100%',
        ...style,
      }}
    >
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{
            position: 'absolute', top: -6, right: -6,
            width: 20, height: 20, borderRadius: '50%',
            background: 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Check size={12} color="white" />
        </motion.div>
      )}
      {children}
    </motion.button>
  );
}

function CleanlinessSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const labels = ['Relaxed', 'Casual', 'Moderate', 'Tidy', 'Spotless'];
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-3)' }}>Cleanliness Level</span>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>
          {labels[value - 1]} ({value}/5)
        </span>
      </div>
      <input
        type="range" min={1} max={5} step={1} value={value}
        onChange={(e) => onChange(+e.target.value)}
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        {labels.map((l) => (
          <span key={l} style={{ fontSize: '0.7rem', color: 'var(--color-text-3)' }}>{l}</span>
        ))}
      </div>
    </div>
  );
}

function NoiseSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const labels = ['Silent', 'Quiet', 'Moderate', 'Lively', 'Loud'];
  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-3)' }}>Noise Tolerance</span>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>
          {labels[value - 1]} ({value}/5)
        </span>
      </div>
      <input
        type="range" min={1} max={5} step={1} value={value}
        onChange={(e) => onChange(+e.target.value)}
        style={{ width: '100%' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        {labels.map((l) => (
          <span key={l} style={{ fontSize: '0.7rem', color: 'var(--color-text-3)' }}>{l}</span>
        ))}
      </div>
    </div>
  );
}

// Step 0: Basic Info
function StepBasicInfo({ data, update }: { data: Partial<UserProfile>; update: (p: Partial<UserProfile>) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          <User size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Your Name
        </label>
        <input
          className="input-field"
          placeholder="Enter your name"
          value={data.name || ''}
          onChange={(e) => update({ name: e.target.value })}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
            Age
          </label>
          <input
            className="input-field"
            type="number" min={18} max={65}
            placeholder="25"
            value={data.age || ''}
            onChange={(e) => update({ age: parseInt(e.target.value) || 0 })}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
            Gender
          </label>
          <select
            className="input-field"
            value={data.gender || ''}
            onChange={(e) => update({ gender: e.target.value as UserProfile['gender'] })}
            style={{ cursor: 'pointer' }}
          >
            <option value="">Select...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Non-binary">Non-binary</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          <UserCircle size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Short Bio
        </label>
        <textarea
          className="input-field"
          placeholder="Tell potential roommates a bit about yourself..."
          rows={3}
          value={data.bio || ''}
          onChange={(e) => update({ bio: e.target.value })}
          style={{ resize: 'vertical', minHeight: 80 }}
        />
      </div>
    </div>
  );
}

// Step 1: Lifestyle
function StepLifestyle({ data, update }: { data: Partial<UserProfile>; update: (p: Partial<UserProfile>) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          🌙 Sleep Schedule
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(['Early Bird', 'Night Owl', 'Flexible'] as const).map((opt) => (
            <OptionCard key={opt} selected={data.sleepSchedule === opt} onClick={() => update({ sleepSchedule: opt })}>
              {opt === 'Early Bird' ? <Sun size={18} /> : opt === 'Night Owl' ? <Moon size={18} /> : <Sparkles size={18} />}
              <span>{opt}</span>
            </OptionCard>
          ))}
        </div>
      </div>

      <CleanlinessSlider value={(data.cleanliness as number) || 3} onChange={(v) => update({ cleanliness: v as UserProfile['cleanliness'] })} />

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          <Cigarette size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Smoking
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <OptionCard selected={data.smoking === false} onClick={() => update({ smoking: false })}>Non-smoker</OptionCard>
          <OptionCard selected={data.smoking === true} onClick={() => update({ smoking: true })}>Smoker</OptionCard>
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          <Wine size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Drinking
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(['Never', 'Occasionally', 'Regularly'] as const).map((opt) => (
            <OptionCard key={opt} selected={data.drinking === opt} onClick={() => update({ drinking: opt })}>
              {opt}
            </OptionCard>
          ))}
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          <Dog size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Pets
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(['Love them', 'Okay with them', 'Allergic/No'] as const).map((opt) => (
            <OptionCard key={opt} selected={data.pets === opt} onClick={() => update({ pets: opt })}>
              {opt}
            </OptionCard>
          ))}
        </div>
      </div>
    </div>
  );
}

// Step 2: Logistics
function StepLogistics({ data, update }: { data: Partial<UserProfile>; update: (p: Partial<UserProfile>) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          <IndianRupee size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Monthly Budget Range (₹)
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-3)' }}>Min (₹)</span>
            <input
              className="input-field"
              type="number" min={0} step={1000}
              placeholder="8000"
              value={data.budgetMin || ''}
              onChange={(e) => update({ budgetMin: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-3)' }}>Max (₹)</span>
            <input
              className="input-field"
              type="number" min={0} step={1000}
              placeholder="15000"
              value={data.budgetMax || ''}
              onChange={(e) => update({ budgetMax: parseInt(e.target.value) || 0 })}
            />
          </div>
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          <MapPin size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Preferred Location
        </label>
        <select
          className="input-field"
          value={data.location || ''}
          onChange={(e) => update({ location: e.target.value })}
          style={{ cursor: 'pointer' }}
        >
          <option value="">Select a city...</option>
          {INDIAN_LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 8 }}>
          <Calendar size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Move-in Date
        </label>
        <input
          className="input-field"
          type="date"
          value={data.moveInDate || ''}
          onChange={(e) => update({ moveInDate: e.target.value })}
        />
      </div>
    </div>
  );
}

// Step 3: Social
function StepSocial({ data, update }: { data: Partial<UserProfile>; update: (p: Partial<UserProfile>) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          <Coffee size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Personality Type
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(['Introvert', 'Ambivert', 'Extrovert'] as const).map((opt) => (
            <OptionCard key={opt} selected={data.personality === opt} onClick={() => update({ personality: opt })}>
              {opt}
            </OptionCard>
          ))}
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          <PartyPopper size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Guest Policy
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {(['Rarely', 'Sometimes', 'Frequently'] as const).map((opt) => (
            <OptionCard key={opt} selected={data.guestPolicy === opt} onClick={() => update({ guestPolicy: opt })}>
              {opt}
            </OptionCard>
          ))}
        </div>
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-2)', marginBottom: 12 }}>
          <Home size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'text-bottom' }} />
          Work From Home?
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <OptionCard selected={data.workFromHome === true} onClick={() => update({ workFromHome: true })}>Yes, regularly</OptionCard>
          <OptionCard selected={data.workFromHome === false} onClick={() => update({ workFromHome: false })}>No, I go to office</OptionCard>
        </div>
      </div>

      <NoiseSlider value={(data.noiseLevel as number) || 3} onChange={(v) => update({ noiseLevel: v as UserProfile['noiseLevel'] })} />
    </div>
  );
}

const STEP_META = [
  { title: 'About You', subtitle: 'Let\'s start with the basics', icon: User },
  { title: 'Lifestyle', subtitle: 'How do you live?', icon: Moon },
  { title: 'Logistics', subtitle: 'Budget, location & timing', icon: MapPin },
  { title: 'Social', subtitle: 'Your social preferences', icon: Users },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { updateCurrentUser, setOnboardingComplete, computeMatches } = useStore();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    name: '',
    age: 25,
    gender: undefined,
    bio: '',
    sleepSchedule: 'Night Owl',
    cleanliness: 4,
    smoking: false,
    drinking: 'Occasionally',
    pets: 'Love them',
    budgetMin: 8000,
    budgetMax: 15000,
    location: 'Bangalore, Karnataka',
    moveInDate: '2026-05-01',
    personality: 'Ambivert',
    guestPolicy: 'Sometimes',
    workFromHome: true,
    noiseLevel: 2,
  });

  const update = (partial: Partial<UserProfile>) => {
    setFormData((prev) => ({ ...prev, ...partial }));
  };

  const next = () => {
    if (step < TOTAL_STEPS - 1) {
      setDir(1);
      setStep(step + 1);
    } else {
      updateCurrentUser(formData);
      setOnboardingComplete(true);
      computeMatches();
      router.push('/dashboard');
    }
  };

  const prev = () => {
    if (step > 0) {
      setDir(-1);
      setStep(step - 1);
    }
  };

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      position: 'relative',
    }}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          position: 'absolute', top: 24, left: 32,
          display: 'flex', alignItems: 'center', gap: 8,
          cursor: 'pointer',
        }}
        onClick={() => router.push('/')}
      >
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Heart size={16} color="white" fill="white" />
        </div>
        <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: '1.1rem' }}>
          MateMatch
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          width: '100%',
          maxWidth: 560,
          overflow: 'hidden',
        }}
      >
        <div style={{ height: 3, background: 'var(--color-border)' }}>
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, var(--color-primary), var(--color-primary-light))',
              borderRadius: 2,
            }}
          />
        </div>

        <div style={{ padding: '32px 36px 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            {STEP_META.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: i <= step ? 'var(--color-primary)' : 'var(--color-surface-2)',
                  color: i <= step ? 'white' : 'var(--color-text-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                  transition: 'all 0.3s ease',
                }}>
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                {i < STEP_META.length - 1 && (
                  <div style={{
                    width: 32, height: 2, borderRadius: 1,
                    background: i < step ? 'var(--color-primary)' : 'var(--color-border)',
                    transition: 'background 0.3s ease',
                  }} />
                )}
              </div>
            ))}
          </div>

          <h2 style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: '1.5rem', fontWeight: 800, marginBottom: 4,
          }}>
            {STEP_META[step].title}
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-3)', marginBottom: 28 }}>
            {STEP_META[step].subtitle}
          </p>
        </div>

        <div style={{ padding: '0 36px', minHeight: 320, position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence custom={dir} mode="wait">
            <motion.div
              key={step}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 0 && <StepBasicInfo data={formData} update={update} />}
              {step === 1 && <StepLifestyle data={formData} update={update} />}
              {step === 2 && <StepLogistics data={formData} update={update} />}
              {step === 3 && <StepSocial data={formData} update={update} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div style={{
          padding: '28px 36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <button
            className="btn-ghost"
            onClick={prev}
            style={{
              opacity: step === 0 ? 0.3 : 1,
              pointerEvents: step === 0 ? 'none' : 'auto',
              display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            <ArrowLeft size={16} /> Back
          </button>
          <button
            className="btn-primary"
            onClick={next}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 28px',
            }}
          >
            {step === TOTAL_STEPS - 1 ? (
              <>Find My Matches <Sparkles size={16} /></>
            ) : (
              <>Continue <ArrowRight size={16} /></>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
