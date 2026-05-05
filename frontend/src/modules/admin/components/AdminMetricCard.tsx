import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface AdminMetricCardProps {
  title: string;
  value: string;
  badge?: {
    label: string;
    variant: 'success' | 'warning' | 'danger' | 'info';
  };
  description?: string;
  icon?: LucideIcon;
  variant?: 'default' | 'primary';
}

export function AdminMetricCard({
  title,
  value,
  badge,
  description,
  icon: Icon,
  variant = 'default',
}: AdminMetricCardProps) {
  if (variant === 'primary') {
    return (
      <Card className="bg-brand-maroon-dark text-white p-5 rounded-2xl border-none shadow-2xl relative overflow-hidden group">
        {/* Decorative pattern */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <div className="w-20 h-20 border-4 border-white rounded-full translate-x-10 -translate-y-10" />
        </div>
        
        <div className="relative z-10 space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
            {title}
          </span>
          <div className="space-y-1">
            <h3 className="text-2xl font-black tracking-tight">{value}</h3>
            {description && (
              <p className="text-[10px] opacity-60 font-medium">{description}</p>
            )}
          </div>
        </div>

        {/* Brand visual element */}
        <div className="absolute bottom-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform duration-500">
           <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
             <path d="M20 0L40 20L20 40L0 20L20 0Z" fill="white" />
           </svg>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-white/50 backdrop-blur-sm p-5 rounded-2xl border-none shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div className={cn(
          "p-2.5 rounded-xl",
          badge?.variant === 'success' ? "bg-green-100 text-green-600" :
          badge?.variant === 'warning' ? "bg-orange-100 text-orange-600" :
          badge?.variant === 'danger' ? "bg-red-100 text-red-600" :
          "bg-blue-100 text-blue-600"
        )}>
          {Icon && <Icon size={18} />}
        </div>
        {badge && (
          <span className={cn(
            "px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider",
            badge.variant === 'success' ? "bg-green-100 text-green-600" :
            badge.variant === 'warning' ? "bg-orange-100 text-orange-600" :
            badge.variant === 'danger' ? "bg-red-100 text-red-600" :
            "bg-blue-100 text-blue-600"
          )}>
            {badge.label}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          {title}
        </span>
        <h3 className="text-2xl font-black text-primary tracking-tight">
          {value}
        </h3>
      </div>
    </Card>
  );
}
