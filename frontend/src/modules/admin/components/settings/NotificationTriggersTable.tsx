'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { notificationTriggers as initialTriggers } from '../../data/admin-settings';
import { cn } from '@/lib/utils';

export function NotificationTriggersTable() {
  const [triggers, setTriggers] = useState(initialTriggers);

  const toggleTrigger = (id: number, field: 'email' | 'whatsapp' | 'adminPush') => {
    setTriggers(triggers.map(t => 
      t.id === id ? { ...t, [field]: !t[field] } : t
    ));
  };

  return (
    <Card className="bg-white rounded-2xl border-none shadow-sm overflow-hidden mb-6 relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gray-50 rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

      <div className="p-5 pb-3 relative z-10">
        <h3 className="text-lg font-black text-primary tracking-tight">Notification Triggers</h3>
      </div>

      <div className="overflow-x-auto relative z-10 p-2 pt-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b border-gray-100">
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest px-4 py-3">Event Trigger</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3 text-center">Email</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3 text-center">WhatsApp</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3 text-center">Admin Push</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {triggers.map((trigger) => (
              <TableRow key={trigger.id} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50">
                <TableCell className="px-4 py-3">
                  <span className={cn("text-xs font-bold", trigger.event.includes('<10') ? "text-red-600" : "text-primary")}>
                    {trigger.event}
                  </span>
                </TableCell>
                <TableCell className="py-3 text-center">
                  <div className="flex justify-center">
                    <Checkbox 
                      checked={trigger.email} 
                      onCheckedChange={() => toggleTrigger(trigger.id, 'email')}
                      className="data-[state=checked]:bg-brand-maroon-dark data-[state=checked]:border-brand-maroon-dark rounded h-3.5 w-3.5"
                    />
                  </div>
                </TableCell>
                <TableCell className="py-3 text-center">
                  <div className="flex justify-center">
                    <Checkbox 
                      checked={trigger.whatsapp} 
                      onCheckedChange={() => toggleTrigger(trigger.id, 'whatsapp')}
                      className="data-[state=checked]:bg-brand-maroon-dark data-[state=checked]:border-brand-maroon-dark rounded h-3.5 w-3.5"
                    />
                  </div>
                </TableCell>
                <TableCell className="py-3 text-center">
                  <div className="flex justify-center">
                    <Checkbox 
                      checked={trigger.adminPush} 
                      onCheckedChange={() => toggleTrigger(trigger.id, 'adminPush')}
                      className="data-[state=checked]:bg-brand-maroon-dark data-[state=checked]:border-brand-maroon-dark rounded h-3.5 w-3.5"
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
