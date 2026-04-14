const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Create Users
  const buyer = await prisma.user.create({
    data: {
      phoneNumber: '+254700000001',
      fullName: 'John Buyer',
      wallet: {
        create: {
          availableBalance: 50000,
          escrowBalance: 0
        }
      }
    }
  });

  const seller = await prisma.user.create({
    data: {
      phoneNumber: '+254700000002',
      fullName: 'Jane Seller',
      wallet: {
        create: {
          availableBalance: 2000,
          escrowBalance: 0
        }
      }
    }
  });

  // Create Transaction
  const transaction = await prisma.transaction.create({
    data: {
      dealId: 'SAL-1002',
      buyerId: buyer.id,
      sellerId: seller.id,
      itemName: 'Air Jordan 1 Retro High',
      itemPrice: 14800,
      logisticsFee: 500,
      qcFee: 200,
      status: 'SHIPPED_TO_HUB',
    }
  });

  // Update Escrow Balance to simulate deposited funds (14800 + 500 + 200 = 15500)
  await prisma.wallet.update({
    where: { userId: buyer.id },
    data: { escrowBalance: 15500, availableBalance: { decrement: 15500 } }
  });

  console.log(`Database seeded! Deal ID: ${transaction.dealId}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
