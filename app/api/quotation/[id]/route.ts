import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    // Try finding by quotation ID first
    let quotation = await prisma.quotation.findFirst({
      where: { id },
      include: {
        items: true,
        project: {
          include: {
            user: true,
            questionnaires: true
          }
        }
      }
    });

    // If not found, try finding by project ID
    if (!quotation) {
      quotation = await prisma.quotation.findFirst({
        where: { projectId: id },
        include: {
          items: true,
          project: {
            include: {
              user: true,
              questionnaires: true
            }
          }
        }
      });
    }

    if (!quotation) {
      return NextResponse.json({ success: false, error: 'Quotation not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, quotation });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, grandTotal, materialCost, labourCost, hardwareCost, discount } = body;

    const updated = await prisma.quotation.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(grandTotal && { grandTotal }),
        ...(materialCost && { materialCost }),
        ...(labourCost && { labourCost }),
        ...(hardwareCost && { hardwareCost }),
        ...(discount && { discount })
      }
    });

    if (status === 'APPROVED') {
      await prisma.project.update({
        where: { id: updated.projectId },
        data: { status: 'APPROVED' }
      });
    }

    return NextResponse.json({ success: true, quotation: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
