import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { buyerId, sellerId, itemName, itemPrice, logisticsFee, qcFee } = await request.json();
    
    const dealId = `SAL-${Math.floor(1000 + Math.random() * 9000)}`;

    const transaction = await prisma.transaction.create({
      data: {
        dealId,
        buyerId,
        sellerId,
        itemName,
        itemPrice,
        logisticsFee,
        qcFee,
        status: 'INITIATED'
      }
    });

    return NextResponse.json({ success: true, transaction });
  } catch (error) {
    console.error('Deal Creation Error:', error);
    return NextResponse.json({ error: 'Failed to create deal' }, { status: 500 });
  }
}
