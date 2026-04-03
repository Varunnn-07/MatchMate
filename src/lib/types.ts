export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Prefer not to say';
  avatar?: string;
  bio?: string;

  // Lifestyle
  sleepSchedule: 'Early Bird' | 'Night Owl' | 'Flexible';
  cleanliness: 1 | 2 | 3 | 4 | 5;
  smoking: boolean;
  drinking: 'Never' | 'Occasionally' | 'Regularly';
  pets: 'Love them' | 'Okay with them' | 'Allergic/No';

  // Logistics
  budgetMin: number;
  budgetMax: number;
  location: string;
  moveInDate: string; // ISO date string

  // Social
  personality: 'Introvert' | 'Ambivert' | 'Extrovert';
  guestPolicy: 'Rarely' | 'Sometimes' | 'Frequently';
  workFromHome: boolean;
  noiseLevel: 1 | 2 | 3 | 4 | 5;
}

export interface Match {
  user: UserProfile;
  score: number; // 0-100
  breakdown: {
    lifestyle: number;
    logistics: number;
    social: number;
  };
  tags: string[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export interface ChatRoom {
  id: string;
  participants: string[];
  messages: Message[];
  lastMessage?: Message;
}
