import { faker } from '@faker-js/faker';

export interface Lead {
  id: string;
  name: string;
  avatar: string;
  email: string;
  campaignName: string;
  activity: {
    score: number;
    lastActivity: string;
    actions: number;
  };
  status: 'active' | 'contacted' | 'qualified' | 'nurturing' | 'cold';
  createdAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  createdDate: string;
  progress: number;
  status: 'active' | 'paused' | 'completed' | 'draft';
  leadsCount: number;
  responseRate: number;
}

const statuses: Lead['status'][] = ['active', 'contacted', 'qualified', 'nurturing', 'cold'];
const campaignStatuses: Campaign['status'][] = ['active', 'paused', 'completed', 'draft'];

// Generate mock leads
export const generateMockLeads = (count: number): Lead[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `lead-${index + 1}`,
    name: faker.person.fullName(),
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${faker.string.uuid()}`,
    email: faker.internet.email(),
    campaignName: `${faker.company.buzzAdjective()} ${faker.company.buzzNoun()} Campaign`,
    activity: {
      score: faker.number.int({ min: 1, max: 100 }),
      lastActivity: faker.date.recent({ days: 30 }).toISOString(),
      actions: faker.number.int({ min: 0, max: 15 })
    },
    status: faker.helpers.arrayElement(statuses),
    createdAt: faker.date.recent({ days: 90 }).toISOString()
  }));
};

// Generate mock campaigns
export const generateMockCampaigns = (count: number): Campaign[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `campaign-${index + 1}`,
    name: `${faker.company.buzzAdjective()} ${faker.company.buzzNoun()} Campaign`,
    createdDate: faker.date.recent({ days: 60 }).toISOString(),
    progress: faker.number.int({ min: 5, max: 100 }),
    status: faker.helpers.arrayElement(campaignStatuses),
    leadsCount: faker.number.int({ min: 10, max: 500 }),
    responseRate: faker.number.float({ min: 0.5, max: 15.8, fractionDigits: 1 })
  }));
};

// Create initial datasets
export const mockLeads = generateMockLeads(1000);
export const mockCampaigns = generateMockCampaigns(50);

// Simulate API calls
export const fetchLeads = async (offset: number, limit: number): Promise<Lead[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockLeads.slice(offset, offset + limit);
};

export const fetchCampaigns = async (offset: number, limit: number): Promise<Campaign[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockCampaigns.slice(offset, offset + limit);
};