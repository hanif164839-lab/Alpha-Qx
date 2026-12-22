import { ChannelItem } from '../data/communityData';

interface SocialIconProps {
  id: ChannelItem['id'];
  className?: string;
}

export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  switch (id) {
    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M21.94 4.3a1.25 1.25 0 0 0-1.36-.18L2.83 11.46a1.15 1.15 0 0 0 .06 2.15l4.47 1.48 1.72 5.42a.95.95 0 0 0 1.62.36l2.48-2.66 4.78 3.5a1.2 1.2 0 0 0 1.88-.72L22.25 5.6a1.2 1.2 0 0 0-.31-1.3ZM9.36 14.37l8.2-5.15a.35.35 0 0 1 .43.55l-6.77 6.26-.26 3.1-1.6-4.76Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M21.6 7.2a2.75 2.75 0 0 0-1.94-1.95C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.66.45A2.75 2.75 0 0 0 2.4 7.2 28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .4 4.8 2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.66.45 7.66.45s5.95 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M19.32 7.23a4.77 4.77 0 0 1-3.17-1.2 4.75 4.75 0 0 1-1.6-3.03h-3.18v12.86a2.68 2.68 0 0 1-2.68 2.54 2.68 2.68 0 0 1-2.68-2.68 2.68 2.68 0 0 1 3.48-2.56V9.9a5.85 5.85 0 0 0-.8-.06A5.86 5.86 0 0 0 2.8 15.7 5.86 5.86 0 0 0 8.66 21.5a5.86 5.86 0 0 0 5.86-5.86V9.13a7.9 7.9 0 0 0 4.8 1.62V7.23Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M13.6 21.5v-8.4h2.82l.42-3.28H13.6V7.73c0-.95.26-1.6 1.63-1.6h1.74V3.2c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.34v2.41H7.4v3.28h2.82v8.4h3.38Z" />
        </svg>
      );
  }
}
