import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { StatusBadge } from '@/components/StatusBadge';
import { ActivityBar } from '@/components/ActivityBar';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { fetchLeads, Lead } from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';
import { Users, TrendingUp, Eye } from 'lucide-react';

const Leads = () => {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  
  const {
    items: leads,
    loading,
    hasNextPage,
    loadMoreItems,
    isItemLoaded
  } = useInfiniteScroll({
    fetchData: fetchLeads,
    initialLimit: 50
  });

  const itemCount = hasNextPage ? leads.length + 1 : leads.length;

  const handleLeadClick = (lead: Lead) => {
    setSelectedLead(lead);
    setSheetOpen(true);
  };

  const LeadRow = ({ lead }: { lead: Lead }) => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center px-6 py-4 border-b hover:bg-muted/30 cursor-pointer transition-colors"
        onClick={() => handleLeadClick(lead)}
      >
        <div className="flex items-center flex-1 min-w-0">
          <Avatar className="h-10 w-10 flex-shrink-0">
            <AvatarImage src={lead.avatar} alt={lead.name} />
            <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
          </Avatar>
          
          <div className="ml-4 flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-foreground truncate">
                {lead.name}
              </p>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {lead.email}
            </p>
          </div>
        </div>

        <div className="hidden md:flex flex-1 min-w-0 ml-4">
          <p className="text-sm text-foreground truncate">
            {lead.campaignName}
          </p>
        </div>

        <div className="hidden lg:flex flex-1 items-center ml-4">
          <ActivityBar score={lead.activity.score} />
        </div>

        <div className="flex items-center ml-4">
          <StatusBadge status={lead.status} />
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Leads</h1>
          <p className="text-muted-foreground">
            Manage and track your leads across all campaigns
          </p>
        </div>
        
        <div className="flex gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{leads.length} Total</span>
            </div>
          </Card>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            All Leads
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="border-b bg-muted/30">
            <div className="flex items-center px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <div className="flex-1">Name</div>
              <div className="hidden md:flex flex-1 ml-4">Campaign</div>
              <div className="hidden lg:flex flex-1 ml-4">Activity</div>
              <div className="ml-4">Status</div>
            </div>
          </div>
          
          <div className="max-h-[600px] overflow-y-auto">
            {leads.map((lead) => (
              <LeadRow key={lead.id} lead={lead} />
            ))}
            {loading && (
              <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lead Details Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-[400px] sm:w-[540px] shadow-sheet">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Lead Details
            </SheetTitle>
          </SheetHeader>
          
          {selectedLead && (
            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedLead.avatar} alt={selectedLead.name} />
                  <AvatarFallback className="text-lg">
                    {selectedLead.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{selectedLead.name}</h3>
                  <p className="text-muted-foreground">{selectedLead.email}</p>
                  <div className="mt-2">
                    <StatusBadge status={selectedLead.status} />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Campaign</h4>
                  <p className="text-sm">{selectedLead.campaignName}</p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Activity Score</h4>
                  <ActivityBar score={selectedLead.activity.score} className="mb-2" />
                  <p className="text-xs text-muted-foreground">
                    {selectedLead.activity.actions} actions taken
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Last Activity</h4>
                  <p className="text-sm">
                    {formatDistanceToNow(new Date(selectedLead.activity.lastActivity), { addSuffix: true })}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Added</h4>
                  <p className="text-sm">
                    {formatDistanceToNow(new Date(selectedLead.createdAt), { addSuffix: true })}
                  </p>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default Leads;