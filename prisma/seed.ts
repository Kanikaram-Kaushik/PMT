import { PrismaClient, Role, ProjectStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding Niveli Internal Database...');

  // 1. Clean existing data
  await prisma.quotationItem.deleteMany();
  await prisma.quotation.deleteMany();
  await prisma.roomQuestionnaire.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();
  await prisma.product.deleteMany();
  await prisma.module.deleteMany();
  await prisma.material.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.category.deleteMany();
  await prisma.vendorInformation.deleteMany();
  await prisma.finish.deleteMany();
  await prisma.pricing.deleteMany();
  await prisma.labourCost.deleteMany();
  await prisma.accessory.deleteMany();
  await prisma.tax.deleteMany();
  await prisma.discountRule.deleteMany();
  await prisma.roomTemplate.deleteMany();
  await prisma.quotationTemplate.deleteMany();

  // 2. Seed Internal Vendors (Never shown to customer)
  const vendor1 = await prisma.vendorInformation.create({
    data: {
      companyName: 'Apex Timber & Plywood Pvt Ltd',
      contactPerson: 'Rajesh Sharma',
      phone: '+91 98200 11223',
      email: 'orders@apextimber.in',
      address: 'Plot 42, Timber Market, Bhiwandi, MH',
      gstNumber: '27AABCU9603R1ZM',
      paymentTerms: '30 Days Net',
      rating: 4.9,
    },
  });

  const vendor2 = await prisma.vendorInformation.create({
    data: {
      companyName: 'EuroHardware & Glass Importers',
      contactPerson: 'Vikram Mehta',
      phone: '+91 99110 44556',
      email: 'supply@eurohardware.com',
      address: 'Sector 18, Industrial Area, Gurugram, HR',
      gstNumber: '06AAECE1234F1Z2',
      paymentTerms: '50% Advance',
      rating: 4.8,
    },
  });

  // 3. Categories & Brands
  const catKitchen = await prisma.category.create({ data: { name: 'Modular Kitchen', description: 'Ergonomic kitchen cabinetry and hardware' } });
  const catWardrobe = await prisma.category.create({ data: { name: 'Wardrobes & Storage', description: 'Sliding and hinged bedroom storage' } });
  const catLiving = await prisma.category.create({ data: { name: 'Living Room Units', description: 'TV consoles, display units, partition walls' } });
  const catBath = await prisma.category.create({ data: { name: 'Bathroom Vanities', description: 'Waterproof under-counter storage' } });

  const brandHettich = await prisma.brand.create({ data: { name: 'Hettich', tier: 'PREMIUM' } });
  const brandBlum = await prisma.brand.create({ data: { name: 'Blum', tier: 'LUXURY' } });
  const brandGreenply = await prisma.brand.create({ data: { name: 'Greenply', tier: 'PREMIUM' } });
  const brandCaesarstone = await prisma.brand.create({ data: { name: 'Caesarstone', tier: 'LUXURY' } });

  // 4. Materials & Finishes
  const matBWP = await prisma.material.create({
    data: { name: 'BWP Marine Grade Plywood (IS:710)', baseCostSqFt: 180, vendorId: vendor1.id },
  });
  const matHDHMR = await prisma.material.create({
    data: { name: 'Action Tesa HDHMR Board', baseCostSqFt: 140, vendorId: vendor1.id },
  });
  const matQuartz = await prisma.material.create({
    data: { name: 'Premium Engineered Quartz Stone', baseCostSqFt: 450, vendorId: vendor2.id },
  });

  await prisma.finish.createMany({
    data: [
      { name: 'High-Gloss Seamless Acrylic', costMultiplier: 1.4 },
      { name: 'Polyurethane (PU) Matte Paint', costMultiplier: 1.5 },
      { name: 'Scratch-Resistant Matte Laminate', costMultiplier: 1.1 },
      { name: 'Natural Teak Wood Veneer', costMultiplier: 1.6 },
    ],
  });

  // 5. Products & Accessories
  await prisma.product.createMany({
    data: [
      { name: 'BWP Core Kitchen Base Unit 600mm', sku: 'KIT-BASE-600', categoryId: catKitchen.id, brandId: brandGreenply.id, materialId: matBWP.id, unitPrice: 12500 },
      { name: 'Soft-Close Tandem Drawer Box', sku: 'HW-TANDEM-01', categoryId: catKitchen.id, brandId: brandHettich.id, materialId: matHDHMR.id, unitPrice: 4800 },
      { name: 'Floor-to-Ceiling Sliding Wardrobe Module', sku: 'WAR-SLID-900', categoryId: catWardrobe.id, brandId: brandBlum.id, materialId: matHDHMR.id, unitPrice: 28000 },
      { name: 'Floating Fluted TV Console 6ft', sku: 'LIV-TV-6FT', categoryId: catLiving.id, brandId: brandGreenply.id, materialId: matHDHMR.id, unitPrice: 18500 },
    ],
  });

  await prisma.accessory.createMany({
    data: [
      { name: 'InnoTech Atira Soft-Close Tandem Box', brand: 'Hettich', price: 5200 },
      { name: 'Magic Corner Pull-out Unit', brand: 'Blum', price: 24000 },
      { name: 'Wicker Vegetable Pull-out Basket', brand: 'Hafele', price: 4500 },
      { name: 'LED Sensor Profile Light (Per Meter)', brand: 'Philips', price: 1200 },
    ],
  });

  // 6. Labour, Taxes & Discounts
  await prisma.labourCost.createMany({
    data: [
      { workType: 'Precision Carpentry & Assembly', costPerSqFt: 55, minCharge: 5000 },
      { workType: 'PU Spray Painting & Polishing', costPerSqFt: 75, minCharge: 8000 },
      { workType: 'Quartz Countertop Edge Cutting & Fitting', costPerSqFt: 90, minCharge: 4500 },
      { workType: 'Electrical Concealed Wiring & LED Fitment', costPerSqFt: 35, minCharge: 3000 },
    ],
  });

  await prisma.tax.create({ data: { name: 'GST 18%', percentage: 18.0, isActive: true } });

  await prisma.discountRule.createMany({
    data: [
      { name: 'Villa Launch Special Privilege', minBudget: 1000000, discountPct: 7.5, maxDiscount: 150000, isActive: true },
      { name: 'Early Bird Booking Bonanza', minBudget: 500000, discountPct: 5.0, maxDiscount: 60000, isActive: true },
    ],
  });

  // 7. Room Templates
  await prisma.roomTemplate.createMany({
    data: [
      { name: 'Obsidian Minimalist Island Kitchen', roomType: 'Kitchen', estCost: 320000, description: 'L-shaped layout with monolithic quartz island and hidden pantry units.', imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80' },
      { name: 'Serene Japandi Master Suite', roomType: 'Bedroom', estCost: 240000, description: 'Fluted oak headboard paneling, walk-in glass wardrobe, and warm cove lighting.', imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80' },
      { name: 'Titanium Glass Living Lounge', roomType: 'Living Room', estCost: 290000, description: 'Floor-to-ceiling bookmatch marble TV backdrop with floating bronze display shelving.', imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80' },
    ],
  });

  // 8. Users (Customer & Admin Demo Roles)
  const customerUser = await prisma.user.create({
    data: {
      name: 'Aarav Singhania',
      email: 'aarav@singhania.com',
      role: Role.CUSTOMER,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
  });

  await prisma.user.create({
    data: {
      name: 'Elena Rostova (Head of SaaS Ops)',
      email: 'admin@niveli.com',
      role: Role.ADMIN,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    },
  });

  // 9. Realistic Sample Submitted Project & Quotation
  const sampleProject = await prisma.project.create({
    data: {
      name: 'The Skygarden Triplex Villa',
      location: 'Worli Sea Face, Mumbai',
      propertyType: 'Villa',
      bhk: '4 BHK',
      budget: 1800000,
      possessionDate: 'Ready to Move',
      preferredStyle: 'Modern Ultra-Luxury Minimalist',
      status: ProjectStatus.APPROVED,
      userId: customerUser.id,
      measurements: 'Floor area: 3400 sq.ft. Ceiling height: 11.5 ft.',
    },
  });

  await prisma.roomQuestionnaire.createMany({
    data: [
      {
        projectId: sampleProject.id,
        roomType: 'Kitchen',
        layout: 'L Shape + Central Breakfast Island',
        finish: 'High-Gloss Seamless Acrylic (Midnight Charcoal)',
        cabinetType: 'BWP Marine Grade Plywood',
        countertop: 'Engineered Calacatta Quartz Stone',
        appliances: 'Built-in Microwave, Oven & Downdraft Chimney',
        lighting: 'Concealed LED Profile + Under-counter COB',
        storage: 'Tall Pantry + Tandem Drawers + Magic Corner',
        notes: 'Needs seamless water-resistant skirting and heavy-duty hinges.',
      },
      {
        projectId: sampleProject.id,
        roomType: 'Master Bedroom',
        layout: 'King Bed + Walk-in Wardrobe',
        finish: 'PU Matte Paint & Fluted Teak Veneer',
        cabinetType: 'HDHMR Moisture Resistant Board',
        countertop: 'N/A',
        lighting: 'Warm 2700K Cove LED & Bedside Pendants',
        storage: '8ft Floor-to-Ceiling Tinted Glass Sliding Wardrobe',
        notes: 'Soft-close mechanisms exclusively.',
      },
    ],
  });

  const sampleQuotation = await prisma.quotation.create({
    data: {
      projectId: sampleProject.id,
      materialCost: 640000,
      labourCost: 185000,
      hardwareCost: 142000,
      accessoriesCost: 85000,
      installationCharge: 45000,
      transportationCharge: 18000,
      gst: 200700,
      discount: 75000,
      grandTotal: 1240700,
      timelineWeeks: 7,
      warrantyYears: 10,
      status: 'APPROVED',
      termsAndConditions: '1. Quotation valid for 30 days.\n2. 50% advance upon design sign-off, 40% prior to factory dispatch, 10% post installation.\n3. 10-year comprehensive warranty on marine plywood cabinetry and Blum hardware.',
    },
  });

  await prisma.quotationItem.createMany({
    data: [
      { quotationId: sampleQuotation.id, roomName: 'Kitchen', category: 'Cabinetry', moduleName: 'L-Shape Base Units (Marine Plywood + Acrylic)', material: 'BWP Plywood', dimensions: '14ft x 10ft', unitPrice: 18500, quantity: 1, totalAmount: 222000 },
      { quotationId: sampleQuotation.id, roomName: 'Kitchen', category: 'Countertop', moduleName: 'Caesarstone Calacatta Nuvo Quartz Slab', material: 'Quartz Stone', dimensions: '62 sq.ft', unitPrice: 1450, quantity: 62, totalAmount: 89900 },
      { quotationId: sampleQuotation.id, roomName: 'Kitchen', category: 'Hardware', moduleName: 'Blum Legrabox Soft-Close Drawers (Set of 6)', material: 'Stainless Steel', dimensions: 'Standard', unitPrice: 8500, quantity: 6, totalAmount: 51000 },
      { quotationId: sampleQuotation.id, roomName: 'Master Bedroom', category: 'Wardrobe', moduleName: 'Floor-to-Ceiling Tinted Glass Sliding Wardrobe', material: 'HDHMR + Alum Frame', dimensions: '8ft x 9.5ft', unitPrice: 34000, quantity: 2, totalAmount: 204000 },
      { quotationId: sampleQuotation.id, roomName: 'Master Bedroom', category: 'Bed & Wall', moduleName: 'Fluted Teak Headboard Paneling with Hidden LEDs', material: 'Teak Veneer', dimensions: '12ft x 4ft', unitPrice: 1200, quantity: 48, totalAmount: 57600 },
      { quotationId: sampleQuotation.id, roomName: 'Project-wide', category: 'Labour', moduleName: 'Carpentry, PU Spray Painting & Electrical Fitment', material: 'Skilled Labour', dimensions: 'Lump sum', unitPrice: 185000, quantity: 1, totalAmount: 185000 },
    ],
  });

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
