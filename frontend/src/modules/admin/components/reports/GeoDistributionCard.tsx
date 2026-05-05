import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { geoDistribution } from '../../data/admin-reports';

export function GeoDistributionCard() {
  return (
    <Card className="bg-brand-maroon-dark text-white p-8 rounded-[2rem] border-none shadow-xl h-full relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
          <path d="M 0 100 Q 100 50 200 100 T 400 100 L 400 400 L 0 400 Z" fill="none" stroke="white" strokeWidth="2" />
          <path d="M 0 150 Q 100 100 200 150 T 400 150 L 400 400 L 0 400 Z" fill="none" stroke="white" strokeWidth="2" />
          <path d="M 0 200 Q 100 150 200 200 T 400 200 L 400 400 L 0 400 Z" fill="none" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 mb-10">
        <h3 className="text-xl font-black mb-2">Geo-Distribution</h3>
        <p className="text-xs text-white/60 font-medium">Top performing regions by density</p>
      </div>

      <div className="relative z-10 space-y-8">
        {geoDistribution.map((region, idx) => (
          <div key={idx} className="space-y-3">
            <div className="flex justify-between items-center text-sm font-bold">
              <span>{region.region}</span>
              <span>{region.percentage}%</span>
            </div>
            <Progress value={region.percentage} className="h-1.5 bg-white/20" />
          </div>
        ))}
      </div>
    </Card>
  );
}
