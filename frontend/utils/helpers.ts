export function formatTimeAgo(timestamp: string): string {
  const now = new Date();
  const past = new Date(timestamp);
  const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return past.toLocaleDateString();
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function getCourseImageUrl(courseId: number, imageUrl?: string): string {
  if (imageUrl) return imageUrl;
  return `https://picsum.photos/seed/${courseId}/800/400`;
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getVibeIcon(vibe: string): string {
  const vibeMap: Record<string, string> = {
    bucket_list: '🎯',
    hidden_gem: '💎',
    overrated: '👎',
    worth_the_hype: '🔥',
    best_value: '💰',
    walking_only: '🚶',
    best_greens: '🟢',
    underrated: '👍',
    resort_vibes: '🏨',
    links_style: '⛳',
  };
  return vibeMap[vibe] || '⛳';
}

export function getPersonalityIcon(personality: string): string {
  const personalityMap: Record<string, string> = {
    links_purist: '🏌️‍♂️',
    muni_hunter: '🎣',
    resort_chaser: '🏝️',
    bucket_lister: '📋',
    local_legend: '👑',
  };
  return personalityMap[personality] || '🏌️';
}

export function daysInRange(days: number): string {
  if (days === 1) return 'this week';
  if (days === 7) return 'this week';
  if (days === 30) return 'this month';
  if (days === 365) return 'this year';
  return `last ${days} days`;
}
