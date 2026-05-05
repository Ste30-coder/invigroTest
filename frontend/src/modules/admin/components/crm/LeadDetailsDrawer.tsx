'use client'

import React, { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from '@/components/ui/sheet';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { X } from 'lucide-react';

interface Lead {
  id: string;
  contactName: string;
  initials: string;
  notes: {
    author: string;
    time: string;
    content: string;
  }[];
}

interface LeadDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead?: Lead;
}

export function LeadDetailsDrawer({ open, onOpenChange, lead }: LeadDetailsDrawerProps) {
  const [newNote, setNewNote] = useState('');

  if (!lead) return null;

  const handleSaveNote = () => {
    if (newNote.trim()) {
      // Logic to save the note would go here
      setNewNote('');
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md border-l border-gray-100 shadow-2xl p-0 flex flex-col bg-white">
        <SheetHeader className="px-8 py-6 border-b border-gray-100 flex flex-row items-center justify-between space-y-0">
          <SheetTitle className="text-xl font-black text-primary tracking-tight">Lead Details</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-black hover:bg-gray-50 rounded-full h-8 w-8">
              <X size={18} />
            </Button>
          </SheetClose>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="flex flex-col items-center mb-10 text-center">
            <Avatar className="w-24 h-24 mb-4 border-4 border-white shadow-sm">
              <AvatarFallback className="bg-orange-100 text-orange-800 text-2xl font-black">{lead.initials}</AvatarFallback>
            </Avatar>
            <h3 className="text-2xl font-black text-primary">{lead.contactName}</h3>
            <p className="text-sm font-bold text-gray-400 mt-1">Lead ID: {lead.id}</p>
          </div>

          <div className="space-y-4 mb-8">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Internal Notes</h4>
            
            {lead.notes && lead.notes.length > 0 ? (
              lead.notes.map((note, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-sm text-primary">{note.author}</span>
                    <span className="text-xs text-gray-400 font-medium">{note.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{note.content}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 text-center py-4">No internal notes yet.</p>
            )}
          </div>
        </div>

        <div className="p-8 border-t border-gray-100 bg-white">
          <div className="mb-4 space-y-2">
            <Label htmlFor="new-note" className="sr-only">New Note</Label>
            <Textarea 
              id="new-note"
              placeholder="Add a new note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="resize-none bg-gray-50 border-transparent rounded-2xl focus-visible:ring-primary/20 p-4 min-h-[100px] text-sm"
            />
          </div>
          <Button 
            className="w-full bg-brand-maroon-dark hover:bg-black text-white font-bold py-6 rounded-2xl shadow-xl transition-all h-auto text-sm"
            onClick={handleSaveNote}
            disabled={!newNote.trim()}
          >
            Save Note
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
