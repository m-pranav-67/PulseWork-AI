import React from 'react';
import { cn } from '@/lib/utils';

export function Avatar({ name = 'User', size = 'md', className }) {
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizes = {
    sm: 'h-7 w-7 text-[11px]',
    md: 'h-9 w-9 text-xs',
    lg: 'h-11 w-11 text-sm',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-[#EAE4D8] text-[#252820] border border-[#D8D2C5] font-semibold shrink-0 select-none',
        sizes[size] || sizes.md,
        className
      )}
    >
      {initials || 'U'}
    </div>
  );
}
