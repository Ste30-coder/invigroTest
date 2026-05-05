import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <div className={cn("relative flex items-center h-10", className)}>
      <Image
        src="/images/logo.webp"
        alt="Invigro"
        width={150}
        height={40}
        className="object-contain w-auto h-full"
        priority
      />
    </div>
  );
}
