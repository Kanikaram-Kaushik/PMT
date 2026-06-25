import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { generateQuotationBreakdown, QuestionnaireInput } from '@/lib/quotationEngine';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      location,
      propertyType,
      bhk,
      budget,
      possessionDate,
      preferredStyle,
      floorPlanUrl,
      measurements,
      userEmail,
      userName,
      roomQuestionnaires = []
    } = body;

    // 1. Find or create user
    let user = await prisma.user.findFirst({
      where: { email: userEmail || 'demo_customer@niveli.com' }
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: userName || 'Aarav Singhania',
          email: userEmail || 'demo_customer@niveli.com',
          role: 'CUSTOMER'
        }
      });
    }

    // 2. Create Project
    const project = await prisma.project.create({
      data: {
        name: name || 'Modern Luxury Residence',
        location: location || 'Mumbai',
        propertyType: propertyType || 'Apartment',
        bhk: bhk || '3 BHK',
        budget: parseFloat(budget) || 1200000,
        possessionDate: possessionDate || 'Within 3 Months',
        preferredStyle: preferredStyle || 'Contemporary Minimalist',
        floorPlanUrl: floorPlanUrl || null,
        measurements: measurements || null,
        status: 'QUOTATION_GENERATED',
        userId: user.id
      }
    });

    // 3. Save Questionnaires
    for (const q of roomQuestionnaires) {
      await prisma.roomQuestionnaire.create({
        data: {
          projectId: project.id,
          roomType: q.roomType || 'Living Room',
          layout: q.layout || 'Standard',
          finish: q.finish || 'Acrylic',
          cabinetType: q.cabinetType || 'Marine Plywood',
          countertop: q.countertop || 'Quartz',
          appliances: q.appliances || '',
          lighting: q.lighting || 'Concealed LED',
          storage: q.storage || 'Wardrobes & Lofts',
          notes: q.notes || '',
          images: q.images || null
        }
      });
    }

    // 4. Calculate Quotation
    const breakdown = await generateQuotationBreakdown(
      propertyType || 'Apartment',
      bhk || '3 BHK',
      parseFloat(budget) || 1200000,
      roomQuestionnaires as QuestionnaireInput[]
    );

    const quotation = await prisma.quotation.create({
      data: {
        projectId: project.id,
        materialCost: breakdown.materialCost,
        labourCost: breakdown.labourCost,
        hardwareCost: breakdown.hardwareCost,
        accessoriesCost: breakdown.accessoriesCost,
        installationCharge: breakdown.installationCharge,
        transportationCharge: breakdown.transportationCharge,
        gst: breakdown.gst,
        discount: breakdown.discount,
        grandTotal: breakdown.grandTotal,
        timelineWeeks: breakdown.timelineWeeks,
        warrantyYears: breakdown.warrantyYears,
        status: 'APPROVED',
        termsAndConditions: '1. Quotation valid for 30 days from date of issue.\n2. 50% advance upon design approval, 40% prior to factory dispatch, 10% post installation.\n3. 10-year comprehensive warranty on marine plywood cabinetry and Blum hardware.'
      }
    });

    // Save Items
    for (const item of breakdown.items) {
      await prisma.quotationItem.create({
        data: {
          quotationId: quotation.id,
          roomName: item.roomName,
          category: item.category,
          moduleName: item.moduleName,
          material: item.material,
          dimensions: item.dimensions,
          unitPrice: item.unitPrice,
          quantity: item.quantity,
          totalAmount: item.totalAmount
        }
      });
    }

    return NextResponse.json({
      success: true,
      projectId: project.id,
      quotationId: quotation.id
    });

  } catch (error: any) {
    console.error('Error in /api/projects POST:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      include: {
        user: true,
        quotations: {
          include: { items: true }
        },
        questionnaires: true
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, projects });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
