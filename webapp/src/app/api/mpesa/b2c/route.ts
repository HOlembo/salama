import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { phoneNumber, amount, purpose } = await request.json();

    // Mock Daraja B2C response
    console.log(`[M-Pesa B2C] Authorized payout of KES ${amount} to ${phoneNumber}. Purpose: ${purpose}`);
    
    return NextResponse.json({ 
      success: true, 
      message: 'Funds released to user successfully.',
      transactionId: `B2C${Date.now()}`
    });
  } catch (error) {
    return NextResponse.json({ error: 'M-Pesa B2C Failed' }, { status: 500 });
  }
}
