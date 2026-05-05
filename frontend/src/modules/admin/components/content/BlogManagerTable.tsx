'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Filter, Edit2, Trash2, Bell } from 'lucide-react';
import { blogPosts } from '../../data/admin-content';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'Published': return <Badge className="bg-white text-green-700 hover:bg-white border-none text-[9px] font-bold shadow-sm px-2 py-0"><div className="w-1 h-1 rounded-full bg-green-500 mr-1.5" />Published</Badge>;
    case 'Draft': return <Badge className="bg-white text-gray-500 hover:bg-white border-none text-[9px] font-bold shadow-sm px-2 py-0"><div className="w-1 h-1 rounded-full bg-gray-300 mr-1.5" />Draft</Badge>;
    case 'Scheduled': return <Badge className="bg-white text-orange-600 hover:bg-white border-none text-[9px] font-bold shadow-sm px-2 py-0"><div className="w-1 h-1 rounded-full bg-orange-500 mr-1.5" />Scheduled</Badge>;
    default: return <Badge variant="secondary" className="text-[9px]">{status}</Badge>;
  }
};

export function BlogManagerTable() {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest block mb-1">EDITORIAL HUB</span>
          <h2 className="text-2xl font-black text-green-800 tracking-tight">Content Manager - Blog</h2>
        </div>
        <Button className="bg-brand-maroon-dark hover:bg-black text-white font-bold px-5 py-2 h-auto rounded-xl shadow-xl transition-all text-xs">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Create New Post
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-white p-5 rounded-2xl border-none shadow-sm">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Total Articles</span>
          <h3 className="text-2xl font-black text-primary tracking-tight mb-1.5">1,284</h3>
          <p className="text-[9px] text-green-600 font-bold uppercase tracking-widest flex items-center gap-1">
             <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
             12% increase this month
          </p>
        </Card>

        <Card className="bg-white p-5 rounded-2xl border-none shadow-sm">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Avg. Engagement</span>
          <h3 className="text-2xl font-black text-primary tracking-tight mb-1.5">4.2m</h3>
          <p className="text-[9px] text-orange-600 font-bold uppercase tracking-widest flex items-center gap-1">
             <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
             High reader retention
          </p>
        </Card>

        <Card className="bg-green-700 text-white p-5 rounded-2xl border-none shadow-lg relative overflow-hidden flex flex-col justify-center">
          <div className="absolute right-4 top-4 text-white/20">
            <Bell size={24} />
          </div>
          <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest block mb-1.5 relative z-10">Live Performance</span>
          <h3 className="text-lg font-black tracking-tight mb-1 relative z-10">Optimization Required</h3>
          <p className="text-[10px] text-white/80 font-medium relative z-10 leading-tight">
            3 draft articles are currently past their scheduled date.
          </p>
        </Card>
      </div>

      <Card className="bg-brand-sage-light p-1.5 rounded-2xl border-none shadow-sm overflow-hidden">
        <div className="bg-white/50 backdrop-blur-md rounded-xl p-4 pb-0 flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100/50 gap-3">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="bg-transparent space-x-4 h-auto p-0">
              <TabsTrigger value="all" className="data-[state=active]:bg-green-700 data-[state=active]:text-white data-[state=active]:shadow-md rounded-full px-3 py-1 text-[10px] font-bold transition-all">All Posts</TabsTrigger>
              <TabsTrigger value="wellness" className="data-[state=active]:bg-green-700 data-[state=active]:text-white data-[state=active]:shadow-md rounded-full px-3 py-1 text-[10px] font-bold transition-all text-gray-500 hover:text-black">Wellness</TabsTrigger>
              <TabsTrigger value="nutrition" className="data-[state=active]:bg-green-700 data-[state=active]:text-white data-[state=active]:shadow-md rounded-full px-3 py-1 text-[10px] font-bold transition-all text-gray-500 hover:text-black">Nutrition</TabsTrigger>
              <TabsTrigger value="guides" className="data-[state=active]:bg-green-700 data-[state=active]:text-white data-[state=active]:shadow-md rounded-full px-3 py-1 text-[10px] font-bold transition-all text-gray-500 hover:text-black">Guides</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button variant="ghost" className="text-gray-500 font-bold text-[10px] hover:bg-white hover:text-black rounded-lg h-7 mb-2 whitespace-nowrap px-3 border border-transparent hover:border-gray-200 transition-all">
            <Filter size={12} className="mr-1.5" />
            Filters
          </Button>
        </div>

        <div className="bg-white/50 backdrop-blur-md rounded-b-xl">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-b border-gray-200/50">
                  <TableHead className="text-[9px] font-bold text-gray-500 uppercase tracking-widest px-4 py-3">Article Title</TableHead>
                  <TableHead className="text-[9px] font-bold text-gray-500 uppercase tracking-widest py-3">Category</TableHead>
                  <TableHead className="text-[9px] font-bold text-gray-500 uppercase tracking-widest py-3">Author</TableHead>
                  <TableHead className="text-[9px] font-bold text-gray-500 uppercase tracking-widest py-3">Status</TableHead>
                  <TableHead className="text-[9px] font-bold text-gray-500 uppercase tracking-widest py-3">Date</TableHead>
                  <TableHead className="text-[9px] font-bold text-gray-500 uppercase tracking-widest py-3 text-right pr-4">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {blogPosts.map((post) => (
                  <TableRow key={post.id} className="hover:bg-white/80 transition-colors border-b border-gray-100/50">
                    <TableCell className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg overflow-hidden shrink-0 shadow-sm relative">
                          <Image src="/images/home/about_2.png" alt={post.title} fill className="object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-primary leading-tight">{post.title}</h4>
                          <span className="text-[8px] text-gray-400 font-medium">SEO Score: {post.id === 1 ? '92/100' : post.id === 2 ? '78/100' : '95/100'}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <Badge variant="outline" className={cn(
                        "bg-white border-gray-200 text-[9px] font-bold tracking-wider rounded px-1.5 py-0",
                        post.category === 'Wellness' ? 'text-green-600' :
                        post.category === 'Nutrition' ? 'text-orange-600' : 'text-blue-600'
                      )}>
                        {post.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-gray-200 overflow-hidden shrink-0 border border-white relative">
                           <Image src="/images/home/testimonial_user_courtney_1776403299233.png" alt={post.author} fill className="object-cover" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-700">{post.author}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      {getStatusBadge(post.status)}
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-gray-600">{post.date}</span>
                        <span className="text-[8px] text-gray-400 font-medium">{post.time}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-right pr-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 hover:text-black hover:bg-white rounded-lg">
                          <Edit2 size={12} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                          <Trash2 size={12} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="p-4 border-t border-gray-100/50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[9px] text-gray-500 font-medium uppercase tracking-widest">Showing 1 - 10 of 1,284 results</p>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-black hover:bg-white h-6 px-1.5">&lt;</Button>
              <Button variant="ghost" size="sm" className="bg-green-700 text-white hover:bg-green-800 w-6 h-6 rounded-md p-0 font-bold text-[10px] shadow-sm">1</Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:bg-white w-6 h-6 rounded-md p-0 font-bold text-[10px]">2</Button>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:bg-white w-6 h-6 rounded-md p-0 font-bold text-[10px]">3</Button>
              <span className="text-gray-400 text-[10px] px-1">...</span>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:bg-white w-6 h-6 rounded-md p-0 font-bold text-[10px]">129</Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-black hover:bg-white h-6 px-1.5">&gt;</Button>
            </div>
          </div>
        </div>
      </Card>
      
      <Button className="w-full mt-4 bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl shadow-xl text-xs h-auto transition-all">
        Publish Live
      </Button>
    </div>
  );
}
