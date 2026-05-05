"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Download, ExternalLink, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { recentInquiries } from "../../data/admin-crm";
import { LeadDetailsDrawer } from "./LeadDetailsDrawer";

export function RecentInquiriesTable() {
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const selectedLead = recentInquiries.find((lead) => lead.id === selectedLeadId);

  return (
    <>
      <Card className="mb-8 overflow-hidden rounded-[2rem] border-none bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <h2 className="text-xl font-black tracking-tight text-primary">
            Recent Inquiries
          </h2>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="flex h-10 items-center gap-2 rounded-xl border-gray-200 px-4 text-xs font-bold text-gray-600"
            >
              <Filter size={14} />
              Filter By Source
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10 rounded-xl border-gray-200 text-gray-600"
            >
              <Download size={14} />
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-gray-100 hover:bg-transparent">
                <TableHead className="py-3 pl-4 text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Lead Name
                </TableHead>
                <TableHead className="py-3 text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Type
                </TableHead>
                <TableHead className="py-3 text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Source
                </TableHead>
                <TableHead className="py-3 text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Status
                </TableHead>
                <TableHead className="py-3 text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Probability
                </TableHead>
                <TableHead className="py-3 text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Inquiry Date
                </TableHead>
                <TableHead className="py-3 pr-4 text-right text-[9px] font-black uppercase tracking-widest text-gray-400">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {recentInquiries.map((lead) => (
                <TableRow
                  key={lead.id}
                  className="group cursor-pointer border-gray-100 transition-colors hover:bg-gray-50/50"
                  onClick={() => setSelectedLeadId(lead.id)}
                >
                  <TableCell className="py-3 pl-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-[10px] font-black text-primary">
                        {lead.contactName
                          .split(" ")
                          .map((name: string) => name[0])
                          .join("")}
                      </div>

                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold leading-none text-primary">
                          {lead.contactName}
                        </h4>
                        <p className="text-[10px] text-gray-400">
                          {lead.contactEmail || lead.contactPhone}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="py-3">
                    <Badge
                      variant="secondary"
                      className="rounded-full border-none bg-gray-100 px-2 py-0 text-[9px] font-bold uppercase tracking-widest text-gray-500"
                    >
                      Lead
                    </Badge>
                  </TableCell>

                  <TableCell className="py-3 text-[10px] font-bold text-gray-400">
                    {lead.source}
                  </TableCell>

                  <TableCell className="py-3">
                    <Badge
                      className={cn(
                        "rounded-full border-none px-2 py-0 text-[9px] font-bold uppercase tracking-wider shadow-none",
                        lead.status === "CONVERTED"
                          ? "bg-green-100 text-green-600"
                          : lead.status === "CONTACTED"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-orange-100 text-orange-600"
                      )}
                    >
                      {lead.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="py-3">
                    <div className="w-16 space-y-1">
                      <span className="text-[9px] font-black text-primary">
                        75%
                      </span>
                      <Progress value={75} className="h-1 bg-gray-100" />
                    </div>
                  </TableCell>

                  <TableCell className="py-3 text-[10px] font-bold text-gray-400">
                    {lead.date.split(",")[0]}
                  </TableCell>

                  <TableCell className="py-3 pr-4 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedLeadId(lead.id);
                      }}
                      className="h-7 w-7 rounded-lg text-gray-400 transition-all hover:bg-gray-50 hover:text-primary"
                    >
                      <ExternalLink size={14} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-100 p-6 sm:flex-row">
          <p className="text-sm font-medium text-gray-500">
            Showing 1-10 of 1,284 leads
          </p>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="text-gray-400">
              &lt;
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 rounded-full bg-brand-maroon-dark p-0 text-white hover:bg-brand-maroon-dark"
            >
              1
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 rounded-full p-0 text-gray-600"
            >
              2
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 rounded-full p-0 text-gray-600"
            >
              3
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400">
              &gt;
            </Button>
          </div>
        </div>
      </Card>

      <LeadDetailsDrawer
        open={!!selectedLeadId}
        onOpenChange={(open) => !open && setSelectedLeadId(null)}
        lead={selectedLead}
      />
    </>
  );
}