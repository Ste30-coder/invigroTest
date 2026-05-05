import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminPageHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  primaryAction?: {
    label: string;
    onClick?: () => void;
    icon?: React.ReactNode;
  };
  secondaryActions?: {
    label: string;
    onClick?: () => void;
    icon?: React.ReactNode;
  }[];
  tabs?: {
    label: string;
    isActive?: boolean;
    onClick?: () => void;
  }[];
}

export function AdminPageHeader({
  label,
  title,
  subtitle,
  primaryAction,
  secondaryActions,
  tabs,
}: AdminPageHeaderProps) {
  return (
    <div className="space-y-4 mb-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          {label && (
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60 block mb-0.5">
              {label}
            </span>
          )}
          <h1 className="text-xl md:text-2xl font-black text-primary tracking-tight leading-none">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-400 font-medium text-[10px] max-w-md mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {secondaryActions?.map((action, idx) => (
            <Button
              key={idx}
              variant="outline"
              onClick={action.onClick}
              className="bg-white border-gray-100 hover:bg-gray-50 text-black px-3 py-1.5 rounded-lg font-bold text-[10px] shadow-sm transition-all flex items-center gap-1.5 h-8"
            >
              {action.icon}
              {action.label}
            </Button>
          ))}
          {primaryAction && (
            <Button
              onClick={primaryAction.onClick}
              className="bg-primary hover:bg-brand-maroon-dark text-white px-4 py-1.5 rounded-lg font-bold text-[10px] shadow-lg shadow-primary/5 transition-all flex items-center gap-1.5 h-8"
            >
              {primaryAction.icon || <Plus size={14} />}
              {primaryAction.label}
            </Button>
          )}
        </div>
      </div>

      {tabs && (
        <div className="flex items-center gap-6 border-b border-gray-100">
          {tabs.map((tab, index) => (
            <Button
              key={index}
              variant="ghost"
              onClick={tab.onClick}
              className={cn(
                "pb-2 text-xs font-bold transition-all relative h-auto rounded-none p-0 hover:bg-transparent",
                tab.isActive
                  ? "text-primary"
                  : "text-gray-400 hover:text-gray-600"
              )}
            >
              {tab.label}
              {tab.isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
