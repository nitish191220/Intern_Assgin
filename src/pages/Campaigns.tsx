import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Progress } from '@/components/ui/progress';
import { StatusBadge } from '@/components/StatusBadge';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import { fetchCampaigns, Campaign } from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';
import { Megaphone, TrendingUp, Eye, Users, Target } from 'lucide-react';

const Campaigns = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  
  const {
    items: campaigns,
    loading,
    hasNextPage,
    loadMoreItems,
    isItemLoaded
  } = useInfiniteScroll({
    fetchData: fetchCampaigns,
    initialLimit: 25
  });

  const itemCount = hasNextPage ? campaigns.length + 1 : campaigns.length;

  const handleCampaignClick = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setSheetOpen(true);
  };

  const CampaignRow = ({ campaign }: { campaign: Campaign }) => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center px-6 py-4 border-b hover:bg-muted/30 cursor-pointer transition-colors"
        onClick={() => handleCampaignClick(campaign)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-foreground truncate">
              {campaign.name}
            </p>
          </div>
          <p className="text-xs text-muted-foreground">
            {formatDistanceToNow(new Date(campaign.createdDate), { addSuffix: true })}
          </p>
        </div>

        <div className="hidden md:flex flex-1 items-center ml-4">
          <div className="w-full max-w-32">
            <Progress value={campaign.progress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {campaign.progress}% complete
            </p>
          </div>
        </div>

        <div className="hidden lg:flex items-center ml-4 min-w-0">
          <div className="text-right">
            <p className="text-sm font-medium">{campaign.leadsCount}</p>
            <p className="text-xs text-muted-foreground">leads</p>
          </div>
        </div>

        <div className="flex items-center ml-4">
          <StatusBadge status={campaign.status} />
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Campaigns</h1>
          <p className="text-muted-foreground">
            Track and manage your outreach campaigns
          </p>
        </div>
        
        <div className="flex gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{campaigns.length} Total</span>
            </div>
          </Card>
        </div>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            All Campaigns
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="border-b bg-muted/30">
            <div className="flex items-center px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <div className="flex-1">Campaign Name</div>
              <div className="hidden md:flex flex-1 ml-4">Progress</div>
              <div className="hidden lg:flex ml-4">Leads</div>
              <div className="ml-4">Status</div>
            </div>
          </div>
          
          <div className="max-h-[600px] overflow-y-auto">
            {campaigns.map((campaign) => (
              <CampaignRow key={campaign.id} campaign={campaign} />
            ))}
            {loading && (
              <div className="flex items-center justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Campaign Details Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-[400px] sm:w-[540px] shadow-sheet">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Campaign Details
            </SheetTitle>
          </SheetHeader>
          
          {selectedCampaign && (
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">{selectedCampaign.name}</h3>
                <StatusBadge status={selectedCampaign.status} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-sm text-muted-foreground">Total Leads</span>
                  </div>
                  <p className="text-2xl font-bold mt-1">{selectedCampaign.leadsCount}</p>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-success" />
                    <span className="text-sm text-muted-foreground">Response Rate</span>
                  </div>
                  <p className="text-2xl font-bold mt-1">{selectedCampaign.responseRate}%</p>
                </Card>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Progress</h4>
                  <Progress value={selectedCampaign.progress} className="h-3 mb-2" />
                  <p className="text-sm">{selectedCampaign.progress}% complete</p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Created</h4>
                  <p className="text-sm">
                    {formatDistanceToNow(new Date(selectedCampaign.createdDate), { addSuffix: true })}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Campaign ID</h4>
                  <p className="text-sm font-mono text-muted-foreground">
                    {selectedCampaign.id}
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

export default Campaigns;