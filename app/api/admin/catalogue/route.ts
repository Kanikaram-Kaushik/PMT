import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'all';

    const [products, materials, finishes, vendors, taxes, discounts] = await Promise.all([
      prisma.product.findMany({ include: { category: true, brand: true, material: true } }),
      prisma.material.findMany({ include: { vendor: true } }),
      prisma.finish.findMany(),
      prisma.vendorInformation.findMany(),
      prisma.tax.findMany(),
      prisma.discountRule.findMany()
    ]);

    return NextResponse.json({
      success: true,
      data: { products, materials, finishes, vendors, taxes, discounts }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { entity, action, id, data } = body;

    let resData = null;

    if (entity === 'MATERIAL') {
      if (action === 'CREATE') {
        resData = await prisma.material.create({ data });
      } else if (action === 'UPDATE') {
        resData = await prisma.material.update({ where: { id }, data });
      } else if (action === 'DELETE') {
        resData = await prisma.material.delete({ where: { id } });
      }
    } else if (entity === 'FINISH') {
      if (action === 'CREATE') {
        resData = await prisma.finish.create({ data });
      } else if (action === 'UPDATE') {
        resData = await prisma.finish.update({ where: { id }, data });
      } else if (action === 'DELETE') {
        resData = await prisma.finish.delete({ where: { id } });
      }
    } else if (entity === 'TAX') {
      if (action === 'CREATE') {
        resData = await prisma.tax.create({ data });
      } else if (action === 'UPDATE') {
        resData = await prisma.tax.update({ where: { id }, data });
      } else if (action === 'DELETE') {
        resData = await prisma.tax.delete({ where: { id } });
      }
    } else if (entity === 'VENDOR') {
      if (action === 'CREATE') {
        resData = await prisma.vendorInformation.create({ data });
      } else if (action === 'UPDATE') {
        resData = await prisma.vendorInformation.update({ where: { id }, data });
      } else if (action === 'DELETE') {
        resData = await prisma.vendorInformation.delete({ where: { id } });
      }
    }

    return NextResponse.json({ success: true, result: resData });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
