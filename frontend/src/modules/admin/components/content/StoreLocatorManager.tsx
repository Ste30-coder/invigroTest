import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { storeLocations } from '../../data/admin-content';
import { MapPin, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StoreLocatorManager() {
  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
        <h2 className="text-xl font-black text-green-800 flex items-center gap-2">
          <MapPin size={20} className="text-orange-500" />
          Store Locator Management
        </h2>
        <Button variant="outline" className="bg-gray-100 hover:bg-gray-200 border-none text-gray-700 font-bold px-3 py-1.5 h-auto rounded-lg shadow-sm text-[10px]">
          <Plus size={14} className="mr-1" />
          Add Location
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[400px]">
        {/* List Side */}
        <div className="lg:col-span-4 flex flex-col gap-2.5 overflow-y-auto pr-1">
          {storeLocations.map((store, idx) => (
            <Card key={store.id} className={cn(
              "p-4 rounded-xl border-2 transition-all cursor-pointer shadow-sm relative overflow-hidden group",
              store.active ? "bg-white border-green-500" : "bg-white border-transparent hover:border-gray-200"
            )}>
              <div className="flex justify-between items-start mb-1.5 relative z-10">
                <h4 className={cn("font-bold text-xs", store.active ? "text-primary" : "text-gray-700")}>{store.name}</h4>
                {store.active ? (
                  <div className="bg-green-500 text-white rounded-full p-0.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-200 group-hover:border-gray-300"></div>
                )}
              </div>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-2 relative z-10">{store.type}</p>
              <div className="flex items-start gap-1.5 text-[10px] text-gray-600 relative z-10">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5 text-gray-400"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                {store.address}
              </div>
              {store.active && (
                <div className="absolute top-0 right-0 w-20 h-20 bg-green-50 rounded-bl-full -translate-y-1/2 translate-x-1/2"></div>
              )}
            </Card>
          ))}
        </div>

        {/* Map Side (Static mockup) */}
        <div className="lg:col-span-8 rounded-2xl overflow-hidden relative shadow-inner bg-brand-sage-light/50 border border-gray-100">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.2\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")', backgroundSize: '30px' }}></div>
          
          <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-white max-w-[120px] z-10">
            <span className="text-[7px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Retail Types</span>
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-primary">
                <div className="w-1.5 h-1.5 rounded-full bg-green-700"></div>
                Clinics
              </div>
              <div className="flex items-center gap-1.5 text-[9px] font-bold text-primary">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-600"></div>
                Pet Shops
              </div>
            </div>
          </div>

          <div className="absolute top-[40%] left-[30%]">
             <div className="relative">
               <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center text-white shadow-xl shadow-green-900/20 border-2 border-white z-10 relative cursor-pointer hover:scale-110 transition-transform">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
               </div>
               <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-green-700"></div>
             </div>
          </div>

          <div className="absolute top-[60%] left-[55%]">
             <div className="relative">
               <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-orange-900/20 border-2 border-white z-10 relative cursor-pointer opacity-70 hover:opacity-100 hover:scale-110 transition-all">
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
               </div>
             </div>
          </div>
          
          <div className="absolute top-[25%] left-[75%]">
             <div className="relative">
               <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-orange-900/20 border-2 border-white z-10 relative cursor-pointer opacity-70 hover:opacity-100 hover:scale-110 transition-all">
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
               </div>
             </div>
          </div>

          <div className="absolute bottom-6 right-6 flex flex-col gap-2 shadow-lg rounded-xl overflow-hidden">
            <button className="bg-white hover:bg-gray-50 w-8 h-8 flex items-center justify-center text-gray-600 font-bold border-b border-gray-100 transition-colors">+</button>
            <button className="bg-white hover:bg-gray-50 w-8 h-8 flex items-center justify-center text-gray-600 font-bold transition-colors">-</button>
          </div>
        </div>
      </div>
    </div>
  );
}
