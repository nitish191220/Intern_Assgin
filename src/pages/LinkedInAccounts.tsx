import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/StatusBadge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Linkedin, Users, CheckCircle } from 'lucide-react';

const LinkedInAccounts = () => {
  const accounts = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@company.com',
      connections: 2847,
      status: 'active' as const,
      lastSync: '2 hours ago'
    },
    {
      id: '2', 
      name: 'Sarah Smith',
      email: 'sarah@company.com',
      connections: 1523,
      status: 'active' as const,
      lastSync: '1 day ago'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">LinkedIn Accounts</h1>
        <p className="text-muted-foreground">
          Manage your connected LinkedIn accounts and their status
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5" />
              Connected Accounts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{accounts.length}</p>
            <p className="text-sm text-muted-foreground">Active connections</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Total Connections
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {accounts.reduce((sum, acc) => sum + acc.connections, 0).toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground">Across all accounts</p>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Account Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">100%</p>
            <p className="text-sm text-muted-foreground">All accounts healthy</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle>Connected Accounts</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {accounts.map((account) => (
              <div key={account.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{account.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{account.name}</h3>
                    <p className="text-sm text-muted-foreground">{account.email}</p>
                    <p className="text-xs text-muted-foreground">
                      {account.connections.toLocaleString()} connections • Last sync: {account.lastSync}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={account.status} />
                  <Linkedin className="h-5 w-5 text-[#0077B5]" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LinkedInAccounts;