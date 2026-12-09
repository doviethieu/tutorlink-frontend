import * as React from 'react';
import { cva } from 'class-variance-authority';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset whitespace-nowrap',
  {
    variants: {
      tone: {
        neutral: 'bg-gray-100 text-gray-900 ring-gray-200',
        accent: 'bg-blue-50 text-[var(--blue)] ring-blue-200',
        success: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
        warning: 'bg-amber-50 text-amber-700 ring-amber-200',
        danger: 'bg-red-50 text-red-700 ring-red-200',
        info: 'bg-sky-50 text-sky-700 ring-sky-200',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);

const cn = (...classes) => classes.filter(Boolean).join(' ');

export function Badge({ className, tone, children, ...props }) {
  return (
    <span 
      className={cn(badgeVariants({ tone }), className)} 
      {...props} 
    >
      {children}
    </span>
  );
}

export { badgeVariants };