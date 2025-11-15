import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-dummy-key-for-demo',
});

interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  website?: string;
  source: string;
  score: number;
  status: 'new' | 'qualified' | 'contacted' | 'unqualified';
  qualificationDetails: {
    companySize?: string;
    industry?: string;
    revenue?: string;
    needs?: string[];
    painPoints?: string[];
  };
  timestamp: string;
}

const mockLeadSources = [
  'LinkedIn',
  'Industry Directory',
  'Conference Attendees',
  'Web Scraping',
  'Referral Network',
  'Trade Show',
  'Social Media',
  'Cold Research'
];

const industries = [
  'Technology',
  'Healthcare',
  'Finance',
  'Manufacturing',
  'Retail',
  'Education',
  'Real Estate',
  'Consulting'
];

const companySizes = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'];

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'David', 'Barbara', 'William', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
  'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris'
];

const companyNames = [
  'TechCorp Solutions', 'Global Innovations Inc', 'DataSync Systems', 'CloudFirst Technologies',
  'NextGen Enterprises', 'Digital Frontier Group', 'Quantum Dynamics', 'Synergy Partners',
  'Apex Solutions', 'Velocity Systems', 'Momentum Technologies', 'Pinnacle Group',
  'Fusion Innovations', 'Catalyst Ventures', 'Nexus Corporation', 'Horizon Industries'
];

function generateRandomLead(industry?: string): Lead {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const company = companyNames[Math.floor(Math.random() * companyNames.length)];
  const selectedIndustry = industry || industries[Math.floor(Math.random() * industries.length)];

  return {
    id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name: `${firstName} ${lastName}`,
    company: company,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/\s+/g, '')}.com`,
    phone: `+1-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
    website: `https://www.${company.toLowerCase().replace(/\s+/g, '')}.com`,
    source: mockLeadSources[Math.floor(Math.random() * mockLeadSources.length)],
    score: 0,
    status: 'new',
    qualificationDetails: {
      companySize: companySizes[Math.floor(Math.random() * companySizes.length)],
      industry: selectedIndustry,
      revenue: `$${Math.floor(Math.random() * 50 + 1)}M - $${Math.floor(Math.random() * 100 + 50)}M`,
      needs: [],
      painPoints: [],
    },
    timestamp: new Date().toISOString(),
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { industry } = body;

    // Generate 3-5 random leads
    const numberOfLeads = Math.floor(Math.random() * 3) + 3;
    const leads: Lead[] = [];

    for (let i = 0; i < numberOfLeads; i++) {
      leads.push(generateRandomLead(industry));
    }

    // Simulate AI enhancement with OpenAI (mock for demo)
    try {
      if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-dummy-key-for-demo') {
        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a lead generation expert. Enhance the provided leads with realistic business insights.'
            },
            {
              role: 'user',
              content: `Enhance these leads with potential business needs and pain points for ${industry || 'technology'} industry: ${JSON.stringify(leads.slice(0, 2))}`
            }
          ],
          max_tokens: 500,
        });

        console.log('AI Enhancement:', completion.choices[0].message.content);
      }
    } catch (aiError) {
      console.log('AI enhancement skipped:', aiError);
    }

    return NextResponse.json({
      success: true,
      leads,
      count: leads.length,
    });
  } catch (error) {
    console.error('Error generating leads:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate leads' },
      { status: 500 }
    );
  }
}
