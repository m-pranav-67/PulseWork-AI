import React from 'react';
import { cn } from '@/lib/utils';

const variants = {
  default: 'bg-[#C6D0BC]/45 text-[#252820] border-[#C6D0BC]',
  success: 'bg-[#526B56]/15 text-[#526B56] border-[#526B56]/30',
  warning: 'bg-[#C66A47]/15 text-[#C66A47] border-[#C66A47]/30',
  error: 'bg-rose-100 text-rose-800 border-rose-200',
  neutral: 'bg-[#EAE4D8] text-[#252820] border-[#D8D2C5]',
};

export function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium',
        variants[variant] || variants.default,
        className
      )}
    >
      {children}
    </span>
  );
}
