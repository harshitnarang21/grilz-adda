import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { botId, phone, name } = await req.json();
    
    // In production: store to Supabase `leads` table and trigger Resend email
    console.log(`[Lead Captured] Bot: ${botId} | Name: ${name} | Phone: ${phone}`);

    // Mock successful database insertion
    return NextResponse.json({ success: true, message: 'Lead captured successfully' });
  } catch (error) {
    console.error('Lead Capture Error:', error);
    return NextResponse.json({ error: 'Failed to capture lead' }, { status: 500 });
  }
}
