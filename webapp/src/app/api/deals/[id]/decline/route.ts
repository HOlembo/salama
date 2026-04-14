import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: dealId } = await params;

    // 1. Fetch the transaction
    const transaction = await prisma.transaction.findUnique({
      where: { dealId },
      include: { buyer: true, seller: true }
    });

    if (!transaction) {
      return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
    }

    // Cost Breakdown
    const logisticsFee = transaction.logisticsFee;
    const qcFee = transaction.qcFee;
    const totalFees = logisticsFee + qcFee;
    
    // The 50/50 Split Rule
    const penaltyPerParty = totalFees / 2;
    const originalDeposit = transaction.itemPrice + totalFees;
    const buyerRefundAmount = originalDeposit - penaltyPerParty;

    // Begin DB update transaction
    const result = await prisma.$transaction(async (tx) => {
      // 1. Update Transaction Status
      const updatedTx = await tx.transaction.update({
        where: { id: transaction.id },
        data: { status: 'DECLINED_CANCELLED' }
      });

      // 2. Adjust Buyer Wallet (Refund minus 50% fees)
      await tx.wallet.update({
        where: { userId: transaction.buyerId },
        data: {
          escrowBalance: { decrement: originalDeposit },
          availableBalance: { increment: buyerRefundAmount }
        }
      });

      // 3. Adjust Seller Wallet (Deduct 50% fees)
      await tx.wallet.update({
        where: { userId: transaction.sellerId },
        data: {
          availableBalance: { decrement: penaltyPerParty }
        }
      });

      // 4. Log System Messages in Banana Chat
      await tx.message.create({
        data: {
          transactionId: transaction.id,
          senderType: 'SYSTEM',
          content: `Transaction Cancelled. Total logistics & QC fees (KES ${totalFees}) split 50/50. Buyer charged KES ${penaltyPerParty}, Seller charged KES ${penaltyPerParty}.`
        }
      });

      return { totalFees, buyerRefundAmount, penaltyPerParty, updatedTx };
    });

    return NextResponse.json({ 
      success: true, 
      message: '50/50 Protocol Executed.',
      data: {
        totalFees: result.totalFees,
        buyerRefunded: result.buyerRefundAmount,
        buyerCharged: result.penaltyPerParty,
        sellerCharged: result.penaltyPerParty
      }
    });

  } catch (error) {
    console.error('Error during decline:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
