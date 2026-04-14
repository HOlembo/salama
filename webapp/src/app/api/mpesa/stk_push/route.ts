import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { phoneNumber, amount, dealId } = await request.json();

    // Mock Daraja response
    console.log(`[M-Pesa STK Push] Sending prompt to ${phoneNumber} for KES ${amount} (Deal: ${dealId})`);
    
    return NextResponse.json({ 
      success: true, 
      message: 'STK Push sent successfully to device.',
      mockReceipt: `MPESA${Date.now()}`
    });
  } catch (error) {
    return NextResponse.json({ error: 'M-Pesa Stk Push Failed' }, { status: 500 });
  }
}
