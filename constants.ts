

import { Product, ProductSource, PricingTier, Resource, User, Invoice, Coupon, Order, Quote } from './types';

export const STANDARD_TIERS: PricingTier[] = [
  { minQty: 1, discountPercent: 0 },
  { minQty: 12, discountPercent: 20 },
  { minQty: 36, discountPercent: 30 },
];

export const DROPSHIP_TIERS: PricingTier[] = [
  { minQty: 1, discountPercent: 0 },
  { minQty: 6, discountPercent: 15 },
];

export const MOCK_CUSTOMERS: User[] = [
  { id: 'pharmacy-01', companyName: 'Farmacia Central Madrid', cif: 'B-28001001', licenseNumber: 'L-28001', email: 'pedidos@farmaciacentral.com', role: 'PHARMACY', isVerified: true, totalSpend: 12500.50, creditLimit: 5000, creditUsed: 1240.50, stockAlerts: [] },
  { id: 'pharmacy-02', companyName: 'Farmacia Gracia Barcelona', cif: 'B-08002002', licenseNumber: 'L-08002', email: 'info@graciafarma.cat', role: 'PHARMACY', isVerified: true, totalSpend: 8430.20, creditLimit: 3000, creditUsed: 2800.00, stockAlerts: [] },
  { id: 'pharmacy-03', companyName: 'Farmacia Nueva Vida', cif: 'B-41003003', licenseNumber: 'L-41003', email: 'compras@nuevavida.es', role: 'PHARMACY', isVerified: false, totalSpend: 0, creditLimit: 1000, creditUsed: 0, stockAlerts: [] },
  { id: 'pharmacy-04', companyName: 'Farmacia del Puerto (Valencia)', cif: 'B-46004004', licenseNumber: 'L-46004', email: 'admon@farmapuerto.com', role: 'PHARMACY', isVerified: true, totalSpend: 25600.00, creditLimit: 10000, creditUsed: 4500.00, stockAlerts: [] },
  { id: 'pharmacy-05', companyName: 'Farmacia Lda. Ruiz', cif: 'B-41005005', licenseNumber: 'L-41005', email: 'ruiz@farma.es', role: 'PHARMACY', isVerified: true, totalSpend: 3200.10, creditLimit: 3000, creditUsed: 100.00, stockAlerts: [] },
  { id: 'pharmacy-06', companyName: 'Farmacia Online 24h', cif: 'B-28006006', licenseNumber: 'L-28999', email: 'stock@farmaonline24.com', role: 'PHARMACY', isVerified: true, totalSpend: 154000.00, creditLimit: 50000, creditUsed: 12500.00, stockAlerts: [] },
  { id: 'pharmacy-07', companyName: 'Farmacia Norte Bilbao', cif: 'B-48007007', licenseNumber: 'L-48007', email: 'info@farmanorte.eus', role: 'PHARMACY', isVerified: false, totalSpend: 0, creditLimit: 2000, creditUsed: 0, stockAlerts: [] },
];

export const MOCK_RESOURCES: Resource[] = [
  { id: 'res-1', title: 'Catálogo Verano 2025 - Dossier', type: 'PDF', category: 'MARKETING', size: '12.5 MB', url: '#' },
  { id: 'res-2', title: 'Pack Redes Sociales - COSRX', type: 'IMAGE', category: 'MARKETING', size: '45.2 MB', url: '#' },
  { id: 'res-3', title: 'Formación: Rutina 10 Pasos', type: 'VIDEO', category: 'TRAINING', size: '120 MB', url: '#' },
  { id: 'res-4', title: 'Certificados Sanidad UE', type: 'PDF', category: 'LEGAL', size: '2.1 MB', url: '#' },
  { id: 'res-5', title: 'Cartelería Escaparate A3', type: 'PDF', category: 'MARKETING', size: '15.8 MB', url: '#' },
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-2024-001', orderId: 'ORD-9981', date: '2024-01-15', dueDate: '2024-02-15', amount: 1250.40, status: 'PAID', pdfUrl: '#' },
  { id: 'INV-2024-045', orderId: 'ORD-A21B', date: '2024-02-10', dueDate: '2024-03-10', amount: 840.20, status: 'PAID', pdfUrl: '#' },
  { id: 'INV-2024-089', orderId: 'ORD-C442', date: '2024-03-05', dueDate: '2024-04-05', amount: 400.30, status: 'PENDING', pdfUrl: '#' },
  { id: 'INV-2024-102', orderId: 'ORD-D119', date: '2024-03-20', dueDate: '2024-04-20', amount: 840.20, status: 'PENDING', pdfUrl: '#' },
  { id: 'INV-2024-115', orderId: 'ORD-E551', date: '2024-04-01', dueDate: '2024-05-01', amount: 2450.00, status: 'PENDING', pdfUrl: '#' },
];

export const MOCK_COUPONS: Coupon[] = [
  { id: 'c-1', code: 'BIENVENIDA', type: 'PERCENTAGE', value: 10, minSpend: 100, active: true, usageCount: 45 },
  { id: 'c-2', code: 'STOCK20', type: 'FIXED', value: 20, minSpend: 200, active: true, usageCount: 12 },
  { id: 'c-3', code: 'VERANO25', type: 'PERCENTAGE', value: 5, minSpend: 0, active: false, usageCount: 120 },
];

export const PRODUCTS: Product[] = [
  // --- TOP SELLERS (Stock Spain - Envíos 24h) ---
  {
    id: 'ts-001',
    sku: 'PYDERIN-PDRN-AMP',
    name: 'Pyderin PDRN Booster Ampoule',
    brand: 'PYDERIN',
    description: 'Tratamiento intensivo de regeneración celular basado en PDRN (ADN de salmón). Alternativa tópica a las inyecciones de mesoterapia. Repara la barrera cutánea y mejora la elasticidad.',
    basePrice: 42.00,
    rrp: 85.00,
    stock: 150,
    source: ProductSource.LOCAL_SPAIN,
    image: 'https://images.unsplash.com/photo-1612817288484-6f8ccace715d?q=80&w=600&auto=format&fit=crop', // Gold/Luxury Serum
    tags: ['Anti-edad', 'Regenerador', 'Clínico'],
    ingredients: 'Sodium DNA (PDRN) 5000ppm, Centella Asiatica, Peptides Complex.',
    usage: 'Aplicar 3-4 gotas por la noche tras la limpieza. Apto para uso post-microneedling.',
    tiers: STANDARD_TIERS
  },
  {
    id: 'ts-002',
    sku: 'DERMALINE-PDRN-SOL',
    name: 'PDRN Solution Salmon Ampoule',
    brand: 'DERMALINE',
    description: 'Ampolla clínica concentrada con PDRN, Centella y Niacinamida. Famosa en clínicas coreanas para tratamientos MTS y recuperación post-láser.',
    basePrice: 35.50,
    rrp: 72.00,
    stock: 320,
    source: ProductSource.LOCAL_SPAIN,
    image: 'https://images.unsplash.com/photo-1615397349754-08410536e420?q=80&w=600&auto=format&fit=crop', // White/Clinical Bottle
    tags: ['MTS', 'Manchas', 'Elasticidad'],
    ingredients: 'PDRN (10,000ppm), Niacinamide, Adenosine, Cica Extract.',
    usage: 'Uso diario o con dispositivo dermapen (0.25mm) para mayor penetración.',
    tiers: STANDARD_TIERS
  },
  {
    id: 'ts-003',
    sku: 'HERBLOOM-KOMBUCHA',
    name: 'Kombucha Plant Biome Serum',
    brand: 'HERBLOOM',
    description: 'Serum vegano certificado que equilibra el microbioma cutáneo. Formulado con té fermentado (Kombucha) para fortalecer la barrera y aportar luminosidad instantánea.',
    basePrice: 18.90,
    rrp: 38.00,
    stock: 500,
    source: ProductSource.LOCAL_SPAIN,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=600&auto=format&fit=crop', // Green/Organic Bottle
    tags: ['Vegano', 'Bio', 'Microbioma'],
    ingredients: 'Kombucha Extract (70%), Lactobacillus Ferment, Ceramides.',
    usage: 'Aplicar mañana y noche. Textura ligera de rápida absorción.',
    tiers: STANDARD_TIERS
  },
  {
    id: 'ts-004',
    sku: 'DRDIFF-VITALIFT-A',
    name: 'Vitalift-A Forte (Retinal 0.1%)',
    brand: 'Dr. Different',
    description: 'Crema de noche con Retinaldehuído estabilizado al 0.1%. Patente liposomal que garantiza la máxima eficacia antiarrugas con mínima irritación. El "gold standard" en farmacia.',
    basePrice: 29.50,
    rrp: 59.00,
    stock: 200,
    source: ProductSource.LOCAL_SPAIN,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop', // Red/Active Cream
    tags: ['Retinal', 'Noche', 'Anti-arrugas'],
    ingredients: 'Retinal (0.1%), Hyaluronic Acid, Cholesterol, Ceramides.',
    usage: 'Uso exclusivo nocturno. Introducir progresivamente. Usar SPF de día.',
    tiers: STANDARD_TIERS
  },
  {
    id: 'ts-005',
    sku: 'REJURAN-HEALER',
    name: 'Healer Turnover Ampoule Dual Effect',
    brand: 'REJURAN',
    description: 'La versión cosmética de la famosa inyección Rejuran Healer. Contiene c-PDRN® patentado que penetra en la dermis para una regeneración total y "efecto espejo".',
    basePrice: 38.00,
    rrp: 75.00,
    stock: 0, // Out of Stock Simulation
    source: ProductSource.LOCAL_SPAIN,
    image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?q=80&w=600&auto=format&fit=crop', // Silver/Premium Vial
    tags: ['Lujo', 'Glow', 'Piel Madura'],
    ingredients: 'c-PDRN®, Blackberry Leaf Extract, Adenosine.',
    usage: 'Aplicar generosamente masajeando hasta su absorción. Efecto glow inmediato.',
    tiers: STANDARD_TIERS
  },

  // --- LONGTAIL (Dropshipping - Almacén UE) ---
  {
    id: 'lt-101',
    sku: 'SOMEBYMI-AHA-BHA',
    name: 'AHA BHA PHA 30 Days Miracle Toner',
    brand: 'Some By Mi',
    description: 'Tónico exfoliante suave para uso diario. Ayuda a calmar la piel irritada y elimina impurezas.',
    basePrice: 9.90,
    rrp: 18.95,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400',
    tags: ['Acné', 'Exfoliante', 'Piel Grasa'],
    ingredients: 'Water, Butylene Glycol, Dipropylene Glycol...',
    usage: 'Aplicar con un disco de algodón tras la limpieza.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-102',
    sku: 'KLAIRS-VIT-C',
    name: 'Freshly Juiced Vitamin Drop',
    brand: 'Klairs',
    description: 'Serum de vitamina C pura hipoalergénico. Ilumina la piel y mejora la textura.',
    basePrice: 15.50,
    rrp: 29.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1564276707833-87f59f518870?auto=format&fit=crop&q=80&w=400',
    tags: ['Vitamina C', 'Iluminador', 'Manchas'],
    ingredients: 'Ascorbic Acid(5%), Centella Asiatica Extract...',
    usage: 'Aplicar unas gotas sobre el rostro limpio. Usar SPF de día.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-103',
    sku: 'INNISFREE-TEA',
    name: 'Green Tea Seed Serum',
    brand: 'Innisfree',
    description: 'Serum hidratante intensivo con semillas de té verde de la isla de Jeju.',
    basePrice: 13.00,
    rrp: 25.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=400',
    tags: ['Hidratación', 'Vegano', 'Antioxidante'],
    ingredients: 'Green Tea Extract, Propanediol...',
    usage: 'Aplicar después del tónico.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-104',
    sku: 'DRJART-CICAPAIR',
    name: 'Cicapair Tiger Grass Color Correcting Treatment',
    brand: 'Dr. Jart+',
    description: 'Tratamiento corrector de color verde a beige que neutraliza las rojeces y protege la piel.',
    basePrice: 22.00,
    rrp: 44.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1556228578-8d8ae3c3d527?auto=format&fit=crop&q=80&w=400',
    tags: ['Rojeces', 'Corrector', 'SPF'],
    ingredients: 'Centella Asiatica Complex, Herbs Complex...',
    usage: 'Aplicar una pequeña cantidad y difuminar hasta que cambie a beige.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-105',
    sku: 'SULWHASOO-FIRST',
    name: 'First Care Activating Serum',
    brand: 'Sulwhasoo',
    description: 'Serum de lujo anti-edad que restaura el equilibrio de la piel. Best-seller coreano.',
    basePrice: 45.00,
    rrp: 89.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=400',
    tags: ['Lujo', 'Anti-edad', 'Ginseng'],
    ingredients: 'JAUM Activator™, Ginseng Technology...',
    usage: 'Primer paso de la rutina tras la limpieza.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-106',
    sku: 'BANILA-CLEAN',
    name: 'Clean It Zero Cleansing Balm Original',
    brand: 'Banila Co',
    description: 'Bálsamo limpiador sorbete que se transforma en aceite para eliminar el maquillaje más resistente.',
    basePrice: 11.50,
    rrp: 21.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1556228720-191738360666?auto=format&fit=crop&q=80&w=400',
    tags: ['Limpieza', 'Doble Limpieza', 'Bálsamo'],
    ingredients: 'Ethylhexyl Palmitate, Cetyl Ethylhexanoate...',
    usage: 'Masajear sobre piel seca y aclarar con agua tibia.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-107',
    sku: 'ETUDE-HOUSE-WHIP',
    name: 'SoonJung pH 6.5 Whip Cleanser',
    brand: 'Etude House',
    description: 'Limpiador en espuma suave y de bajo pH, ideal para pieles sensibles y dañadas.',
    basePrice: 8.50,
    rrp: 16.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=400',
    tags: ['Sensible', 'Limpiador', 'Calmante'],
    ingredients: 'Panthenol, Madecassoside...',
    usage: 'Bombear 2-3 veces y masajear suavemente.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-108',
    sku: 'TOCOBO-STICK',
    name: 'Cotton Soft Sun Stick SPF50+',
    brand: 'Tocobo',
    description: 'Protector solar en barra con acabado mate y suave como el algodón.',
    basePrice: 10.20,
    rrp: 19.50,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400',
    tags: ['Solar', 'Barra', 'Mate'],
    ingredients: 'Cotton Extract, Herb AC Complex...',
    usage: 'Deslizar sobre el rostro como último paso.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-109',
    sku: 'AXIS-Y-GLOW',
    name: 'Dark Spot Correcting Glow Serum',
    brand: 'Axis-Y',
    description: 'Serum con Niacinamida al 5% que corrige manchas oscuras y mejora el tono desigual.',
    basePrice: 12.00,
    rrp: 23.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=400',
    tags: ['Manchas', 'Glow', 'Vegano'],
    ingredients: 'Niacinamide (5%), Squalane...',
    usage: 'Aplicar en todo el rostro o zonas problemáticas.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-110',
    sku: 'HEIMISH-BALM',
    name: 'All Clean Balm',
    brand: 'Heimish',
    description: 'Bálsamo limpiador aromático que elimina maquillaje waterproof sin irritar los ojos.',
    basePrice: 11.80,
    rrp: 22.50,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1571781535014-53bd94295ea7?auto=format&fit=crop&q=80&w=400',
    tags: ['Limpieza', 'Spa', 'Vegano'],
    ingredients: 'Shea Butter, Coconut Extract...',
    usage: 'Usar espátula incluida para aplicar sobre piel seca.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-111',
    sku: 'IUNIK-CENTELLA',
    name: 'Centella Calming Gel Cream',
    brand: 'iUNIK',
    description: 'Gel crema ligero y refrescante que calma la piel sensible y reduce la temperatura de la piel.',
    basePrice: 9.20,
    rrp: 17.50,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=400',
    tags: ['Gel', 'Calmante', 'Verano'],
    ingredients: 'Centella Asiatica Leaf Water (70%), Tea Tree Leaf Water (10%)...',
    usage: 'Aplicar tras el serum.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-112',
    sku: 'PURITO-OAT',
    name: 'Oat-in Intense Cream',
    brand: 'Purito',
    description: 'Crema rica y nutritiva para pieles secas y sensibles con agua de semilla de avena.',
    basePrice: 10.50,
    rrp: 20.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400',
    tags: ['Piel Seca', 'Cuerpo y Cara', 'Minimalista'],
    ingredients: 'Oat Seed Water, Glycerin...',
    usage: 'Aplicar en zonas secas del rostro o cuerpo.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-113',
    sku: 'PYUNKANG-ESSENCE',
    name: 'Essence Toner',
    brand: 'Pyunkang Yul',
    description: 'Tónico esencia viscoso altamente hidratante con extracto de raíz de Astrágalo.',
    basePrice: 11.00,
    rrp: 21.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=400',
    tags: ['Minimalista', 'Hidratación', 'Piel Atópica'],
    ingredients: 'Astragalus Membranaceus Root Extract...',
    usage: 'Aplicar con las manos a toques.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-114',
    sku: 'ROUNDLAB-DOKDO',
    name: '1025 Dokdo Toner',
    brand: 'Round Lab',
    description: 'Tónico exfoliante suave número 1 en Corea. Contiene agua de mar profunda.',
    basePrice: 12.80,
    rrp: 24.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=400',
    tags: ['Exfoliante suave', 'Hidratación', 'Premiado'],
    ingredients: 'Deep Sea Water, HATCHING EX-07...',
    usage: 'Empapar un disco de algodón y limpiar suavemente.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-115',
    sku: 'MEDIHEAL-TEA',
    name: 'Teatree Care Solution Essential Mask EX',
    brand: 'Mediheal',
    description: 'Pack de 10 mascarillas. Calma la piel y controla el exceso de sebo.',
    basePrice: 8.00,
    rrp: 19.90, // Box price
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1564276707833-87f59f518870?auto=format&fit=crop&q=80&w=400',
    tags: ['Mascarilla', 'Pack', 'Acné'],
    ingredients: 'Tea Tree Leaf Oil, Chamomilla Recutita...',
    usage: 'Dejar actuar 10-20 minutos.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-116',
    sku: 'DRCEURACLE-KOMBUCHA',
    name: 'Vegan Kombucha Tea Essence',
    brand: 'Dr. Ceuracle',
    description: 'Esencia bifásica cremosa formulada con complejo de té de kombucha vegano.',
    basePrice: 18.50,
    rrp: 36.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=400',
    tags: ['Vegano', 'Kombucha', 'Detox'],
    ingredients: 'Camellia Sinensis Leaf Water, Saccharomyces Ferment Filtrate...',
    usage: 'Agitar bien antes de usar.',
    tiers: DROPSHIP_TIERS
  },
   {
    id: 'lt-117',
    sku: 'SKIN1004-SUN',
    name: 'Hyalu-Cica Water-Fit Sun Serum',
    brand: 'Skin1004',
    description: 'Protector solar químico tipo serum, extremadamente ligero e hidratante.',
    basePrice: 11.20,
    rrp: 21.50,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1556228720-191738360666?auto=format&fit=crop&q=80&w=400',
    tags: ['Solar', 'Serum', 'Hidratante'],
    ingredients: 'Hyalu-Cica Formula, Baby Green Complex...',
    usage: 'Aplicar como último paso de la rutina matutina.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-118',
    sku: 'ABIB-HEARTLEAF',
    name: 'Heartleaf Spot Pad Calming Touch',
    brand: 'Abib',
    description: 'Discos tónicos calmantes impregnados en extracto de Heartleaf. 75 unidades.',
    basePrice: 14.00,
    rrp: 27.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=400',
    tags: ['Discos', 'Calmante', 'Práctico'],
    ingredients: 'Houttuynia Cordata Extract (40,000ppm)...',
    usage: 'Usar la pinza para sacar un disco y limpiar el rostro.',
    tiers: DROPSHIP_TIERS
  },
  {
    id: 'lt-119',
    sku: 'MA-NYO-OIL',
    name: 'Pure Cleansing Oil',
    brand: 'Ma:nyo',
    description: 'Aceite limpiador número 1 en ventas. Elimina puntos negros y maquillaje sin obstruir poros.',
    basePrice: 16.00,
    rrp: 31.00,
    stock: 9999,
    source: ProductSource.DROPSHIP_ROTTERDAM,
    image: 'https://images.unsplash.com/photo-1556228578-8d8ae3c3d527?auto=format&fit=crop&q=80&w=400',
    tags: ['Aceite', 'Puntos Negros', 'Best-Seller'],
    ingredients: 'Glycine Soja (Soybean) Oil, Corylus Avellana (Hazel) Seed Oil...',
    usage: 'Masajear sobre piel seca, emulsionar con agua y aclarar.',
    tiers: DROPSHIP_TIERS
  }
];

export const MOCK_ORDERS: Order[] = [
  // --- EXISTING ORDERS ---
  {
    id: 'ORD-A21B',
    customerId: 'pharmacy-01',
    customerName: 'Farmacia Central Madrid',
    date: '2024-02-10T10:30:00.000Z',
    status: 'DELIVERED',
    total: 840.20,
    trackingNumber: 'ES9988776655',
    items: [
      { ...PRODUCTS[0], quantity: 12, appliedPrice: 38.00 }, // Pyderin (simulated past price)
      { ...PRODUCTS[3], quantity: 10, appliedPrice: 28.50 },  // Dr Different
    ]
  },
  {
    id: 'ORD-9981',
    customerId: 'pharmacy-01',
    customerName: 'Farmacia Central Madrid',
    date: '2024-01-15T09:15:00.000Z',
    status: 'DELIVERED',
    total: 1250.40,
    trackingNumber: 'ES1122334455',
    items: [
      { ...PRODUCTS[1], quantity: 20, appliedPrice: 32.00 },  // Dermaline
      { ...PRODUCTS[2], quantity: 30, appliedPrice: 17.50 }, // Herbloom
    ]
  },
  {
    id: 'ORD-C442',
    customerId: 'pharmacy-01',
    customerName: 'Farmacia Central Madrid',
    date: '2024-03-05T16:20:00.000Z',
    status: 'SHIPPED',
    total: 400.30,
    trackingNumber: 'EU7766554433',
    items: [
      { ...PRODUCTS[5], quantity: 12, appliedPrice: 9.00 },  // SomeByMi (Dropship)
      { ...PRODUCTS[6], quantity: 12, appliedPrice: 14.50 }, // Klairs (Dropship)
    ]
  },
  
  // --- NEW ORDERS (For realism) ---
  {
    id: 'ORD-E551',
    customerId: 'pharmacy-06',
    customerName: 'Farmacia Online 24h',
    date: new Date().toISOString(), // TODAY
    status: 'PROCESSING',
    total: 2450.00,
    items: [
      { ...PRODUCTS[0], quantity: 30, appliedPrice: 38.00 }, // Bulk Pyderin
      { ...PRODUCTS[4], quantity: 20, appliedPrice: 36.00 }, // Bulk Rejuran
    ]
  },
  {
    id: 'ORD-F662',
    customerId: 'pharmacy-04',
    customerName: 'Farmacia del Puerto',
    date: '2024-04-01T11:00:00.000Z',
    status: 'SHIPPED',
    total: 890.50,
    trackingNumber: 'SEUR-991122',
    items: [
       { ...PRODUCTS[4], quantity: 10, appliedPrice: 38.00 }, // Rejuran
       { ...PRODUCTS[18], quantity: 24, appliedPrice: 15.00 }, // Manyo Oil
    ]
  },
  {
    id: 'ORD-G773',
    customerId: 'pharmacy-02',
    customerName: 'Farmacia Gracia Barcelona',
    date: '2024-04-02T14:30:00.000Z',
    status: 'PENDING',
    total: 150.00,
    items: [
      { ...PRODUCTS[12], quantity: 12, appliedPrice: 10.50 }, // Pyunkang
    ]
  },
  {
    id: 'ORD-H884',
    customerId: 'pharmacy-05',
    customerName: 'Farmacia Lda. Ruiz',
    date: '2024-03-28T09:00:00.000Z',
    status: 'DELIVERED',
    total: 560.20,
    trackingNumber: 'MRW-556677',
    items: [
       { ...PRODUCTS[8], quantity: 12, appliedPrice: 11.50 }, // Axis-Y
       { ...PRODUCTS[10], quantity: 20, appliedPrice: 8.90 }, // iUNIK
    ]
  },
  {
    id: 'ORD-I995',
    customerId: 'pharmacy-06',
    customerName: 'Farmacia Online 24h',
    date: '2024-03-20T10:00:00.000Z',
    status: 'DELIVERED',
    total: 5400.00,
    trackingNumber: 'DHL-EXPRESS-001',
    items: [
       { ...PRODUCTS[0], quantity: 50, appliedPrice: 38.00 }, 
       { ...PRODUCTS[1], quantity: 50, appliedPrice: 32.00 },
       { ...PRODUCTS[3], quantity: 50, appliedPrice: 28.00 },
    ]
  },
  {
    id: 'ORD-J006',
    customerId: 'pharmacy-01',
    customerName: 'Farmacia Central Madrid',
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    status: 'PROCESSING',
    total: 320.10,
    items: [
       { ...PRODUCTS[15], quantity: 6, appliedPrice: 18.50 }, // Kombucha
       { ...PRODUCTS[17], quantity: 10, appliedPrice: 14.00 }, // Abib
    ]
  }
];

export const MOCK_QUOTES: Quote[] = [
  {
    id: 'QT-2024-001',
    date: '2024-03-25',
    name: 'Reposición Verano',
    total: 450.20,
    items: [
      { ...PRODUCTS[1], quantity: 10, appliedPrice: 32.00 }, 
      { ...PRODUCTS[7], quantity: 10, appliedPrice: 10.20 },
    ]
  },
  {
    id: 'QT-2024-002',
    date: '2024-04-01',
    name: 'Campaña Anti-Manchas',
    total: 890.00,
    items: [
       { ...PRODUCTS[8], quantity: 30, appliedPrice: 11.00 }, 
       { ...PRODUCTS[6], quantity: 20, appliedPrice: 15.50 },
    ]
  }
];
