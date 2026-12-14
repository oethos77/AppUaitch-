import { useState } from 'react';
import { CupSoda, Flame, Pizza, UtensilsCrossed } from 'lucide-react';
import type { MenuItem } from '../types/app';

interface MenuVisualProps {
  item: MenuItem;
  className?: string;
}

export function MenuVisual({ item, className = '' }: MenuVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <img
        src={item.image}
        alt={item.imageAlt || item.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  // Intentional typographic/SVG visual covers for secondary items
  const variant = item.visualVariant;
  let Icon = Pizza;
  let bgClass = 'bg-[#171C24] text-[#F8FAFC]';
  let accentClass = 'text-[#E31837]';
  let label = 'Forno a lenha';

  if (variant === 'espeto' || variant === 'costela') {
    Icon = Flame;
    bgClass = 'bg-[#1E1919] text-[#F8FAFC]';
    accentClass = 'text-[#E31837]';
    label = 'Na brasa';
  } else if (variant === 'suco') {
    Icon = CupSoda;
    bgClass = 'bg-[#FDECEE] text-[#0F172A]';
    accentClass = 'text-[#E31837]';
    label = 'Feito na hora';
  } else if (variant === 'refri') {
    Icon = UtensilsCrossed;
    bgClass = 'bg-[#EEF3F8] text-[#0F172A]';
    accentClass = 'text-[#E31837]';
    label = 'Bem gelado';
  } else if (variant === 'calabresa') {
    Icon = Pizza;
    bgClass = 'bg-[#221518] text-[#F8FAFC]';
    accentClass = 'text-[#E31837]';
    label = 'Receita da casa';
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center p-3 select-none relative overflow-hidden ${bgClass} ${className}`}
      aria-label={item.name}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-2 bg-current/10"
        aria-hidden="true"
      >
        <Icon className={`w-7 h-7 ${accentClass}`} strokeWidth={1.75} />
      </div>
      <span className="font-display text-sm font-semibold leading-tight text-center">
        {label}
      </span>
    </div>
  );
}
