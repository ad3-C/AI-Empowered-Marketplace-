import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const { userId, productId, quantity } = await req.json();

  // 🔥 Business Logic: Atomic Transaction for Revenue Splitting
  const result = await prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error('Product not found');

    const totalAmount = product.basePrice * quantity;
    const platformFee = totalAmount * 0.20;
    const sellerAmount = totalAmount * 0.70;
    const opsAmount = totalAmount * 0.10;

    // 1. Create Order
    const order = await tx.order.create({
      data: {
        orderNumber: `ORD-${Date.now()}`,
        userId,
        totalAmount,
        platformFee,
        sellerAmount,
        status: 'PAID'
      }
    });

    // 2. Update Product Stats
    await tx.product.update({
      where: { id: productId },
      data: {
        salesCount: { increment: quantity },
        totalRevenue: { increment: totalAmount }
      }
    });

    // 3. Instant Payout to Creator Wallet (Business Innovation)
    await tx.user.update({
      where: { id: product.sellerId },
      data: {
        balance: { increment: sellerAmount },
        totalEarnings: { increment: sellerAmount }
      }
    });

    return order;
  });

  return NextResponse.json({ success: true, order: result });
}
