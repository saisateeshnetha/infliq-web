import { BadgeCheck } from 'lucide-react';

export function VerifiedBadge({ className = 'h-4 w-4' }) {
  return (
    <BadgeCheck
      className={`${className} shrink-0 fill-[#5f03ff] text-white dark:fill-[#7c3aed]`}
      aria-label="Verified"
    />
  );
}
