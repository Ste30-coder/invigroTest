import React from 'react';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { featureMatrix } from '@/modules/b2b/data/b2b-tiers';
import { CheckCircle2 } from 'lucide-react';

export function FeatureComparisonMatrix() {
  const renderCell = (val: string) => {
    if (val === 'yes') return <CheckCircle2 size={18} className="text-green-600 mx-auto" />;
    if (val === '-') return <span className="text-gray-300 font-bold">—</span>;
    return <span className="font-bold text-gray-700">{val}</span>;
  };

  return (
    <div className="mb-16">
      <div className="flex justify-between items-end mb-6">
        <h3 className="text-xl font-black text-green-800">Feature Comparison Matrix</h3>
        <span className="text-xs font-bold text-gray-400">Last updated: Oct 2023</span>
      </div>

      <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#ECFDF5]/30 hover:bg-[#ECFDF5]/30">
              <TableHead className="font-bold text-black py-4 px-8 w-[30%]">Core Benefits</TableHead>
              <TableHead className="font-bold text-center text-black py-4">Bronze</TableHead>
              <TableHead className="font-bold text-center text-brand-maroon-dark py-4 bg-[#ECFDF5]/50 border-x border-green-100">Silver</TableHead>
              <TableHead className="font-bold text-center text-[#C28C2E] py-4 bg-[#FFF4E5]/30">Gold</TableHead>
              <TableHead className="font-bold text-center text-black py-4 bg-gray-50">Platinum</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {featureMatrix.map((row, i) => (
              <TableRow key={i} className="border-b border-gray-50 hover:bg-transparent">
                <TableCell className="font-bold text-gray-700 py-5 px-8">{row.feature}</TableCell>
                <TableCell className="text-center">{renderCell(row.bronze)}</TableCell>
                <TableCell className="text-center bg-[#ECFDF5]/20 border-x border-green-50">{renderCell(row.silver)}</TableCell>
                <TableCell className="text-center bg-[#FFF4E5]/10">{renderCell(row.gold)}</TableCell>
                <TableCell className="text-center bg-gray-50/50">{renderCell(row.platinum)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
