import { UserProfile, Match } from './types';

// Weights for each category
const WEIGHTS = {
  lifestyle: 0.4,
  logistics: 0.35,
  social: 0.25,
};

function lifestyleScore(a: UserProfile, b: UserProfile): number {
  let score = 0;
  let maxScore = 0;

  // Sleep schedule (high importance)
  maxScore += 30;
  if (a.sleepSchedule === b.sleepSchedule) score += 30;
  else if (a.sleepSchedule === 'Flexible' || b.sleepSchedule === 'Flexible') score += 20;
  else score += 5;

  // Cleanliness (high importance — difference penalty)
  maxScore += 30;
  const cleanDiff = Math.abs(a.cleanliness - b.cleanliness);
  score += Math.max(0, 30 - cleanDiff * 10);

  // Smoking (dealbreaker-ish)
  maxScore += 20;
  if (a.smoking === b.smoking) score += 20;
  else score += 2;

  // Drinking
  maxScore += 10;
  const drinkLevels = { 'Never': 0, 'Occasionally': 1, 'Regularly': 2 };
  const drinkDiff = Math.abs(drinkLevels[a.drinking] - drinkLevels[b.drinking]);
  score += Math.max(0, 10 - drinkDiff * 5);

  // Pets
  maxScore += 10;
  if (a.pets === b.pets) score += 10;
  else if (a.pets === 'Okay with them' || b.pets === 'Okay with them') score += 6;
  else score += 0;

  return Math.round((score / maxScore) * 100);
}

function logisticsScore(a: UserProfile, b: UserProfile): number {
  let score = 0;
  let maxScore = 0;

  // Budget overlap (very important)
  maxScore += 50;
  const overlapMin = Math.max(a.budgetMin, b.budgetMin);
  const overlapMax = Math.min(a.budgetMax, b.budgetMax);
  if (overlapMin <= overlapMax) {
    const overlapRange = overlapMax - overlapMin;
    const totalRange = Math.max(a.budgetMax, b.budgetMax) - Math.min(a.budgetMin, b.budgetMin);
    score += Math.round((overlapRange / totalRange) * 50);
  }

  // Location match
  maxScore += 30;
  if (a.location.toLowerCase().trim() === b.location.toLowerCase().trim()) score += 30;
  else if (
    a.location.toLowerCase().includes(b.location.toLowerCase()) ||
    b.location.toLowerCase().includes(a.location.toLowerCase())
  ) score += 18;

  // Move-in date proximity (within 30 days is great)
  maxScore += 20;
  const dateA = new Date(a.moveInDate).getTime();
  const dateB = new Date(b.moveInDate).getTime();
  const daysDiff = Math.abs(dateA - dateB) / (1000 * 60 * 60 * 24);
  if (daysDiff <= 7) score += 20;
  else if (daysDiff <= 30) score += 14;
  else if (daysDiff <= 60) score += 8;
  else score += 2;

  return Math.round((score / maxScore) * 100);
}

function socialScore(a: UserProfile, b: UserProfile): number {
  let score = 0;
  let maxScore = 0;

  // Personality compatibility (opposites CAN attract, but similar is safer)
  maxScore += 30;
  if (a.personality === b.personality) score += 30;
  else if (a.personality === 'Ambivert' || b.personality === 'Ambivert') score += 22;
  else score += 10;

  // Guest policy
  maxScore += 30;
  const guestLevels = { 'Rarely': 0, 'Sometimes': 1, 'Frequently': 2 };
  const guestDiff = Math.abs(guestLevels[a.guestPolicy] - guestLevels[b.guestPolicy]);
  score += Math.max(0, 30 - guestDiff * 15);

  // Work from home
  maxScore += 15;
  if (a.workFromHome === b.workFromHome) score += 15;
  else score += 5;

  // Noise level
  maxScore += 25;
  const noiseDiff = Math.abs(a.noiseLevel - b.noiseLevel);
  score += Math.max(0, 25 - noiseDiff * 8);

  return Math.round((score / maxScore) * 100);
}

function generateTags(a: UserProfile, b: UserProfile): string[] {
  const tags: string[] = [];
  if (a.sleepSchedule === b.sleepSchedule) tags.push(`Both ${a.sleepSchedule}s`);
  if (a.cleanliness === b.cleanliness) tags.push(`Same cleanliness`);
  if (a.personality === b.personality) tags.push(`Fellow ${a.personality}`);
  if (!a.smoking && !b.smoking) tags.push('Non-smokers');
  if (a.pets === b.pets && a.pets === 'Love them') tags.push('Pet lovers');
  
  const overlapMin = Math.max(a.budgetMin, b.budgetMin);
  const overlapMax = Math.min(a.budgetMax, b.budgetMax);
  if (overlapMin <= overlapMax) tags.push(`Budget overlap`);
  
  if (a.guestPolicy === b.guestPolicy) tags.push(`${a.guestPolicy} guests`);
  return tags.slice(0, 4);
}

export function calculateMatch(currentUser: UserProfile, candidate: UserProfile): Match {
  const ls = lifestyleScore(currentUser, candidate);
  const lo = logisticsScore(currentUser, candidate);
  const so = socialScore(currentUser, candidate);

  const overall = Math.round(
    ls * WEIGHTS.lifestyle + lo * WEIGHTS.logistics + so * WEIGHTS.social
  );

  return {
    user: candidate,
    score: overall,
    breakdown: {
      lifestyle: ls,
      logistics: lo,
      social: so,
    },
    tags: generateTags(currentUser, candidate),
  };
}

export function findMatches(currentUser: UserProfile, allUsers: UserProfile[]): Match[] {
  return allUsers
    .filter(u => u.id !== currentUser.id)
    .map(u => calculateMatch(currentUser, u))
    .sort((a, b) => b.score - a.score);
}
