import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ActivityBar } from '@/components/ActivityBar';
import { StatusBadge } from '@/components/StatusBadge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockLeads, mockCampaigns } from '@/data/mockData';
import { Users, Megaphone, TrendingUp, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const totalLeads = mockLeads.length;
  const totalCampaigns = mockCampaigns.length;
  const activeLeads = mockLeads.filter(lead => lead.status === 'active').length;
  const averageActivity = Math.round(mockLeads.reduce((acc, lead) => acc + lead.activity.score, 0) / mockLeads.length);
  
  const topLeads = mockLeads
    .sort((a, b) => b.activity.score - a.activity.score)
    .slice(0, 5);
    
  const recentCampaigns = mockCampaigns
    .sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime())
    .slice(0, 3);

  const stats = [
    {
      title: 'Total Leads',
      value: totalLeads.toLocaleString(),
      description: `${activeLeads} active leads`,
      icon: Users,
      href: '/dashboard/leads'
    },
    {
      title: 'Active Campaigns',
      value: totalCampaigns.toString(),
      description: 'Running campaigns',
      icon: Megaphone,
      href: '/dashboard/campaigns'
    },
    {
      title: 'Average Activity',
      value: `${averageActivity}%`,
      description: 'Lead engagement score',
      icon: TrendingUp,
      href: '/dashboard/leads'
    },
    {
      title: 'Response Rate',
      value: '12.4%',
      description: 'Across all campaigns',
      icon: Target,
      href: '/dashboard/campaigns'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's what's happening with your campaigns.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Link to={stat.href}>
              <Card className="shadow-card hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Leads */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Top Performing Leads
                  </CardTitle>
                  <CardDescription>
                    Leads with highest activity scores
                  </CardDescription>
                </div>
                <Link 
                  to="/dashboard/leads" 
                  className="flex items-center text-sm text-primary hover:underline"
                >
                  View all <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {topLeads.map((lead, index) => (
                <div key={lead.id} className="flex items-center space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={lead.avatar} alt={lead.name} />
                    <AvatarFallback>{lead.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {lead.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {lead.campaignName}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <ActivityBar score={lead.activity.score} className="w-16" />
                    <StatusBadge status={lead.status} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Campaigns */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Megaphone className="h-5 w-5" />
                    Recent Campaigns
                  </CardTitle>
                  <CardDescription>
                    Latest campaign performance
                  </CardDescription>
                </div>
                <Link 
                  to="/dashboard/campaigns" 
                  className="flex items-center text-sm text-primary hover:underline"
                >
                  View all <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentCampaigns.map((campaign) => (
                <div key={campaign.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {campaign.name}
                    </p>
                    <StatusBadge status={campaign.status} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{campaign.leadsCount} leads</span>
                    <span>{campaign.responseRate}% response rate</span>
                  </div>
                  <Progress value={campaign.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;