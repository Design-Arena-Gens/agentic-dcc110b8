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
  customMessage?: string;
  timestamp: string;
}

const businessNeeds = [
  'Digital Transformation',
  'Cost Reduction',
  'Process Automation',
  'Market Expansion',
  'Customer Acquisition',
  'Data Analytics',
  'Cloud Migration',
  'Team Scaling',
  'Revenue Growth',
  'Operational Efficiency'
];

const painPoints = [
  'Manual processes consuming too much time',
  'Difficulty scaling operations',
  'High customer acquisition costs',
  'Poor data visibility',
  'Legacy system limitations',
  'Inefficient workflows',
  'Limited market reach',
  'Talent retention challenges',
  'Cash flow management',
  'Competitive pressure'
];

function calculateLeadScore(lead: Lead): number {
  let score = 50; // Base score

  // Company size scoring
  const companySize = lead.qualificationDetails.companySize || '';
  if (companySize.includes('201-500') || companySize.includes('501-1000')) {
    score += 20;
  } else if (companySize.includes('51-200')) {
    score += 15;
  } else if (companySize.includes('1000+')) {
    score += 25;
  } else {
    score += 5;
  }

  // Source scoring
  const highValueSources = ['LinkedIn', 'Referral Network', 'Conference Attendees'];
  if (highValueSources.includes(lead.source)) {
    score += 15;
  } else {
    score += 5;
  }

  // Industry scoring (tech and finance are high value)
  const industry = lead.qualificationDetails.industry || '';
  if (industry.toLowerCase().includes('tech') || industry.toLowerCase().includes('finance')) {
    score += 15;
  } else {
    score += 10;
  }

  // Revenue potential
  const revenue = lead.qualificationDetails.revenue || '';
  if (revenue.includes('$50M') || revenue.includes('$100M')) {
    score += 10;
  }

  return Math.min(score, 100);
}

function generateCustomMessage(lead: Lead): string {
  const needs = lead.qualificationDetails.needs || [];
  const painPoints = lead.qualificationDetails.painPoints || [];

  const templates = [
    `Hi ${lead.name.split(' ')[0]},

I noticed ${lead.company} is in the ${lead.qualificationDetails.industry} space. Many companies like yours are facing challenges with ${painPoints[0]?.toLowerCase() || 'operational efficiency'}.

We've helped similar organizations achieve ${needs[0] || 'significant improvements'} through our proven solutions. Would you be open to a quick 15-minute conversation to explore how we could help ${lead.company}?

Best regards`,

    `Hello ${lead.name.split(' ')[0]},

I came across ${lead.company} and was impressed by your work in ${lead.qualificationDetails.industry}. I wanted to reach out because we specialize in helping companies tackle ${painPoints[0]?.toLowerCase() || 'common industry challenges'}.

Our clients typically see results in areas like ${needs[0] || 'efficiency and growth'}. Would you be interested in learning more?

Looking forward to connecting`,

    `Dear ${lead.name.split(' ')[0]},

As a leader at ${lead.company}, you're likely focused on ${needs[0] || 'growth and innovation'}. We work with ${lead.qualificationDetails.industry} companies to address ${painPoints[0]?.toLowerCase() || 'key operational challenges'}.

I'd love to share some insights that might be valuable for your team. Are you available for a brief call this week?

Best`
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { leads } = body;

    if (!leads || !Array.isArray(leads)) {
      return NextResponse.json(
        { success: false, error: 'Invalid leads data' },
        { status: 400 }
      );
    }

    const qualifiedLeads: Lead[] = [];

    for (const lead of leads) {
      // Add business needs and pain points
      const selectedNeeds = [
        businessNeeds[Math.floor(Math.random() * businessNeeds.length)],
        businessNeeds[Math.floor(Math.random() * businessNeeds.length)]
      ];

      const selectedPainPoints = [
        painPoints[Math.floor(Math.random() * painPoints.length)],
        painPoints[Math.floor(Math.random() * painPoints.length)]
      ];

      const updatedLead = {
        ...lead,
        qualificationDetails: {
          ...lead.qualificationDetails,
          needs: selectedNeeds,
          painPoints: selectedPainPoints,
        }
      };

      // Calculate score
      const score = calculateLeadScore(updatedLead);
      updatedLead.score = score;

      // Determine status based on score
      if (score >= 70) {
        updatedLead.status = 'qualified';
      } else if (score >= 50) {
        updatedLead.status = 'new';
      } else {
        updatedLead.status = 'unqualified';
      }

      // Generate custom message for qualified leads
      if (updatedLead.status === 'qualified') {
        updatedLead.customMessage = generateCustomMessage(updatedLead);

        // Optionally enhance with AI
        try {
          if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'sk-dummy-key-for-demo') {
            const completion = await openai.chat.completions.create({
              model: 'gpt-3.5-turbo',
              messages: [
                {
                  role: 'system',
                  content: 'You are an expert sales copywriter. Create personalized, compelling outreach messages.'
                },
                {
                  role: 'user',
                  content: `Create a personalized outreach message for ${lead.name} at ${lead.company} (${lead.qualificationDetails.industry}). Address their pain points: ${selectedPainPoints.join(', ')}. Keep it under 100 words, professional, and personable.`
                }
              ],
              max_tokens: 200,
            });

            const aiMessage = completion.choices[0].message.content;
            if (aiMessage) {
              updatedLead.customMessage = aiMessage;
            }
          }
        } catch (aiError) {
          console.log('AI message generation skipped:', aiError);
        }
      }

      qualifiedLeads.push(updatedLead);
    }

    return NextResponse.json({
      success: true,
      qualifiedLeads,
      stats: {
        total: qualifiedLeads.length,
        qualified: qualifiedLeads.filter(l => l.status === 'qualified').length,
        unqualified: qualifiedLeads.filter(l => l.status === 'unqualified').length,
      }
    });
  } catch (error) {
    console.error('Error qualifying leads:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to qualify leads' },
      { status: 500 }
    );
  }
}
