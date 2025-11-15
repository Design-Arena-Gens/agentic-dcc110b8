import { NextRequest, NextResponse } from 'next/server';

interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  customMessage?: string;
  qualificationDetails: {
    industry?: string;
  };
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

    const results = [];

    for (const lead of leads) {
      // Simulate sending email/message
      // In production, integrate with email service (SendGrid, AWS SES, etc.)

      const messageData = {
        to: lead.email,
        subject: `Partnership Opportunity for ${lead.company}`,
        body: lead.customMessage || `Hi ${lead.name},\n\nI wanted to reach out regarding potential partnership opportunities...`,
        timestamp: new Date().toISOString(),
      };

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 100));

      results.push({
        leadId: lead.id,
        email: lead.email,
        status: 'sent',
        sentAt: messageData.timestamp,
      });

      console.log(`Message sent to ${lead.name} (${lead.email})`);
    }

    return NextResponse.json({
      success: true,
      results,
      count: results.length,
      message: `Successfully sent ${results.length} message(s)`,
    });
  } catch (error) {
    console.error('Error sending messages:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send messages' },
      { status: 500 }
    );
  }
}
