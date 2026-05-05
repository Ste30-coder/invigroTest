"use client";
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { pipelineStages } from '../../data/admin-crm';

export function LeadPipeline() {
  const [view, setView] = useState<'Weekly' | 'Monthly'>('Monthly');

  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-black text-primary">Active Lead Pipeline</h2>
          <p className="text-gray-500 text-sm">Visualizing movement from discovery to conversion</p>
        </div>
        <div className="flex space-x-2 bg-white rounded-full p-1 shadow-sm">
          <Button
            variant="ghost"
            className={cn(
              "rounded-full px-6 py-2 text-sm font-bold transition-all h-auto",
              view === 'Weekly' ? "bg-brand-maroon-dark text-white" : "text-gray-500 hover:text-black hover:bg-gray-50"
            )}
            onClick={() => setView('Weekly')}
          >
            Weekly View
          </Button>
          <Button
            variant="ghost"
            className={cn(
              "rounded-full px-6 py-2 text-sm font-bold transition-all h-auto",
              view === 'Monthly' ? "bg-brand-maroon-dark text-white" : "text-gray-500 hover:text-black hover:bg-gray-50"
            )}
            onClick={() => setView('Monthly')}
          >
            Monthly View
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-stretch gap-4">
        {pipelineStages.map((stage, idx) => (
          <React.Fragment key={stage.id}>
            <Card
              className={cn(
                "flex-1 p-6 rounded-[2rem] border-none flex flex-col justify-between min-h-[140px] relative overflow-hidden transition-all duration-300 shadow-sm",
                stage.name === 'Converted' ? "bg-brand-maroon-dark text-white shadow-xl scale-105 z-10" : "bg-white text-primary"
              )}
            >
              <div className="relative z-10">
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-widest block mb-2",
                  stage.name === 'Converted' ? "text-white/60" : "text-gray-400"
                )}>
                  STAGE 0{stage.id}
                </span>
                <h3 className="text-xl font-black mb-4">{stage.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black tracking-tight">{stage.count}</span>
                  <span className={cn("text-xs font-bold", stage.name === 'Converted' ? "text-white/80" : "text-gray-500")}>leads</span>
                </div>
              </div>

              {/* Highlight bar for non-converted */}
              {stage.name !== 'Converted' && (
                <div className={cn(
                  "absolute left-0 top-0 bottom-0 w-1.5",
                  stage.name === 'New' ? "bg-green-400" :
                    stage.name === 'Contacted' ? "bg-orange-400" : "bg-gray-300"
                )} />
              )}
            </Card>

            {/* Arrow separator */}
            {idx < pipelineStages.length - 1 && (
              <div className="hidden md:flex items-center justify-center text-gray-300 px-2">
                <ChevronRight size={24} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
