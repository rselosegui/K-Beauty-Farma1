
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from './AppContext';
import { Product, ProductSource, Order, CartItem } from './types';
import { calculateVolumePrice } from './services/pricingService';
import { MOCK_RESOURCES } from './constants';
import { 
  ShoppingBag, 
  ShoppingCart, 
  Truck, 
  Package, 
  Search, 
  Heart, 
  Eye, 
  Bell, 
  BellRing, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Download, 
  File, 
  Image as ImageIcon, 
  Video, 
  CreditCard, 
  FileText, 
  FileArchive, 
  Save, 
  RotateCcw, 
  Trash2, 
  Upload, 
  X, 
  Info,
  TrendingUp,
  Tag,
  ShieldCheck,
  Filter,
  Sparkles,
  LayoutGrid,
  List as ListIcon,
  Monitor,
  EyeOff,
  Flame,
  AlertTriangle,
  Zap,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Printer,
  QrCode,
  Calendar,
  AlertOctagon,
  History,
  Loader2
} from 'lucide-react';

// --- HELPERS ---
const CATEGORY_TAGS = ['Limpiador', 'Tónico', 'Serum', 'Crema', 'Solar', 'Mascarilla', 'Aceite', 'Bálsamo', 'Maquillaje', 'Exfoliante', 'Discos', 'Gel'];
const CONCERN_TAGS = ['Acné', 'Anti-edad', 'Manchas', 'Sensible', 'Hidratación', 'Piel Grasa', 'Piel Seca', 'Rojeces', 'Glow', 'Vegano', 'Puntos Negros', 'Detox'];

// --- PDF GENERATOR HELPER ---
const generateProformaPDF = (items: CartItem[], user: any, total: number, id?: string) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        alert('Por favor, permite las ventanas emergentes para descargar la proforma.');
        return;
    }

    const date = new Date().toLocaleDateString();
    const validUntil = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toLocaleDateString();
    const docId = id || `PF-${Math.floor(Math.random() * 10000)}`;
    const subtotal = total / 1.21;
    const taxes = total - subtotal;

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Proforma ${docId}</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">
        <style>
          body { font-family: 'Inter', sans-serif; padding: 40px; color: #334155; }
          .header { display: flex; justify-content: space-between; margin-bottom: 40px; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; }
          .logo { font-size: 24px; font-weight: bold; color: #0f172a; }
          .meta { text-align: right; font-size: 14px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px; }
          .box { background: #f8fafc; padding: 20px; border-radius: 8px; font-size: 14px; }
          .box h3 { margin: 0 0 10px 0; font-size: 12px; text-transform: uppercase; color: #64748b; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 40px; font-size: 14px; }
          th { text-align: left; padding: 12px; background: #f1f5f9; font-size: 12px; text-transform: uppercase; }
          td { padding: 12px; border-bottom: 1px solid #e2e8f0; }
          .totals { margin-left: auto; width: 300px; }
          .row { display: flex; justify-content: space-between; padding: 8px 0; }
          .total-row { font-weight: bold; font-size: 18px; border-top: 2px solid #0f172a; margin-top: 10px; padding-top: 10px; }
          .footer { margin-top: 60px; font-size: 12px; text-align: center; color: #94a3b8; }
          .bank-info { margin-top: 40px; padding: 20px; border: 1px dashed #cbd5e1; background: #fff; text-align: center; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">K-Beauty Farma</div>
          <div class="meta">
            <div><strong>PROFORMA:</strong> ${docId}</div>
            <div><strong>FECHA:</strong> ${date}</div>
            <div><strong>VALIDEZ:</strong> ${validUntil}</div>
          </div>
        </div>

        <div class="grid">
          <div class="box">
            <h3>Emisor</h3>
            <strong>K-Beauty Farma Distribution S.L.</strong><br>
            C/ Logística 45, Pol. Ind. Sur<br>
            28000 Madrid, España<br>
            CIF: B-12345678
          </div>
          <div class="box">
            <h3>Cliente</h3>
            <strong>${user?.companyName || 'Farmacia Invitada'}</strong><br>
            Licencia: ${user?.licenseNumber || '-'}<br>
            CIF: ${user?.cif || '-'}<br>
            ${user?.email || ''}
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th style="text-align:center">Cant.</th>
              <th style="text-align:right">Precio U.</th>
              <th style="text-align:right">Total</th>
            </tr>
          </thead>
          <tbody>
            ${items.map(item => `
              <tr>
                <td>
                    <strong>${item.name}</strong><br>
                    <span style="font-size:11px; color:#64748b">${item.sku}</span>
                </td>
                <td style="text-align:center">${item.quantity}</td>
                <td style="text-align:right">${item.appliedPrice.toFixed(2)}€</td>
                <td style="text-align:right">${(item.appliedPrice * item.quantity).toFixed(2)}€</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="totals">
          <div class="row">
            <span>Base Imponible:</span>
            <span>${subtotal.toFixed(2)}€</span>
          </div>
          <div class="row">
            <span>IVA (21%):</span>
            <span>${taxes.toFixed(2)}€</span>
          </div>
          <div class="row total-row">
            <span>TOTAL:</span>
            <span>${total.toFixed(2)}€</span>
          </div>
        </div>

        <div class="bank-info">
          <strong>DATOS BANCARIOS PARA TRANSFERENCIA</strong><br><br>
          Beneficiario: K-Beauty Farma S.L.<br>
          IBAN: ES98 0049 1234 5678 9012 3456<br>
          BIC/SWIFT: CAIXESBBXXX
        </div>

        <div class="footer">
          Este documento es una factura proforma y no tiene validez fiscal hasta la confirmación del pago.
        </div>
        <script>window.onload = function() { window.print(); }</script>
      </body>
      </html>
    `;
    printWindow.document.write(htmlContent);
    printWindow.document.close();
};

// --- SIMULATED DOCUMENT GENERATOR CONTENT HELPER ---
const getSimulatedDocContent = (title: string, category: string) => {
    let contentBody = '';
    
    if (category === 'MARKETING') {
        contentBody = `
            <div style="text-align: center; margin-top: 100px;">
                <div style="font-size: 80px; color: #db2777; font-weight: bold; margin-bottom: 20px;">2025</div>
                <h1 style="font-size: 40px; text-transform: uppercase; letter-spacing: 5px; color: #0f172a;">Catálogo Profesional</h1>
                <p style="font-size: 18px; color: #64748b;">Colección K-Beauty Exclusiva Farmacias</p>
                <div style="margin-top: 50px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 800px; margin-left: auto; margin-right: auto;">
                    <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0;"><strong>COSRX</strong><br>Clinical Solutions</div>
                    <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0;"><strong>BEAUTY OF JOSEON</strong><br>Hanbang Tradition</div>
                    <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0;"><strong>SOME BY MI</strong><br>Miracle Care</div>
                </div>
            </div>
        `;
    } else if (category === 'LEGAL') {
        contentBody = `
            <div style="max-width: 800px; margin: 0 auto; padding-top: 60px;">
                <div style="border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 40px; display: flex; justify-content: space-between; align-items: end;">
                    <h1 style="margin: 0; font-size: 24px;">CERTIFICADO DE CONFORMIDAD UE</h1>
                    <span>Ref: EU-REG-1223/2009</span>
                </div>
                <p style="text-align: justify; line-height: 1.8;">
                    Por la presente se certifica que los productos distribuidos por <strong>K-BEAUTY FARMA DISTRIBUTION S.L.</strong> cumplen con la normativa vigente del 
                    Reglamento (CE) Nº 1223/2009 del Parlamento Europeo sobre los productos cosméticos.
                </p>
                <p style="text-align: justify; line-height: 1.8;">
                    Todos los productos importados han sido notificados en el <strong>Portal de Notificación de Productos Cosméticos (CPNP)</strong> 
                    y cuentan con su Expediente de Información del Producto (EIP) debidamente actualizado y a disposición de las autoridades sanitarias competentes.
                </p>
                <div style="margin-top: 80px; display: flex; justify-content: space-between;">
                    <div>
                        <strong>Firmado:</strong><br><br>
                        <div style="font-family: 'Brush Script MT', cursive; font-size: 30px; color: #0284c7;">Dra. Elena M.</div>
                        Directora Técnica Farmacéutica
                    </div>
                    <div style="text-align: right;">
                        <strong>Sello:</strong><br><br>
                        <div style="border: 2px solid #0284c7; color: #0284c7; width: 100px; height: 100px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transform: rotate(-15deg); font-weight: bold; display: inline-flex;">
                            CONFORME<br>UE
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
         contentBody = `
            <div style="display: flex; align-items: center; justify-content: center; height: 90vh; background: #000;">
                 <img src="https://images.unsplash.com/photo-1556228720-191738360666?auto=format&fit=crop&q=80&w=1600" style="max-width: 90%; max-height: 90%; border: 10px solid white;" />
            </div>
         `;
    }

    return `
        <html>
        <head>
            <title>${title}</title>
            <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet">
            <style>
                body { font-family: 'Montserrat', sans-serif; padding: 0; margin: 0; color: #333; }
                @media print { body { -webkit-print-color-adjust: exact; } }
            </style>
        </head>
        <body>
            ${contentBody}
            <script>
                // Auto print to simulate download/save as PDF behavior
                setTimeout(() => { window.print(); }, 1000);
            </script>
        </body>
        </html>
    `;
};


// --- RMA MODAL COMPONENT ---
const RMAModal = ({ order, onClose }: { order: Order, onClose: () => void }) => {
    const { showToast } = useAppContext();
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const [reason, setReason] = useState('BROKEN');
    const [comments, setComments] = useState('');
    const [hasPhoto, setHasPhoto] = useState(false);

    const toggleItem = (sku: string) => {
        if(selectedItems.includes(sku)) setSelectedItems(prev => prev.filter(i => i !== sku));
        else setSelectedItems(prev => [...prev, sku]);
    };

    const handleSubmit = () => {
        if(selectedItems.length === 0) {
            showToast('Selecciona al menos un producto', 'error');
            return;
        }
        if(!hasPhoto) {
            showToast('Es obligatorio adjuntar una foto para tramitar la incidencia', 'error');
            return;
        }
        
        showToast(`Incidencia registrada para el pedido ${order.id}. Te contactaremos en 24h.`, 'success');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                            <AlertOctagon className="w-5 h-5 text-red-500" /> Reportar Incidencia
                        </h3>
                        <p className="text-xs text-slate-500">Pedido #{order.id}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full text-slate-500">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="p-6 overflow-y-auto">
                    <h4 className="text-sm font-bold mb-3 text-slate-700">1. Selecciona los productos afectados:</h4>
                    <div className="space-y-2 mb-6 border border-slate-200 rounded-lg p-2 max-h-40 overflow-y-auto">
                        {order.items.map(item => (
                            <label key={item.id} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={selectedItems.includes(item.sku)}
                                    onChange={() => toggleItem(item.sku)}
                                    className="rounded text-secondary-600 focus:ring-secondary-500"
                                />
                                <img src={item.image} className="w-8 h-8 rounded object-cover" />
                                <div className="text-xs">
                                    <p className="font-bold text-slate-900">{item.name}</p>
                                    <p className="text-slate-500">SKU: {item.sku}</p>
                                </div>
                            </label>
                        ))}
                    </div>

                    <h4 className="text-sm font-bold mb-3 text-slate-700">2. Motivo de la incidencia:</h4>
                    <select 
                        value={reason} 
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full mb-6 rounded-lg border-slate-300 text-sm focus:ring-secondary-500 focus:border-secondary-500"
                    >
                        <option value="BROKEN">Producto roto / dañado</option>
                        <option value="MISSING">Producto faltante</option>
                        <option value="WRONG">Producto equivocado</option>
                        <option value="EXPIRED">Caducidad corta</option>
                    </select>

                    <h4 className="text-sm font-bold mb-3 text-slate-700">3. Evidencia (Foto):</h4>
                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center mb-6 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setHasPhoto(true)}>
                        {hasPhoto ? (
                            <div className="flex flex-col items-center text-green-600">
                                <CheckCircle className="w-8 h-8 mb-2" />
                                <span className="text-xs font-bold">Imagen adjuntada correctamente</span>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center text-slate-400">
                                <ImageIcon className="w-8 h-8 mb-2" />
                                <span className="text-xs">Haz clic para subir una foto del problema</span>
                            </div>
                        )}
                    </div>

                    <h4 className="text-sm font-bold mb-3 text-slate-700">4. Comentarios adicionales:</h4>
                    <textarea 
                        className="w-full border-slate-300 rounded-lg text-sm p-3 h-20 focus:ring-secondary-500 focus:border-secondary-500"
                        placeholder="Describe el problema..."
                        value={comments}
                        onChange={(e) => setComments(e.target.value)}
                    ></textarea>
                </div>

                <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-200 rounded-lg text-sm">Cancelar</button>
                    <button onClick={handleSubmit} className="px-6 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 shadow-md text-sm">Enviar Reclamación</button>
                </div>
            </div>
        </div>
    );
};

// --- MOCK BANNERS FOR TRADE MARKETING ---
const PROMO_BANNERS = [
  {
    id: 1,
    brand: 'Beauty of Joseon',
    filterBrand: 'Beauty of Joseon',
    title: 'La esencia de la tradición Hanbang',
    subtitle: '5% Dto. adicional en toda la gama por compras superiores a 500€.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=1000',
    color: 'bg-[#eadfd3]', // Beige aesthetic
    textColor: 'text-slate-800'
  },
  {
    id: 2,
    brand: 'COSRX',
    filterBrand: 'COSRX',
    title: 'Advanced Snail: El #1 en Ventas',
    subtitle: 'Repone el stock del best-seller mundial. Envío inmediato 24h.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000',
    color: 'bg-slate-900',
    textColor: 'text-white'
  }
];

const QuickViewModal = ({ product, onClose }: { product: Product, onClose: () => void }) => {
  const { addToCart, showToast } = useAppContext();
  const [qty, setQty] = useState(1);
  const [plvFormat, setPlvFormat] = useState<'A4' | 'A5'>('A5');
  const currentPrice = useMemo(() => calculateVolumePrice(product.basePrice, qty, product.tiers), [product.basePrice, qty, product.tiers]);

  const handleAdd = () => {
    addToCart(product, qty);
    showToast(`Añadido: ${qty}x ${product.name}`, 'success');
    onClose();
  };

  const getBrandTheme = (brand: string) => {
    const b = brand.toLowerCase();
    if (b.includes('pyderin') || b.includes('rejuran') || b.includes('sulwhasoo') || b.includes('dr. different')) {
        return { primary: '#b45309', secondary: '#78350f', bg: '#fffbeb', accent: '#d97706' }; // Gold/Luxury
    } else if (b.includes('herbloom') || b.includes('abib') || b.includes('round lab') || b.includes('skin1004')) {
        return { primary: '#3f6212', secondary: '#166534', bg: '#f7fee7', accent: '#65a30d' }; // Green/Organic
    } else if (b.includes('dermaline') || b.includes('mediheal') || b.includes('dr. jart')) {
        return { primary: '#0369a1', secondary: '#0c4a6e', bg: '#f0f9ff', accent: '#0ea5e9' }; // Blue/Clinical
    } else {
        return { primary: '#334155', secondary: '#0f172a', bg: '#f8fafc', accent: '#db2777' }; // Default Minimalist
    }
  };

  const getMarketingHook = (tags: string[]) => {
      if (tags.some(t => t.toLowerCase().includes('manchas') || t.toLowerCase().includes('glow'))) {
          return { question: "¿Falta de luminosidad?", promise: "El secreto para una piel radiante" };
      } else if (tags.some(t => t.toLowerCase().includes('acné') || t.toLowerCase().includes('grasa'))) {
          return { question: "¿Brotes e imperfecciones?", promise: "La solución purificante definitiva" };
      } else if (tags.some(t => t.toLowerCase().includes('edad') || t.toLowerCase().includes('arrugas'))) {
          return { question: "¿Signos de la edad?", promise: "Regeneración intensiva clínicamente probada" };
      } else if (tags.some(t => t.toLowerCase().includes('sensible') || t.toLowerCase().includes('rojeces'))) {
          return { question: "¿Piel reactiva o sensible?", promise: "Calma inmediata y reparación de barrera" };
      }
      return { question: "¿Buscas resultados reales?", promise: "Cosmética coreana de alto rendimiento" };
  };

  const handlePrintPLV = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        showToast('Por favor, permite las ventanas emergentes para imprimir.', 'error');
        return;
    }

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`https://kbeautyfarma.com/product/${product.sku}`)}`;
    const theme = getBrandTheme(product.brand);
    const hook = getMarketingHook(product.tags);

    const isA4 = plvFormat === 'A4';
    const pageWidth = isA4 ? '210mm' : '148mm';
    const pageHeight = isA4 ? '297mm' : '210mm';
    const scaleFactor = isA4 ? 1.414 : 1;
    const transformStyle = isA4 ? `transform: scale(${scaleFactor}); transform-origin: top left;` : '';

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Cartel PLV - ${product.name}</title>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <style>
          @page { size: ${plvFormat} portrait; margin: 0; }
          body { font-family: 'Montserrat', sans-serif; margin: 0; padding: 0; background: #e2e8f0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
          
          /* CONTAINER */
          .poster-container {
             width: ${pageWidth};
             height: ${pageHeight};
             background: white;
             overflow: hidden;
          }

          /* A5 SIZE BASE DESIGN */
          .poster { 
            width: 148mm; 
            height: 210mm; 
            background: white; 
            box-sizing: border-box; 
            position: relative; 
            display: flex; 
            flex-direction: column; 
            border: 12px solid ${theme.bg}; /* Theme Border */
            ${transformStyle}
          }

          .header {
             padding: 25px 25px 10px 25px;
             text-align: center;
          }

          .brand-logo {
              font-family: 'Montserrat', sans-serif;
              text-transform: uppercase;
              letter-spacing: 3px;
              font-weight: 700;
              color: ${theme.primary};
              font-size: 12px;
              border-bottom: 1px solid ${theme.primary}30;
              display: inline-block;
              padding-bottom: 5px;
              margin-bottom: 15px;
          }

          .hook-question {
              font-family: 'Playfair Display', serif;
              font-style: italic;
              font-size: 14px;
              color: ${theme.secondary};
              margin-bottom: 5px;
          }

          .hook-promise {
              font-family: 'Montserrat', sans-serif;
              font-weight: 700;
              text-transform: uppercase;
              font-size: 18px;
              color: ${theme.primary};
              line-height: 1.2;
          }

          .hero-image {
              flex: 1;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 10px 40px;
              background: radial-gradient(circle, ${theme.bg} 0%, white 70%);
              position: relative;
          }

          .hero-image img {
              max-width: 100%;
              max-height: 180px;
              object-fit: contain;
              filter: drop-shadow(0 10px 15px rgba(0,0,0,0.1));
          }

          .seal {
              position: absolute;
              bottom: 10px;
              right: 10px;
              width: 70px;
              height: 70px;
              background: ${theme.primary};
              color: white;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              text-align: center;
              font-size: 8px;
              font-weight: 700;
              text-transform: uppercase;
              line-height: 1.2;
              transform: rotate(-15deg);
              box-shadow: 0 4px 6px rgba(0,0,0,0.2);
              border: 2px solid white;
              z-index: 10;
          }

          .content {
              padding: 20px 30px;
              background: white;
          }

          .product-title {
              font-family: 'Playfair Display', serif;
              font-weight: 700;
              font-size: 20px;
              color: ${theme.secondary};
              margin-bottom: 15px;
              line-height: 1.1;
          }

          .benefits-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 10px;
              margin-bottom: 20px;
          }

          .benefit {
              display: flex;
              align-items: center;
              font-size: 10px;
              color: #475569;
              font-weight: 500;
          }

          .benefit span {
              width: 6px;
              height: 6px;
              background: ${theme.accent};
              border-radius: 50%;
              margin-right: 8px;
              flex-shrink: 0;
          }

          .footer {
              background: ${theme.bg};
              padding: 15px 25px;
              display: flex;
              justify-content: space-between;
              align-items: center;
              border-top: 1px solid ${theme.primary}20;
          }

          .price-box {
              display: flex;
              flex-direction: column;
          }

          .rrp-label {
              font-size: 9px;
              text-transform: uppercase;
              letter-spacing: 1px;
              color: ${theme.secondary};
              font-weight: 600;
          }

          .price-value {
              font-family: 'Playfair Display', serif;
              font-size: 32px;
              font-weight: 700;
              color: ${theme.primary};
          }

          .qr-box {
              display: flex;
              align-items: center;
              gap: 10px;
          }

          .qr-box img {
              width: 45px;
              height: 45px;
              mix-blend-mode: multiply;
          }

          .cta-text {
              font-size: 9px;
              color: ${theme.secondary};
              max-width: 60px;
              line-height: 1.2;
              font-weight: 600;
          }

          @media print {
            body { background: white; -webkit-print-color-adjust: exact; display: block; }
            .poster-container { box-shadow: none; border: none; page-break-inside: avoid; margin: 0; }
          }
        </style>
      </head>
      <body>
        <div class="poster-container">
            <div class="poster">
            <div class="header">
                <div class="brand-logo">${product.brand}</div>
                <div class="hook-question">${hook.question}</div>
                <div class="hook-promise">${hook.promise}</div>
            </div>

            <div class="hero-image">
                <img src="${product.image}" alt="${product.name}" />
                <div class="seal">
                    Selección<br>Farmacia
                </div>
            </div>

            <div class="content">
                <div class="product-title">${product.name}</div>
                <div class="benefits-grid">
                    ${product.tags.slice(0, 4).map(tag => `
                        <div class="benefit"><span></span>${tag}</div>
                    `).join('')}
                    <div class="benefit"><span></span>Testado Dermatológicamente</div>
                </div>
            </div>

            <div class="footer">
                <div class="price-box">
                    <span class="rrp-label">Precio Recomendado</span>
                    <span class="price-value">${product.rrp.toFixed(2)}€</span>
                </div>
                <div class="qr-box">
                    <div class="cta-text">Escanea para ver resultados y vídeo</div>
                    <img src="${qrUrl}" />
                </div>
            </div>
            </div>
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] sm:max-h-[85vh]">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-slate-100">
          <X className="w-5 h-5 text-slate-500" />
        </button>
        
        <div className="w-full md:w-1/2 bg-slate-100 h-48 sm:h-64 md:h-auto relative flex-shrink-0">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
           <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
             {product.tags?.map(tag => (
               <span key={tag} className="px-2 py-1 bg-white/90 backdrop-blur text-[10px] font-bold uppercase rounded-md shadow-sm">
                 {tag}
               </span>
             ))}
           </div>
        </div>
        
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto">
          <div className="flex justify-between items-start mb-2">
            <div className="text-xs font-bold text-secondary-600 uppercase tracking-widest">{product.brand}</div>
            
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                <button 
                  onClick={() => setPlvFormat('A5')}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${plvFormat === 'A5' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  A5
                </button>
                <button 
                  onClick={() => setPlvFormat('A4')}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${plvFormat === 'A4' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  A4
                </button>
                <div className="w-px h-4 bg-slate-200 mx-1"></div>
                <button 
                    onClick={handlePrintPLV}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-secondary-600 hover:text-secondary-800 transition-colors pr-1"
                    title="Imprimir Cartel Premium"
                >
                    <Printer className="w-3 h-3" /> Imprimir
                </button>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{product.name}</h2>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">{currentPrice.toFixed(2)}€</span>
            <span className="text-sm text-slate-400 line-through">PVP {product.rrp.toFixed(2)}€</span>
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Stock: {product.stock}</span>
          </div>

          <p className="text-slate-600 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center"><FileText className="w-3 h-3 mr-1"/> Modo de Uso</h4>
              <p className="text-xs text-slate-700">{product.usage}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center"><Info className="w-3 h-3 mr-1"/> Ingredientes Clave (INCI)</h4>
              <p className="text-xs text-slate-700 font-mono leading-relaxed">{product.ingredients}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-center gap-2">
               <Calendar className="w-4 h-4 text-slate-400" />
               <p className="text-xs text-slate-600"><span className="font-bold">Caducidad Mínima Garantizada:</span> +18 Meses (Lote 24K)</p>
            </div>
          </div>

          <div className="flex gap-4 border-t border-slate-100 pt-6 safe-area-pb">
            {product.stock > 0 ? (
                <>
                <input 
                type="number" 
                min="1" 
                value={qty} 
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 border border-slate-300 rounded-lg text-center font-bold focus:ring-2 focus:ring-secondary-500 py-3"
                />
                <button 
                onClick={handleAdd}
                className="flex-1 bg-secondary-600 text-white font-bold rounded-lg hover:bg-secondary-700 transition-colors shadow-lg shadow-secondary-200 py-3"
                >
                Añadir al Pedido
                </button>
                </>
            ) : (
                <button className="flex-1 bg-orange-100 text-orange-700 font-bold rounded-lg cursor-not-allowed py-3 opacity-50">
                    Producto Agotado
                </button>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
};

// --- PRODUCT ROW (LIST VIEW) ---
const ProductRow: React.FC<{ product: Product, showPrices: boolean }> = ({ product, showPrices }) => {
    const { addToCart, showToast, favorites, toggleFavorite, stockAlerts, toggleStockAlert } = useAppContext();
    const [qty, setQty] = useState(1);
    const hasStock = product.stock > 0;
    const isFav = favorites.includes(product.id);
    const isAlertSet = stockAlerts.includes(product.id);
    const currentPrice = calculateVolumePrice(product.basePrice, qty, product.tiers);
    const margin = Math.round(((product.rrp - currentPrice) / product.rrp) * 100);

    const handleAdd = () => {
        addToCart(product, qty);
        showToast(`Añadido: ${qty}x ${product.sku}`, 'success');
        setQty(1);
    };

    return (
        <tr className={`hover:bg-slate-50 border-b border-slate-100 last:border-0 group ${!hasStock ? 'opacity-70' : ''}`}>
            <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                    <img src={product.image} className="w-10 h-10 rounded object-cover border border-slate-200" alt={product.name} />
                    <div className="min-w-0">
                        <div className="text-[10px] text-secondary-600 font-bold uppercase">{product.brand}</div>
                        <div className="text-sm font-medium text-slate-900 truncate max-w-[200px] lg:max-w-xs">{product.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{product.sku}</div>
                    </div>
                </div>
            </td>
            <td className="px-4 py-3 text-center">
                {hasStock ? (
                   <div className="flex flex-col items-center">
                       <span className={`text-xs font-bold ${product.stock < 50 ? 'text-orange-600' : 'text-slate-600'}`}>{product.stock}</span>
                       <div className="w-12 h-1 bg-slate-200 rounded-full mt-1 overflow-hidden">
                           <div className={`h-full ${product.stock < 50 ? 'bg-orange-500' : 'bg-green-500'}`} style={{width: `${Math.min(100, (product.stock/500)*100)}%`}}></div>
                       </div>
                   </div>
                ) : (
                    <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">Agotado</span>
                )}
            </td>
            <td className="px-4 py-3 text-right">
                {showPrices ? (
                    <div className="flex flex-col items-end">
                        <div className="text-sm font-bold text-slate-900">{currentPrice.toFixed(2)}€</div>
                        <div className="text-[10px] text-slate-400 line-through">{product.rrp.toFixed(2)}€</div>
                    </div>
                ) : (
                     <div className="text-sm font-bold text-slate-500">PVP {product.rrp.toFixed(2)}€</div>
                )}
            </td>
            <td className="px-4 py-3 text-center hidden sm:table-cell">
                {showPrices && hasStock && (
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold ${margin > 40 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                        {margin}%
                    </span>
                )}
            </td>
            <td className="px-4 py-3">
                {hasStock ? (
                    <div className="flex items-center justify-end gap-2">
                         <input 
                            type="number" 
                            min="1" 
                            value={qty} 
                            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-12 sm:w-16 border-slate-300 rounded-lg text-center text-sm p-1.5 focus:ring-secondary-500"
                        />
                        <button onClick={handleAdd} className="p-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
                            <ShoppingCart className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <button 
                        onClick={() => toggleStockAlert(product.id)}
                        className={`w-full py-1.5 text-xs font-bold rounded border flex items-center justify-center gap-1 ${isAlertSet ? 'border-orange-200 bg-orange-50 text-orange-700' : 'border-slate-300 text-slate-500 hover:bg-slate-50'}`}
                    >
                        <Bell className="w-3 h-3" /> {isAlertSet ? 'Avisado' : 'Avisar'}
                    </button>
                )}
            </td>
            <td className="px-4 py-3 text-center hidden sm:table-cell">
                <button onClick={() => toggleFavorite(product.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
            </td>
        </tr>
    );
};

// --- PRODUCT CARD (GRID VIEW) ---
const ProductCard: React.FC<{ product: Product, onQuickView: (p: Product) => void, showPrices: boolean }> = ({ product, onQuickView, showPrices }) => {
  const { addToCart, showToast, favorites, toggleFavorite, stockAlerts, toggleStockAlert } = useAppContext();
  const [qty, setQty] = useState(1);
  const currentPrice = useMemo(() => calculateVolumePrice(product.basePrice, qty, product.tiers), [product.basePrice, qty, product.tiers]);
  const margin = Math.round(((product.rrp - currentPrice) / product.rrp) * 100);

  const isLocal = product.source === ProductSource.LOCAL_SPAIN;
  const isFav = favorites.includes(product.id);
  const isAlertSet = stockAlerts.includes(product.id);
  const hasStock = product.stock > 0;
  const isLowStock = product.stock > 0 && product.stock < 50;
  const isTopSeller = product.stock > 200 && isLocal;

  const handleAdd = () => {
    addToCart(product, qty);
    showToast(`Añadido: ${qty}x ${product.name}`, 'success');
    setQty(1);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col h-full group relative">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img src={product.image} alt={product.name} className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${!hasStock ? 'grayscale opacity-75' : ''}`} />
        
        {/* DYNAMIC BADGES */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
             {/* Source Badge */}
           {isLocal ? (
             <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide bg-white/95 text-green-700 backdrop-blur-sm shadow-sm border border-green-100">
               <Truck className="w-3 h-3 mr-1" />
               Stock ES
             </span>
           ) : (
             <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide bg-white/95 text-blue-700 backdrop-blur-sm shadow-sm border border-blue-100">
               <Package className="w-3 h-3 mr-1" />
               UE
             </span>
           )}
           
           {/* Status Badges */}
           {isTopSeller && (
               <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide bg-orange-500 text-white shadow-sm animate-pulse">
                   <Flame className="w-3 h-3 mr-1 fill-white" /> TOP
               </span>
           )}
           {isLowStock && (
               <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide bg-yellow-400 text-slate-900 shadow-sm">
                   <AlertTriangle className="w-3 h-3 mr-1" /> &lt;50 Uds
               </span>
           )}
        </div>

        {!hasStock && (
             <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                 <span className="bg-slate-900/80 backdrop-blur text-white px-3 py-1 rounded font-bold text-xs uppercase tracking-wide">Agotado</span>
             </div>
        )}
        
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200"> 
           <button 
             onClick={() => toggleFavorite(product.id)}
             className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white text-slate-500 hover:text-red-500 transition-colors"
           >
             <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
           </button>
           <button 
             onClick={() => onQuickView(product)}
             className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white text-slate-500 hover:text-secondary-600 transition-colors"
           >
             <Eye className="w-4 h-4" />
           </button>
        </div>

        {showPrices && (
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden lg:block">
                <span className="text-white text-xs font-medium">Descuento por volumen disponible</span>
            </div>
        )}
      </div>
      
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="mb-3">
          <span className="text-[10px] text-secondary-600 font-bold uppercase tracking-widest bg-secondary-50 px-2 py-0.5 rounded-sm">{product.brand}</span>
          <h3 className="text-sm font-semibold text-slate-900 h-10 overflow-hidden leading-snug mt-2 line-clamp-2">{product.name}</h3>
        </div>

        <div className="mt-auto space-y-4">
          <div className="flex items-end justify-between border-b border-slate-100 pb-3">
            <div className="flex flex-col">
               <span className="text-xs text-slate-400 line-through mb-0.5">{new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(product.rrp)} PVP</span>
               {showPrices ? (
                   <span className="text-xl font-bold text-slate-900 leading-none">{new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(currentPrice)}</span>
               ) : (
                   <span className="text-sm font-bold text-slate-400 italic">Precio oculto</span>
               )}
            </div>
            {showPrices && (
                <div className="text-right">
                    <span className="block text-[10px] text-slate-500 mb-0.5">Margen</span>
                    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-bold ${margin > 40 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                        {margin > 40 && <TrendingUp className="w-3 h-3 mr-1" />}
                        {margin}%
                    </span>
                </div>
            )}
          </div>

          {showPrices && (
            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs text-slate-600 space-y-1.5 shadow-inner">
                <div className="flex justify-between items-center">
                <span>1-{product.tiers[1].minQty - 1} uds:</span>
                <span className="font-medium text-slate-900">{product.basePrice.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center text-secondary-700 font-bold bg-secondary-50/50 px-1.5 py-0.5 -mx-1.5 rounded">
                <span>+{product.tiers[1].minQty} uds (-{product.tiers[1].discountPercent}%):</span>
                <span>{calculateVolumePrice(product.basePrice, product.tiers[1].minQty, product.tiers).toFixed(2)}€</span>
                </div>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            {hasStock ? (
                <>
                <div className="relative w-16 sm:w-20">
                    <input 
                        type="number" 
                        min="1" 
                        value={qty} 
                        onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full border border-slate-300 rounded-lg px-2 py-2 text-sm text-center font-medium focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 outline-none"
                    />
                </div>
                <button 
                onClick={handleAdd}
                className="flex-1 bg-slate-900 text-white text-sm font-bold py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors shadow-md hover:shadow-lg active:scale-95 transform duration-150 flex items-center justify-center gap-2"
                >
                <span>Añadir</span>
                <ShoppingCart className="w-4 h-4 hidden sm:block" />
                </button>
                </>
            ) : (
                <button 
                    onClick={() => toggleStockAlert(product.id)}
                    className={`flex-1 text-sm font-bold py-2 px-4 rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2 border ${isAlertSet ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'}`}
                >
                    {isAlertSet ? (
                        <>
                         <BellRing className="w-4 h-4" />
                         <span>Aviso Activado</span>
                        </>
                    ) : (
                        <>
                         <Bell className="w-4 h-4" />
                         <span>Avísame (Stock)</span>
                        </>
                    )}
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StickyCartBar = () => {
    const { cart, isCartOpen, setIsCartOpen } = useAppContext();
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cart.reduce((acc, item) => acc + (item.appliedPrice * item.quantity), 0);

    if (cart.length === 0 || isCartOpen) return null;

    return (
        <div className="fixed bottom-0 left-0 w-full bg-slate-900 text-white p-4 z-[90] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] flex items-center justify-between sm:justify-center gap-6 animate-slide-up safe-area-pb">
            <div className="flex items-center gap-4">
                <div className="bg-secondary-600 px-3 py-1 rounded-full text-xs font-bold shadow-sm animate-pulse">
                    {itemCount} productos
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                    <span className="text-slate-400 text-xs uppercase tracking-wide">Total:</span>
                    <span className="text-lg sm:text-xl font-bold">{subtotal.toFixed(2)}€</span>
                </div>
            </div>
            <button 
                onClick={() => setIsCartOpen(true)}
                className="bg-white text-slate-900 px-4 sm:px-6 py-2 rounded-lg font-bold text-sm hover:bg-secondary-50 transition-colors flex items-center gap-2 shadow-sm"
            >
                Ver Pedido <ChevronRight className="w-4 h-4" />
            </button>
        </div>
    );
};

const FilterSection = ({ title, items, selected, onToggle }: { title: string, items: string[], selected: string[], onToggle: (i: string) => void }) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
        <div className="border-b border-slate-100 py-4 last:border-0">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between w-full text-left mb-2 group">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    {title}
                </h3>
                {isOpen ? <ChevronUp className="w-3 h-3 text-slate-400 group-hover:text-slate-600" /> : <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-slate-600" />}
            </button>
            {isOpen && (
                <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                    {items.map(item => (
                        <label key={item} className="flex items-center gap-2.5 cursor-pointer group hover:bg-slate-50 p-1 rounded transition-colors">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors flex-shrink-0 ${selected.includes(item) ? 'bg-secondary-600 border-secondary-600' : 'border-slate-300 bg-white group-hover:border-secondary-400'}`}>
                                {selected.includes(item) && <CheckCircle className="w-3 h-3 text-white" />}
                            </div>
                            <input type="checkbox" className="hidden" checked={selected.includes(item)} onChange={() => onToggle(item)} />
                            <span className={`text-sm ${selected.includes(item) ? 'font-bold text-secondary-700' : 'text-slate-600'}`}>{item}</span>
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};

// Reusable Content for Sidebar & Mobile Drawer
const FilterContent = ({ 
  brandStats, 
  selectedBrands, 
  setSelectedBrands, 
  selectedCategories, 
  setSelectedCategories, 
  selectedConcerns, 
  setSelectedConcerns,
  toggleSelection,
  clearAll
}: any) => (
  <>
    <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-900 flex items-center gap-2">
            <Filter className="w-4 h-4" /> Filtros
        </h3>
        {(selectedBrands.length > 0 || selectedCategories.length > 0 || selectedConcerns.length > 0) && (
            <button onClick={clearAll} className="text-[10px] font-bold text-red-500 hover:underline">Limpiar</button>
        )}
    </div>
    
    <FilterSection 
        title="Marcas" 
        items={brandStats.map(([b]: any) => b)} 
        selected={selectedBrands} 
        onToggle={(b) => toggleSelection(b, selectedBrands, setSelectedBrands)} 
    />
    <FilterSection 
        title="Categoría" 
        items={CATEGORY_TAGS} 
        selected={selectedCategories} 
        onToggle={(c) => toggleSelection(c, selectedCategories, setSelectedCategories)} 
    />
    <FilterSection 
        title="Necesidad" 
        items={CONCERN_TAGS} 
        selected={selectedConcerns} 
        onToggle={(c) => toggleSelection(c, selectedConcerns, setSelectedConcerns)} 
    />

    <div className="mt-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border border-slate-200">
        <div className="flex items-center gap-2 mb-2 text-secondary-700">
            <Sparkles className="w-4 h-4" />
            <span className="font-bold text-sm">¿Buscas algo?</span>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
            Si no encuentras una marca, contacta con tu gestor. Importamos bajo pedido.
        </p>
    </div>
  </>
);

export const Catalog = () => {
  const { products, showToast, orders, user } = useAppContext();
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('RELEVANCE');
  const [viewMode, setViewMode] = useState<'GRID' | 'LIST'>('GRID');
  const [showPrices, setShowPrices] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [activeBanner, setActiveBanner] = useState(0);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Stats Logic
  const brandStats = useMemo(() => {
    const stats: {[key: string]: number} = {};
    products.forEach(p => { stats[p.brand] = (stats[p.brand] || 0) + 1; });
    return Object.entries(stats).sort((a, b) => b[1] - a[1]);
  }, [products]);

  // Habituals Logic
  const habitualProductIds = useMemo(() => {
    const ids = new Set<string>();
    orders.filter(o => o.customerId === user?.id).forEach(o => o.items.forEach(i => ids.add(i.id)));
    return Array.from(ids);
  }, [orders, user]);

  useEffect(() => {
    setCurrentPage(1);
    if (filter === 'HABITUALS') {
        setViewMode('LIST');
        showToast('Modo Reposición Inteligente activado', 'info');
    }
  }, [filter, searchTerm, itemsPerPage, sortBy, selectedBrands, selectedCategories, selectedConcerns]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveBanner(prev => (prev + 1) % PROMO_BANNERS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesFilter = filter === 'ALL' ? true : 
                          filter === 'LOCAL' ? p.source === ProductSource.LOCAL_SPAIN : 
                          filter === 'DROPSHIP' ? p.source === ProductSource.DROPSHIP_ROTTERDAM :
                          filter === 'HABITUALS' ? habitualProductIds.includes(p.id) : true;
    
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()) || p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
    
    // Tag Filters Logic
    const pTags = p.tags || [];
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.some(c => pTags.some(t => t.toLowerCase().includes(c.toLowerCase())));
    const matchesConcern = selectedConcerns.length === 0 || selectedConcerns.some(c => pTags.some(t => t.toLowerCase().includes(c.toLowerCase())));

    return matchesFilter && matchesSearch && matchesBrand && matchesCategory && matchesConcern;
  });

  const sortedProducts = useMemo(() => [...filteredProducts].sort((a, b) => {
    if (sortBy === 'PRICE_LOW') return a.basePrice - b.basePrice;
    if (sortBy === 'PRICE_HIGH') return b.basePrice - a.basePrice;
    if (sortBy === 'NAME') return a.name.localeCompare(b.name);
    return 0;
  }), [filteredProducts, sortBy]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = itemsPerPage === 999 ? sortedProducts : sortedProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = itemsPerPage === 999 ? 1 : Math.ceil(sortedProducts.length / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleSelection = (item: string, list: string[], setList: (l: string[]) => void) => {
      setList(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };
  
  const handleBannerClick = (brandName: string) => {
      setSelectedBrands([brandName]);
      setFilter('ALL');
      setSearchTerm('');
      setSelectedCategories([]);
      setSelectedConcerns([]);
      // Scroll to product grid
      const gridElement = document.getElementById('catalog-results');
      if(gridElement) gridElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`Filtrando catálogo por ${brandName}`, 'info');
  };

  const clearAllFilters = () => {
    setSelectedBrands([]); 
    setSelectedCategories([]); 
    setSelectedConcerns([]);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
        {selectedProduct && <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
        
        {/* MOBILE FILTER DRAWER */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)}></div>
            <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl p-5 overflow-y-auto transform transition-transform animate-slide-in-left">
              <div className="flex justify-end mb-2">
                 <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
                    <X className="w-5 h-5 text-slate-500" />
                 </button>
              </div>
              <FilterContent 
                brandStats={brandStats}
                selectedBrands={selectedBrands}
                setSelectedBrands={setSelectedBrands}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                selectedConcerns={selectedConcerns}
                setSelectedConcerns={setSelectedConcerns}
                toggleSelection={toggleSelection}
                clearAll={clearAllFilters}
              />
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="w-full mt-6 bg-secondary-600 text-white font-bold py-3 rounded-lg"
              >
                Ver {filteredProducts.length} Resultados
              </button>
            </div>
          </div>
        )}

        {/* HEADER SECTION */}
        <div className="bg-white border-b border-slate-200 shadow-sm sticky top-16 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex flex-col gap-4">
                    {/* Top Row: Search & Source Tabs */}
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                         <div className="w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
                            <nav className="flex space-x-2" aria-label="Tabs">
                            <button onClick={() => setFilter('ALL')} className={`px-4 py-2 rounded-full text-sm font-bold border transition-all whitespace-nowrap ${filter === 'ALL' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>Ver Todo</button>
                            <button onClick={() => setFilter('LOCAL')} className={`px-4 py-2 rounded-full text-sm font-bold border flex items-center gap-2 transition-all whitespace-nowrap ${filter === 'LOCAL' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-slate-600 border-slate-200 hover:border-green-200 hover:text-green-600'}`}><Truck className="w-4 h-4" /> Stock en 24h</button>
                            <button onClick={() => setFilter('DROPSHIP')} className={`px-4 py-2 rounded-full text-sm font-bold border flex items-center gap-2 transition-all whitespace-nowrap ${filter === 'DROPSHIP' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200 hover:text-blue-600'}`}><Package className="w-4 h-4" /> Catálogo Extendido</button>
                            <button onClick={() => setFilter('HABITUALS')} className={`px-4 py-2 rounded-full text-sm font-bold border flex items-center gap-2 transition-all whitespace-nowrap ${filter === 'HABITUALS' ? 'bg-secondary-600 text-white border-secondary-600 shadow-md ring-2 ring-secondary-100' : 'bg-white text-slate-600 border-slate-200 hover:border-secondary-200 hover:text-secondary-600'}`}><RotateCcw className="w-4 h-4" /> Mis Habituales</button>
                            </nav>
                        </div>
                        <div className="flex w-full lg:w-auto gap-2">
                             <button 
                                onClick={() => setShowMobileFilters(true)}
                                className="lg:hidden px-3 py-2 border border-slate-300 rounded-lg text-slate-600 bg-slate-50 hover:bg-slate-100 flex items-center gap-2"
                             >
                                <SlidersHorizontal className="w-5 h-5" />
                             </button>
                            <div className="relative w-full lg:w-80">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Buscar SKU, marca, ingrediente..."
                                    className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500 text-sm focus:bg-white transition-all"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bottom Row: View Options */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
                             <div className="flex items-center bg-slate-100 rounded-lg p-1 border border-slate-200 flex-shrink-0">
                                <button 
                                    onClick={() => setViewMode('GRID')}
                                    className={`p-1.5 rounded-md flex items-center gap-2 transition-all ${viewMode === 'GRID' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <LayoutGrid className="w-4 h-4" /> <span className="text-xs hidden sm:inline">Grid</span>
                                </button>
                                <button 
                                    onClick={() => setViewMode('LIST')}
                                    className={`p-1.5 rounded-md flex items-center gap-2 transition-all ${viewMode === 'LIST' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    <ListIcon className="w-4 h-4" /> <span className="text-xs hidden sm:inline">Lista</span>
                                </button>
                             </div>

                             <div className="h-6 w-px bg-slate-200 flex-shrink-0"></div>

                             <button 
                                onClick={() => setShowPrices(!showPrices)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors whitespace-nowrap flex-shrink-0 ${showPrices ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50' : 'bg-purple-100 border-purple-200 text-purple-700'}`}
                            >
                                {showPrices ? <Monitor className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                                {showPrices ? 'Modo Gestión' : 'Modo Mostrador (PVP)'}
                            </button>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                             <div className="flex items-center gap-2 w-full sm:w-auto">
                                <span className="text-xs text-slate-500 whitespace-nowrap hidden sm:inline">Ordenar:</span>
                                <select 
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="block w-full sm:w-auto py-1.5 pl-3 pr-8 text-xs font-medium border-gray-300 focus:outline-none focus:ring-0 focus:border-secondary-500 rounded-md bg-white"
                                >
                                    <option value="RELEVANCE">Relevancia</option>
                                    <option value="PRICE_LOW">Precio: Menor a Mayor</option>
                                    <option value="PRICE_HIGH">Precio: Mayor a Menor</option>
                                    <option value="NAME">Nombre: A-Z</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
                
                {/* ADVANCED SIDEBAR FILTERS (Desktop) */}
                <div className="hidden lg:block w-64 flex-shrink-0 bg-white rounded-xl border border-slate-200 p-5 sticky top-52 shadow-sm max-h-[80vh] overflow-y-auto custom-scrollbar">
                    <FilterContent 
                        brandStats={brandStats}
                        selectedBrands={selectedBrands}
                        setSelectedBrands={setSelectedBrands}
                        selectedCategories={selectedCategories}
                        setSelectedCategories={setSelectedCategories}
                        selectedConcerns={selectedConcerns}
                        setSelectedConcerns={setSelectedConcerns}
                        toggleSelection={toggleSelection}
                        clearAll={clearAllFilters}
                    />
                </div>

                {/* MAIN CONTENT */}
                <div className="flex-1 w-full min-w-0">
                    
                    {/* TRADE MARKETING BANNER (Hide if Habituals selected to focus on utility) */}
                    {filter !== 'HABITUALS' && (
                        <div className="relative w-full h-48 sm:h-64 rounded-2xl overflow-hidden mb-6 shadow-md group border border-slate-100 cursor-pointer" onClick={() => handleBannerClick(PROMO_BANNERS[activeBanner].filterBrand)}>
                            {PROMO_BANNERS.map((banner, index) => (
                                <div 
                                    key={banner.id}
                                    className={`absolute inset-0 transition-opacity duration-1000 ${index === activeBanner ? 'opacity-100' : 'opacity-0'} ${banner.color}`}
                                >
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-2/3 h-full p-8 sm:p-12 flex flex-col justify-center z-10">
                                            <div className="inline-flex items-center gap-2 mb-2">
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${banner.textColor === 'text-white' ? 'bg-white/20 text-white' : 'bg-slate-900/10 text-slate-900'}`}>
                                                    Destacado
                                                </span>
                                                <span className={`text-sm font-bold ${banner.textColor} opacity-80`}>{banner.brand}</span>
                                            </div>
                                            <h2 className={`text-2xl sm:text-4xl font-extrabold mb-4 leading-tight ${banner.textColor}`}>
                                                {banner.title}
                                            </h2>
                                            <p className={`text-sm sm:text-base font-medium mb-6 max-w-md ${banner.textColor} opacity-90`}>
                                                {banner.subtitle}
                                            </p>
                                            <button className={`w-fit px-6 py-2 rounded-lg font-bold text-sm transition-transform hover:-translate-y-1 ${banner.textColor === 'text-white' ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                                                Ver Oferta
                                            </button>
                                        </div>
                                        <div className="absolute right-0 top-0 h-full w-2/3 bg-gradient-to-l from-transparent via-transparent to-current opacity-20 transform skew-x-12 translate-x-12"></div>
                                        <img 
                                            src={banner.image} 
                                            className="absolute right-0 top-0 h-full w-1/2 object-cover object-center" 
                                            alt={banner.title} 
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-r ${banner.color.includes('slate') ? 'from-slate-900 via-slate-900/80 to-transparent' : 'from-[#eadfd3] via-[#eadfd3]/90 to-transparent'}`}></div>
                                    </div>
                                </div>
                            ))}
                             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
                                {PROMO_BANNERS.map((_, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={(e) => { e.stopPropagation(); setActiveBanner(idx); }}
                                        className={`w-2 h-2 rounded-full transition-all ${idx === activeBanner ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'}`}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <div id="catalog-results">
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-24 bg-white rounded-xl border border-slate-200 border-dashed">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-50 mb-6">
                                {filter === 'HABITUALS' ? (
                                    <History className="h-10 w-10 text-slate-300" />
                                ) : (
                                    <Search className="h-10 w-10 text-slate-300" />
                                )}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">{filter === 'HABITUALS' ? 'Aún no tienes productos habituales' : 'No se encontraron productos'}</h3>
                            <p className="text-slate-500 mt-2 max-w-sm mx-auto">
                                {filter === 'HABITUALS' 
                                    ? 'Realiza tu primer pedido para que aparezcan aquí tus productos frecuentes y agilizar la reposición.' 
                                    : 'Prueba a ajustar los filtros o el término de búsqueda.'}
                            </p>
                            <button onClick={() => {setSearchTerm(''); setFilter('ALL'); setSelectedBrands([]); setSelectedCategories([]); setSelectedConcerns([]);}} className="mt-6 text-secondary-600 font-medium hover:text-secondary-800 hover:underline">
                                Ver todo el catálogo
                            </button>
                        </div>
                    ) : (
                        <>
                            {viewMode === 'GRID' ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                                    {currentItems.map(product => (
                                        <ProductCard key={product.id} product={product} onQuickView={setSelectedProduct} showPrices={showPrices} />
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[600px]">
                                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase border-b border-slate-200">
                                                <tr>
                                                    <th className="px-4 py-3 font-semibold">Producto</th>
                                                    <th className="px-4 py-3 font-semibold text-center w-24">Stock</th>
                                                    <th className="px-4 py-3 font-semibold text-right w-32">Precio</th>
                                                    {showPrices && <th className="px-4 py-3 font-semibold text-center w-20 hidden sm:table-cell">Margen</th>}
                                                    <th className="px-4 py-3 font-semibold text-right w-32">Acción</th>
                                                    <th className="px-4 py-3 w-10 hidden sm:table-cell"></th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100">
                                                {currentItems.map(product => (
                                                    <ProductRow key={product.id} product={product} showPrices={showPrices} />
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {itemsPerPage !== 999 && totalPages > 1 && (
                                <div className="mt-12 flex items-center justify-center border-t border-slate-200 pt-8 pb-12">
                                    <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                                        <button
                                            onClick={() => handlePageChange(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            <ChevronLeft className="h-5 w-5" />
                                        </button>
                                        <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-gray-300">
                                            Página {currentPage} de {totalPages}
                                        </span>
                                        <button
                                            onClick={() => handlePageChange(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            <ChevronRight className="h-5 w-5" />
                                        </button>
                                    </nav>
                                </div>
                            )}
                        </>
                    )}
                    </div>
                </div>
            </div>
        </div>
        <StickyCartBar />
    </div>
  );
};

const OrderStepper = ({ status }: { status: Order['status'] }) => {
  const steps = [
    { id: 'PENDING', label: 'Recibido' },
    { id: 'PROCESSING', label: 'Preparando' },
    { id: 'SHIPPED', label: 'Enviado' },
    { id: 'DELIVERED', label: 'Entregado' }
  ];

  const getCurrentStepIndex = () => steps.findIndex(s => s.id === status);
  const currentIndex = getCurrentStepIndex();

  return (
    <div className="w-full py-4 overflow-x-auto">
      <div className="flex items-center justify-between relative min-w-[300px]">
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-100 -z-0"></div>
        <div 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-green-500 transition-all duration-500 -z-0" 
            style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        ></div>
        
        {steps.map((step, idx) => {
          const isCompleted = idx <= currentIndex;
          const isCurrent = idx === currentIndex;
          
          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center group">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                isCompleted 
                  ? 'bg-green-500 border-green-500 text-white shadow-md' 
                  : 'bg-white border-slate-300 text-slate-300'
              }`}>
                {isCompleted ? <CheckCircle className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-slate-300" />}
              </div>
              <span className={`text-[10px] font-bold uppercase mt-2 transition-colors ${
                isCurrent ? 'text-green-700' : isCompleted ? 'text-slate-700' : 'text-slate-400'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Orders = () => {
  const { orders, reorder } = useAppContext();
  const [rmaOrder, setRmaOrder] = useState<Order | null>(null);
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {rmaOrder && <RMAModal order={rmaOrder} onClose={() => setRmaOrder(null)} />}
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Mis Pedidos</h1>
      
      {orders.length === 0 ? (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900">No tienes pedidos recientes</h3>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-[120px]">
                   <p className="text-sm text-slate-500 font-bold">PEDIDO REALIZADO</p>
                   <p className="text-sm text-slate-900">{new Date(order.date).toLocaleDateString()}</p>
                </div>
                <div className="min-w-[100px]">
                   <p className="text-sm text-slate-500 font-bold">TOTAL</p>
                   <p className="text-sm text-slate-900">{(order.total * 1.21).toFixed(2)}€</p>
                </div>
                <div className="min-w-[100px]">
                   <p className="text-sm text-slate-500 font-bold">PEDIDO #</p>
                   <p className="text-sm text-slate-900">{order.id}</p>
                </div>
                <div className="ml-auto flex gap-2">
                    <button onClick={() => setRmaOrder(order)} className="text-slate-500 font-medium text-xs hover:text-red-600 bg-white px-3 py-1.5 rounded border border-slate-200 shadow-sm flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> Incidencia
                    </button>
                    <button onClick={() => reorder(order.id)} className="text-secondary-600 font-bold text-sm hover:underline bg-white px-3 py-1 rounded border border-slate-200 shadow-sm sm:border-none sm:shadow-none sm:bg-transparent">
                        Volver a pedir
                    </button>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-8">
                     <h4 className="font-bold text-sm mb-4">Estado del Pedido</h4>
                     <OrderStepper status={order.status} />
                     {order.trackingNumber && (
                        <div className="mt-4 p-3 bg-slate-50 rounded border border-slate-100 inline-block">
                             <span className="text-xs text-slate-500">Tracking:</span>
                             <span className="font-mono font-bold text-sm ml-2 break-all">{order.trackingNumber}</span>
                        </div>
                     )}
                </div>

                <div className="border-t border-slate-100 pt-4">
                    <h4 className="font-bold text-sm mb-3">Detalle de Productos</h4>
                    <ul className="divide-y divide-slate-100">
                        {order.items.map((item, idx) => (
                            <li key={idx} className="py-2 flex justify-between items-center text-sm">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-slate-100 rounded mr-3 overflow-hidden flex-shrink-0">
                                        <img src={item.image} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <span className="font-bold mr-2">{item.quantity}x</span>
                                        <span className="text-slate-600 line-clamp-1">{item.name}</span>
                                    </div>
                                </div>
                                <span className="font-medium whitespace-nowrap ml-2">{(item.appliedPrice * item.quantity).toFixed(2)}€</span>
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const Quotes = () => {
    const { quotes, restoreQuote, deleteQuote, user } = useAppContext();
    const navigate = useNavigate();

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Presupuestos Guardados</h1>
            
            {quotes.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                    <FileArchive className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-900">No hay presupuestos guardados</h3>
                    <p className="text-slate-500 mt-2">Puedes guardar tu carrito como presupuesto para finalizar la compra más tarde.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quotes.map(quote => (
                        <div key={quote.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900">{quote.name}</h3>
                                    <p className="text-xs text-slate-500 font-mono">Ref: {quote.id}</p>
                                    <p className="text-xs text-slate-500">{new Date(quote.date).toLocaleDateString()}</p>
                                </div>
                                <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                                    <FileText className="w-6 h-6" />
                                </div>
                            </div>
                            
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">Items:</span>
                                    <span className="font-bold">{quote.items.reduce((acc, i) => acc + i.quantity, 0)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">Total (aprox):</span>
                                    <span className="font-bold text-slate-900">{(quote.total * 1.21).toFixed(2)}€</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button 
                                    onClick={() => { restoreQuote(quote.id); navigate('/cart'); }}
                                    className="flex-1 bg-secondary-600 text-white text-sm font-bold py-2 rounded-lg hover:bg-secondary-700 flex items-center justify-center gap-2"
                                >
                                    <RotateCcw className="w-4 h-4" /> Recuperar
                                </button>
                                <button 
                                    onClick={() => generateProformaPDF(quote.items, user, quote.total * 1.21, quote.id)}
                                    className="px-3 py-2 border border-slate-200 rounded-lg text-slate-500 hover:text-secondary-600 hover:bg-slate-50"
                                    title="Descargar PDF"
                                >
                                    <Download className="w-4 h-4" />
                                </button>
                                <button 
                                    onClick={() => deleteQuote(quote.id)}
                                    className="px-3 py-2 border border-slate-200 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export const Cart = () => {
  const { cart, updateQuantity, removeFromCart, placeOrder, activeCoupon, applyCoupon, removeCoupon, saveQuote, user } = useAppContext();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + (item.appliedPrice * item.quantity), 0);
  const discountAmount = activeCoupon 
    ? (activeCoupon.type === 'PERCENTAGE' ? subtotal * (activeCoupon.value / 100) : activeCoupon.value)
    : 0;
  const taxes = (subtotal - discountAmount) * 0.21;
  const total = Math.max(0, subtotal - discountAmount + taxes);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
        <div className="bg-slate-100 p-6 rounded-full mb-6">
          <ShoppingCart className="w-12 h-12 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Tu cesta está vacía</h2>
        <p className="text-slate-500 mb-8 max-w-md">Parece que aún no has añadido productos a tu pedido. Explora nuestro catálogo para encontrar las mejores marcas.</p>
        <button onClick={() => navigate('/catalog')} className="bg-secondary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-secondary-700 transition-colors shadow-lg">
          Ir al Catálogo
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Finalizar Pedido</h1>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <ul className="divide-y divide-slate-200">
            {cart.map((item) => {
              const nextTier = item.tiers.sort((a,b) => a.minQty - b.minQty).find(t => t.minQty > item.quantity);
              
              return (
              <li key={item.id} className="py-6 flex flex-col sm:flex-row gap-6">
                <div className="w-24 h-24 flex-shrink-0 border border-slate-200 rounded-md overflow-hidden mx-auto sm:mx-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">{item.name}</h3>
                      <p className="text-lg font-bold text-slate-900 whitespace-nowrap ml-4">{(item.appliedPrice * item.quantity).toFixed(2)}€</p>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{item.brand} | SKU: {item.sku}</p>
                    <p className="text-xs text-green-600 mt-1 font-medium">Precio unidad: {item.appliedPrice.toFixed(2)}€</p>
                    
                    {nextTier && (
                      <div className="mt-3 bg-secondary-50 border border-secondary-100 p-2 rounded-lg text-xs flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-secondary-600" />
                        <span className="text-slate-700">
                          Añade <span className="font-bold text-secondary-700">{nextTier.minQty - item.quantity} unidades más</span> para obtener un <span className="font-bold">{nextTier.discountPercent}% de descuento</span>.
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <div className="flex items-center border rounded-lg bg-white">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-slate-50 text-slate-600 w-8 h-8 flex items-center justify-center">-</button>
                      <input 
                        type="number" 
                        min="1" 
                        value={item.quantity} 
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                        className="w-12 text-center border-x py-1 text-sm font-bold focus:outline-none"
                      />
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-slate-50 text-slate-600 w-8 h-8 flex items-center justify-center">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-500 font-medium hover:text-red-700 flex items-center">
                      <Trash2 className="w-4 h-4 mr-1" /> Eliminar
                    </button>
                  </div>
                </div>
              </li>
            )})}
          </ul>
        </div>
        <div className="lg:w-96">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Resumen del Pedido</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-bold text-slate-900">{subtotal.toFixed(2)}€</span>
              </div>
              
              {activeCoupon && (
                <div className="flex justify-between text-sm text-green-600 bg-green-50 p-2 rounded">
                  <span className="flex items-center"><Tag className="w-4 h-4 mr-1"/> Cupón ({activeCoupon.code})</span>
                  <span className="font-bold">-{discountAmount.toFixed(2)}€</span>
                </div>
              )}

              <div className="flex justify-between text-sm">
                <span className="text-slate-600">IVA (21%)</span>
                <span className="font-bold text-slate-900">{taxes.toFixed(2)}€</span>
              </div>

              <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Total</span>
                <span className="text-2xl font-extrabold text-slate-900">{total.toFixed(2)}€</span>
              </div>
            </div>

            <div className="mb-6">
              {!activeCoupon ? (
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Código de descuento"
                    className="flex-1 rounded-lg border-slate-300 text-sm focus:ring-secondary-500 focus:border-secondary-500"
                  />
                  <button onClick={() => applyCoupon(couponCode)} className="bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-sm font-bold hover:bg-slate-300">
                    Aplicar
                  </button>
                </div>
              ) : (
                <button onClick={removeCoupon} className="w-full text-center text-xs text-red-500 hover:underline">
                  Eliminar cupón
                </button>
              )}
            </div>

            <button onClick={placeOrder} className="w-full bg-secondary-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary-700 transition-transform hover:-translate-y-1 shadow-lg shadow-secondary-200 mb-3">
              Confirmar Pedido
            </button>
            <div className="grid grid-cols-2 gap-2 mb-3">
                <button 
                    onClick={() => {
                        const name = prompt("Nombre para el presupuesto:", `Presupuesto ${new Date().toLocaleDateString()}`);
                        if (name) saveQuote(name);
                    }}
                    className="bg-white text-slate-700 border border-slate-300 py-2.5 rounded-lg font-bold text-xs hover:bg-slate-50 flex items-center justify-center gap-1"
                >
                    <Save className="w-3 h-3" /> Guardar
                </button>
                 <button 
                    onClick={() => generateProformaPDF(cart, user, total)}
                    className="bg-white text-slate-700 border border-slate-300 py-2.5 rounded-lg font-bold text-xs hover:bg-slate-50 flex items-center justify-center gap-1"
                >
                    <Download className="w-3 h-3" /> Proforma
                </button>
            </div>
            
            <p className="text-xs text-center text-slate-400 mt-4 flex items-center justify-center">
              <ShieldCheck className="w-3 h-3 mr-1" /> Pago seguro mediante transferencia o recibo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const QuickOrder = () => {
  const { products, addToCart, showToast } = useAppContext();
  const [inputLines, setInputLines] = useState<Array<{sku: string, qty: number}>>([{ sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }]);

  const handleLineChange = (index: number, field: 'sku' | 'qty', value: string | number) => {
      const newLines = [...inputLines];
      // @ts-ignore
      newLines[index][field] = value;
      setInputLines(newLines);
  };

  const addRows = () => {
      setInputLines(prev => [...prev, { sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }]);
  };

  const handleSubmit = () => {
      let addedCount = 0;
      let notFoundCount = 0;

      inputLines.forEach(line => {
          if(!line.sku.trim()) return;
          const product = products.find(p => p.sku.toLowerCase() === line.sku.toLowerCase().trim());
          
          if(product) {
              if(product.stock > 0) {
                  addToCart(product, Number(line.qty));
                  addedCount++;
              } else {
                  showToast(`Producto ${line.sku} sin stock`, 'error');
              }
          } else {
              notFoundCount++;
          }
      });

      if(addedCount > 0) {
          showToast(`${addedCount} productos añadidos al carrito`, 'success');
          setInputLines([{ sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }, { sku: '', qty: 1 }]);
      }
      
      if(notFoundCount > 0) {
          showToast(`${notFoundCount} referencias no encontradas`, 'error');
      }
  };

  return (
      <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Pedido Rápido</h1>
          <p className="text-slate-500 mb-8">Introduce las referencias (SKU) y cantidades para añadir directamente al carrito.</p>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 grid grid-cols-12 gap-4 text-xs font-bold text-slate-500 uppercase">
                  <div className="col-span-8">Referencia (SKU)</div>
                  <div className="col-span-4">Cantidad</div>
              </div>
              <div className="p-6 space-y-4">
                  {inputLines.map((line, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-4">
                          <div className="col-span-8">
                              <input 
                                  type="text" 
                                  placeholder="SKU..." 
                                  className="w-full border-slate-300 rounded-md focus:ring-secondary-500 focus:border-secondary-500"
                                  value={line.sku}
                                  onChange={(e) => handleLineChange(idx, 'sku', e.target.value)}
                              />
                          </div>
                          <div className="col-span-4">
                              <input 
                                  type="number" 
                                  min="1"
                                  className="w-full border-slate-300 rounded-md focus:ring-secondary-500 focus:border-secondary-500"
                                  value={line.qty}
                                  onChange={(e) => handleLineChange(idx, 'qty', parseInt(e.target.value))}
                              />
                          </div>
                      </div>
                  ))}
              </div>
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between">
                  <button onClick={addRows} className="text-secondary-600 font-bold text-sm hover:underline">+ Añadir más filas</button>
                  <button onClick={handleSubmit} className="bg-secondary-600 text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-secondary-700">
                      Añadir al Pedido
                  </button>
              </div>
          </div>
      </div>
  );
};

export const ResourcesHub = () => {
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    const handleDownload = (id: string, title: string, type: string, category: string) => {
        // 1. Open window immediately (synchronously) to bypass popup blockers
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            alert("El navegador bloqueó la ventana emergente. Por favor, permítela para descargar el documento.");
            return;
        }

        setDownloadingId(id);
        
        // 2. Write Loading State
        printWindow.document.write(`
            <html>
                <head><title>Generando...</title></head>
                <body style="display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-family:sans-serif;background:#f8fafc;">
                    <div style="text-align:center">
                        <div style="display:inline-block;width:40px;height:40px;border:4px solid #e2e8f0;border-top-color:#db2777;border-radius:50%;animation:spin 1s linear infinite;"></div>
                        <h2 style="color:#1e293b;margin-top:20px;">Generando documento...</h2>
                        <style>@keyframes spin{to{transform:rotate(360deg)}}</style>
                    </div>
                </body>
            </html>
        `);

        // 3. Simulate delay and replace content
        setTimeout(() => {
            const finalHtml = getSimulatedDocContent(title, category);
            printWindow.document.open();
            printWindow.document.write(finalHtml);
            printWindow.document.close();
            setDownloadingId(null);
        }, 1500);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Recursos</h1>
            <p className="text-slate-500 mb-8">Material de marketing, formación y certificados para tu farmacia.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_RESOURCES.map(resource => (
                    <div key={resource.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-lg ${
                                resource.type === 'PDF' ? 'bg-red-50 text-red-500' :
                                resource.type === 'IMAGE' ? 'bg-purple-50 text-purple-500' :
                                'bg-blue-50 text-blue-500'
                            }`}>
                                {resource.type === 'PDF' && <File className="w-6 h-6" />}
                                {resource.type === 'IMAGE' && <ImageIcon className="w-6 h-6" />}
                                {resource.type === 'VIDEO' && <Video className="w-6 h-6" />}
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded">
                                {resource.category}
                            </span>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2 group-hover:text-secondary-600 transition-colors">{resource.title}</h3>
                        <p className="text-xs text-slate-400 mb-6">{resource.size} • {resource.type}</p>
                        
                        <button 
                            onClick={() => handleDownload(resource.id, resource.title, resource.type, resource.category)}
                            disabled={downloadingId === resource.id}
                            className={`w-full py-2 border rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                                downloadingId === resource.id 
                                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-wait' 
                                    : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                        >
                            {downloadingId === resource.id ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" /> Generando...
                                </>
                            ) : (
                                <>
                                    <Download className="w-4 h-4" /> Descargar
                                </>
                            )}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const Financials = () => {
    const { invoices, user } = useAppContext();

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Facturación</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
                     <div className="relative z-10">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Crédito Disponible</p>
                        <h2 className="text-3xl font-extrabold">{((user?.creditLimit || 0) - (user?.creditUsed || 0)).toFixed(2)}€</h2>
                        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-4">
                            <div className="bg-secondary-500 h-1.5 rounded-full" style={{ width: `${((user?.creditUsed || 0) / (user?.creditLimit || 1)) * 100}%` }}></div>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 text-right">Límite: {user?.creditLimit}€</p>
                     </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Facturas Pendientes</p>
                    <h2 className="text-3xl font-extrabold text-slate-900">
                        {invoices.filter(i => i.status === 'PENDING').reduce((acc, curr) => acc + curr.amount, 0).toFixed(2)}€
                    </h2>
                    <p className="text-xs text-orange-500 mt-2 font-bold flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> {invoices.filter(i => i.status === 'PENDING').length} facturas por vencer
                    </p>
                </div>
                 <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
                     <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
                        <CreditCard className="w-5 h-5" /> Configurar Método de Pago
                     </button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-6 border-b border-slate-200">
                    <h3 className="font-bold text-lg text-slate-900">Histórico de Facturas</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-3">Número</th>
                                <th className="px-6 py-3">Fecha</th>
                                <th className="px-6 py-3">Pedido</th>
                                <th className="px-6 py-3 text-right">Importe</th>
                                <th className="px-6 py-3 text-center">Estado</th>
                                <th className="px-6 py-3 text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {invoices.map(invoice => (
                                <tr key={invoice.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-mono font-bold text-slate-700">{invoice.id}</td>
                                    <td className="px-6 py-4 text-slate-600">{new Date(invoice.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-slate-600">{invoice.orderId}</td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-900">{invoice.amount.toFixed(2)}€</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-flex px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                            invoice.status === 'PAID' ? 'bg-green-100 text-green-700' :
                                            invoice.status === 'OVERDUE' ? 'bg-red-100 text-red-700' :
                                            'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {invoice.status === 'PAID' ? 'Pagado' : invoice.status === 'PENDING' ? 'Pendiente' : 'Vencido'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-secondary-600 hover:text-secondary-800 font-bold text-xs flex items-center justify-end gap-1 ml-auto">
                                            <Download className="w-4 h-4" /> PDF
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
