import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart3, TrendingUp, Target, Users } from 'lucide-react';

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">
          Track your campaign performance and engagement metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Total Reach
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">12,547</p>
            <p className="text-sm text-success">+12.5% from last month</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Response Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">15.2%</p>
            <p className="text-sm text-success">+2.1% from last month</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">8.4%</p>
            <p className="text-sm text-success">+1.8% from last month</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Active Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">24</p>
            <p className="text-sm text-muted-foreground">Currently running</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Campaign Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: 'Q4 Outreach Campaign', progress: 85, responses: 142 },
              { name: 'Product Launch Campaign', progress: 72, responses: 98 },
              { name: 'Industry Leaders Outreach', progress: 91, responses: 67 },
              { name: 'Partnership Campaign', progress: 58, responses: 89 }
            ].map((campaign, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{campaign.name}</span>
                  <span className="text-muted-foreground">{campaign.responses} responses</span>
                </div>
                <Progress value={campaign.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Top Performing Industries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: 'Technology', rate: 18.2, color: 'bg-primary' },
              { name: 'Healthcare', rate: 15.8, color: 'bg-success' },
              { name: 'Finance', rate: 14.3, color: 'bg-warning' },
              { name: 'Manufacturing', rate: 12.7, color: 'bg-muted' }
            ].map((industry, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${industry.color}`}></div>
                  <span className="text-sm font-medium">{industry.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{industry.rate}%</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;