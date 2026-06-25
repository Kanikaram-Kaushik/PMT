import { PrismaClient } from '@prisma/client';

export interface QuestionnaireInput {
  roomType: string;
  layout?: string;
  finish?: string;
  cabinetType?: string;
  countertop?: string;
  appliances?: string;
  lighting?: string;
  storage?: string;
  notes?: string;
}

export interface CalculatedItem {
  roomName: string;
  category: string;
  moduleName: string;
  material: string;
  dimensions: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
}

export interface QuoteSummary {
  materialCost: number;
  labourCost: number;
  hardwareCost: number;
  accessoriesCost: number;
  installationCharge: number;
  transportationCharge: number;
  gst: number;
  discount: number;
  grandTotal: number;
  timelineWeeks: number;
  warrantyYears: number;
  items: CalculatedItem[];
}

export async function generateQuotationBreakdown(
  propertyType: string,
  bhk: string,
  budget: number,
  questionnaires: QuestionnaireInput[]
): Promise<QuoteSummary> {
  const items: CalculatedItem[] = [];
  let materialCost = 0;
  let hardwareCost = 0;
  let countertopCost = 0;
  let accessoriesCost = 0;

  for (const q of questionnaires) {
    const room = q.roomType || 'Living Room';
    
    // 1. Kitchen Logic
    if (room === 'Kitchen') {
      const isLShape = q.layout?.includes('L Shape') || true;
      const baseLenSqFt = isLShape ? 120 : 80;
      const ratePerSqFt = q.cabinetType?.includes('Marine') ? 1800 : 1400;
      const cabCost = baseLenSqFt * ratePerSqFt;
      
      items.push({
        roomName: 'Kitchen',
        category: 'Woodwork',
        moduleName: `${q.layout || 'L-Shape'} Base & Wall Cabinets (${q.finish || 'Acrylic'})`,
        material: q.cabinetType || 'BWP Marine Plywood',
        dimensions: `${baseLenSqFt} sq.ft`,
        unitPrice: ratePerSqFt,
        quantity: baseLenSqFt,
        totalAmount: cabCost
      });
      materialCost += cabCost;

      // Countertop
      if (q.countertop && q.countertop !== 'None') {
        const stoneRate = q.countertop.includes('Quartz') ? 1450 : 850;
        const stoneAmt = 55 * stoneRate;
        items.push({
          roomName: 'Kitchen',
          category: 'Countertop',
          moduleName: `Caesarstone ${q.countertop} Slab Fitting`,
          material: q.countertop,
          dimensions: '55 sq.ft',
          unitPrice: stoneRate,
          quantity: 55,
          totalAmount: stoneAmt
        });
        countertopCost += stoneAmt;
      }

      // Accessories
      const accAmt = 68000;
      items.push({
        roomName: 'Kitchen',
        category: 'Accessories',
        moduleName: 'Hettich Soft-Close Tandem Drawers & Magic Corner',
        material: 'Stainless Steel Chrome',
        dimensions: 'Set of 8 units',
        unitPrice: 8500,
        quantity: 8,
        totalAmount: accAmt
      });
      accessoriesCost += accAmt;
    }

    // 2. Bedroom / Wardrobe Logic
    else if (room.includes('Bedroom') || room === 'Wardrobe') {
      const isMaster = room.includes('Master');
      const wardArea = isMaster ? 72 : 54;
      const wardRate = q.finish?.includes('Veneer') || q.finish?.includes('PU') ? 2400 : 1850;
      const wardAmt = wardArea * wardRate;

      items.push({
        roomName: room,
        category: 'Woodwork',
        moduleName: `Floor-to-Ceiling Sliding Wardrobe (${q.finish || 'Matte Laminate'})`,
        material: q.cabinetType || 'Action Tesa HDHMR',
        dimensions: `${wardArea} sq.ft`,
        unitPrice: wardRate,
        quantity: wardArea,
        totalAmount: wardAmt
      });
      materialCost += wardAmt;

      // Hardware
      const hwAmt = isMaster ? 32000 : 22000;
      items.push({
        roomName: room,
        category: 'Hardware',
        moduleName: 'Blum Soft-Close Sliding Track & Hinges',
        material: 'Aluminium Alloy',
        dimensions: 'Complete fitment',
        unitPrice: hwAmt,
        quantity: 1,
        totalAmount: hwAmt
      });
      hardwareCost += hwAmt;
    }

    // 3. Living Room / Office / Bath / Other
    else {
      const unitCost = room === 'Living Room' ? 125000 : 85000;
      items.push({
        roomName: room,
        category: 'Woodwork',
        moduleName: `${room} Turnkey Paneling & Console Unit`,
        material: 'BWP Plywood + Fluted Louvers',
        dimensions: 'Standard layout',
        unitPrice: unitCost,
        quantity: 1,
        totalAmount: unitCost
      });
      materialCost += unitCost;
    }
  }

  // Base fallback if empty room list
  if (items.length === 0) {
    const baseVal = bhk === '4 BHK' ? 950000 : bhk === '3 BHK' ? 750000 : 450000;
    items.push({
      roomName: 'Entire Property',
      category: 'Woodwork',
      moduleName: `Standard Turnkey Woodwork Package (${bhk})`,
      material: 'Marine Plywood + HDHMR',
      dimensions: 'Lump sum',
      unitPrice: baseVal,
      quantity: 1,
      totalAmount: baseVal
    });
    materialCost = baseVal;
  }

  // Global Charges
  const totalWoodAndStone = materialCost + countertopCost;
  const labourCost = Math.round(totalWoodAndStone * 0.28); // 28% labour
  const installationCharge = propertyType === 'Villa' ? 55000 : 35000;
  const transportationCharge = 18000;

  const subTotalBeforeTax = totalWoodAndStone + hardwareCost + accessoriesCost + labourCost + installationCharge + transportationCharge;
  
  // GST 18%
  const gst = Math.round(subTotalBeforeTax * 0.18);

  // Discount rule
  let discount = 0;
  if (budget >= 1000000 || subTotalBeforeTax >= 1000000) {
    discount = Math.round(subTotalBeforeTax * 0.06); // 6% privilege discount
  } else if (subTotalBeforeTax >= 500000) {
    discount = Math.round(subTotalBeforeTax * 0.04);
  }

  const grandTotal = subTotalBeforeTax + gst - discount;
  const timelineWeeks = propertyType === 'Villa' || questionnaires.length > 5 ? 8 : 6;

  return {
    materialCost: totalWoodAndStone,
    labourCost,
    hardwareCost,
    accessoriesCost,
    installationCharge,
    transportationCharge,
    gst,
    discount,
    grandTotal,
    timelineWeeks,
    warrantyYears: 10,
    items
  };
}
