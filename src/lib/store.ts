import { create } from 'zustand';
import { UserProfile, Match, Message } from './types';
import { MOCK_USERS, DEFAULT_USER } from './mockData';
import { findMatches } from './matching';

interface AppState {
  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (t: 'light' | 'dark') => void;

  // Current user
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  updateCurrentUser: (partial: Partial<UserProfile>) => void;

  // Onboarding
  onboardingComplete: boolean;
  setOnboardingComplete: (v: boolean) => void;
  onboardingStep: number;
  setOnboardingStep: (s: number) => void;

  // Matches
  matches: Match[];
  computeMatches: () => void;
  selectedMatch: Match | null;
  setSelectedMatch: (m: Match | null) => void;

  // Filters
  filters: {
    budgetMax: number;
    gender: string;
    minScore: number;
  };
  setFilters: (f: Partial<AppState['filters']>) => void;

  // Chat
  chatMessages: Record<string, Message[]>;
  addMessage: (roomId: string, msg: Message) => void;
  activeChatUserId: string | null;
  setActiveChatUserId: (id: string | null) => void;

  // Nav
  activeTab: 'discover' | 'chat' | 'profile';
  setActiveTab: (t: 'discover' | 'chat' | 'profile') => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Theme - default to light, will be overridden by localStorage on mount
  theme: 'light',
  toggleTheme: () => {
    const newTheme = get().theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    try { localStorage.setItem('matematch-theme', newTheme); } catch {}
    set({ theme: newTheme });
  },
  setTheme: (t) => {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('matematch-theme', t); } catch {}
    set({ theme: t });
  },

  currentUser: DEFAULT_USER,
  setCurrentUser: (user) => set({ currentUser: user }),
  updateCurrentUser: (partial) =>
    set((s) => ({ currentUser: { ...s.currentUser, ...partial } })),

  onboardingComplete: false,
  setOnboardingComplete: (v) => set({ onboardingComplete: v }),
  onboardingStep: 0,
  setOnboardingStep: (s) => set({ onboardingStep: s }),

  matches: [],
  computeMatches: () => {
    const { currentUser } = get();
    const matches = findMatches(currentUser, MOCK_USERS);
    set({ matches });
  },
  selectedMatch: null,
  setSelectedMatch: (m) => set({ selectedMatch: m }),

  filters: {
    budgetMax: 35000,
    gender: 'All',
    minScore: 0,
  },
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),

  chatMessages: {},
  addMessage: (roomId, msg) =>
    set((s) => ({
      chatMessages: {
        ...s.chatMessages,
        [roomId]: [...(s.chatMessages[roomId] || []), msg],
      },
    })),
  activeChatUserId: null,
  setActiveChatUserId: (id) => set({ activeChatUserId: id }),

  activeTab: 'discover',
  setActiveTab: (t) => set({ activeTab: t }),
}));
