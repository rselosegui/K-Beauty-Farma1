
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppContext, Toast } from './AppContext';
import { ShoppingBag, ShoppingCart, Menu, X, LogOut, Lock, Users, Zap, Globe, ShieldCheck, Package, CheckCircle, AlertCircle, Info, ArrowRight, Building2, Phone, FileBadge } from 'lucide-react';

export const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const ToastContainer = () => {
  const { toasts, removeToast } = useAppContext();
  return (
    <div className="fixed bottom-4 right-4 z-[110] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div 
          key={toast.id}
          className={`flex items-center p-4 rounded-lg shadow-lg border-l-4 min-w-[300px] transition-all transform translate-y-0 opacity-100 pointer-events-auto ${
            toast.type === 'success' ? 'bg-white border-green-500 text-slate-800' :
            toast.type === 'error' ? 'bg-white border-red-500 text-slate-800' :
            'bg-white border-blue-500 text-slate-800'
          }`}
        >
          {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-green-500 mr-3" />}
          {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-500 mr-3" />}
          {toast.type === 'info' && <Info className="w-5 h-5 text-blue-500 mr-3" />}
          <span className="text-sm font-medium">{toast.message}</span>
          <button onClick={() => removeToast(toast.id)} className="ml-auto text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart } = useAppContext();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.appliedPrice * item.quantity), 0);

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      ></div>
      
      <div className="relative w-full sm:max-w-md bg-white shadow-2xl h-full flex flex-col transform transition-transform duration-300 ease-in-out">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h2 className="text-lg font-bold text-slate-900 flex items-center">
            <ShoppingBag className="w-5 h-5 mr-2 text-secondary-600" />
            Tu Cesta ({cart.reduce((a, c) => a + c.quantity, 0)})
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">El carrito está vacío</p>
              <button onClick={() => setIsCartOpen(false)} className="text-secondary-600 font-bold hover:underline">
                Seguir comprando
              </button>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map(item => (
                <li key={item.id} className="flex gap-4">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-slate-200">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-slate-900">
                        <h3 className="line-clamp-2 text-sm leading-snug">{item.name}</h3>
                        <p className="ml-4">{(item.appliedPrice * item.quantity).toFixed(2)}€</p>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{item.brand}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border rounded">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2 py-1 hover:bg-slate-100">-</button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 hover:bg-slate-100">+</button>
                      </div>
                      <button type="button" onClick={() => removeFromCart(item.id)} className="font-medium text-red-500 hover:text-red-600 text-xs">
                        Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-slate-100 p-6 bg-slate-50 safe-area-pb">
            <div className="flex justify-between text-base font-medium text-slate-900 mb-4">
              <p>Subtotal</p>
              <p>{subtotal.toFixed(2)}€</p>
            </div>
            <p className="mt-0.5 text-xs text-slate-500 mb-6">Impuestos y envío calculados en el checkout.</p>
            <button
              onClick={() => { setIsCartOpen(false); navigate('/cart'); }}
              className="flex items-center justify-center rounded-lg border border-transparent bg-secondary-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-secondary-700 w-full active:bg-secondary-800"
            >
              Finalizar Compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const Navbar = () => {
  const { user, logout, cart, setIsCartOpen } = useAppContext();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (!user) return null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate(user.role === 'ADMIN' ? '/admin' : '/catalog')}>
              <div className="h-9 w-9 bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-lg flex items-center justify-center mr-2 shadow-sm">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-bold text-slate-900 text-lg leading-tight tracking-tight">K-Beauty Farma</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">Wholesale Distribution</span>
              </div>
            </div>
            
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              {user.role === 'PHARMACY' && (
                <>
                  <button onClick={() => navigate('/catalog')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/catalog') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Catálogo
                  </button>
                  <button onClick={() => navigate('/quick-order')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/quick-order') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Pedido Rápido
                  </button>
                  <button onClick={() => navigate('/orders')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/orders') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Mis Pedidos
                  </button>
                   <button onClick={() => navigate('/quotes')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/quotes') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Presupuestos
                  </button>
                   <button onClick={() => navigate('/financials')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/financials') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Facturación
                  </button>
                  <button onClick={() => navigate('/resources')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/resources') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Recursos
                  </button>
                </>
              )}
               {user.role === 'ADMIN' && (
                <>
                  <button onClick={() => navigate('/admin')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/admin') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Dashboard
                  </button>
                  <button onClick={() => navigate('/admin/orders')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/admin/orders') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Pedidos
                  </button>
                  <button onClick={() => navigate('/admin/inventory')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/admin/inventory') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Inventario
                  </button>
                   <button onClick={() => navigate('/admin/customers')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/admin/customers') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Clientes
                  </button>
                  <button onClick={() => navigate('/admin/promotions')} className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all ${isActive('/admin/promotions') ? 'border-secondary-500 text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
                    Promociones
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user.role === 'PHARMACY' && (
              <button onClick={() => setIsCartOpen(true)} className="relative group p-2 hover:bg-slate-50 rounded-full transition-colors">
                <ShoppingCart className="h-6 w-6 text-slate-600 group-hover:text-secondary-600 transition-colors" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-secondary-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm border border-white">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                )}
              </button>
            )}
            
            <div className="hidden sm:flex items-center border-l pl-4 border-slate-200">
              <div className="text-right mr-3">
                <p className="text-sm font-semibold text-slate-900">{user.companyName}</p>
                <p className="text-xs text-slate-500">{user.role === 'ADMIN' ? 'Administrador' : user.licenseNumber}</p>
              </div>
              <button onClick={logout} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all" title="Cerrar Sesión">
                <LogOut className="h-5 w-5" />
              </button>
            </div>
             <div className="-mr-2 flex items-center sm:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 absolute w-full left-0 top-16 z-40 shadow-lg">
          <div className="pt-2 pb-3 space-y-1 px-4">
            {user.role === 'PHARMACY' && (
              <>
                <button onClick={() => { navigate('/catalog'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/catalog') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Catálogo
                </button>
                <button onClick={() => { navigate('/quick-order'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/quick-order') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Pedido Rápido
                </button>
                <button onClick={() => { navigate('/orders'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/orders') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Mis Pedidos
                </button>
                <button onClick={() => { navigate('/quotes'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/quotes') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Presupuestos
                </button>
                <button onClick={() => { navigate('/financials'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/financials') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Facturación
                </button>
                 <button onClick={() => { navigate('/resources'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/resources') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Recursos
                </button>
              </>
            )}
            {user.role === 'ADMIN' && (
              <>
                 <button onClick={() => { navigate('/admin'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/admin') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Dashboard
                </button>
                <button onClick={() => { navigate('/admin/orders'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/admin/orders') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Pedidos
                </button>
                <button onClick={() => { navigate('/admin/inventory'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/admin/inventory') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Inventario
                </button>
                 <button onClick={() => { navigate('/admin/customers'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/admin/customers') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Clientes
                </button>
                <button onClick={() => { navigate('/admin/promotions'); setIsMenuOpen(false); }} className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${isActive('/admin/promotions') ? 'bg-secondary-50 text-secondary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
                  Promociones
                </button>
              </>
            )}
          </div>
          <div className="pt-4 pb-4 border-t border-slate-200 px-4">
            <div className="flex items-center px-3 mb-4">
               <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                  {user.companyName.charAt(0)}
               </div>
               <div className="ml-3">
                <div className="text-base font-medium text-gray-800">{user.companyName}</div>
                <div className="text-sm font-medium text-gray-500">{user.email}</div>
              </div>
            </div>
             <button onClick={logout} className="w-full text-center py-3 bg-slate-100 rounded-lg text-slate-600 font-bold hover:bg-red-50 hover:text-red-600">
               Cerrar Sesión
             </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const LeadCaptureModal = ({ onClose }: { onClose: () => void }) => {
    const { showToast } = useAppContext();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(2);
            showToast('Solicitud recibida correctamente', 'success');
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                    <X className="w-6 h-6" />
                </button>

                <div className="p-8">
                    {step === 1 ? (
                        <>
                            <div className="mb-6 text-center">
                                <div className="mx-auto w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                                    <FileBadge className="w-6 h-6 text-secondary-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">Solicitar Cuenta Profesional</h3>
                                <p className="text-slate-500 mt-2 text-sm">Acceso exclusivo para farmacias con licencia. Validamos tu solicitud en &lt;2 horas.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Nombre Farmacia</label>
                                    <div className="relative">
                                        <Building2 className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                                        <input required type="text" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-secondary-500 focus:border-secondary-500" placeholder="Farmacia Lda. García" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Nº Licencia Sanitaria</label>
                                    <div className="relative">
                                        <FileBadge className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                                        <input required type="text" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-secondary-500 focus:border-secondary-500" placeholder="L-28001" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Teléfono</label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                                            <input required type="tel" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-secondary-500 focus:border-secondary-500" placeholder="600 000 000" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
                                        <input required type="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-secondary-500 focus:border-secondary-500" placeholder="pedidos@farma..." />
                                    </div>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className={`w-full py-3 rounded-lg font-bold text-white shadow-lg shadow-secondary-200 mt-4 transition-all ${loading ? 'bg-slate-400 cursor-wait' : 'bg-secondary-600 hover:bg-secondary-700 hover:-translate-y-0.5'}`}
                                >
                                    {loading ? 'Enviando solicitud...' : 'Enviar Solicitud'}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">¡Solicitud Recibida!</h3>
                            <p className="text-slate-500 mb-6">Hemos recibido tus datos correctamente. Nuestro equipo de validación contactará contigo en breve para activar tu cuenta.</p>
                            <button onClick={onClose} className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-slate-800">
                                Entendido
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export const Login = () => {
  const { login } = useAppContext();
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const BRANDS = ["COSRX", "Beauty of Joseon", "Missha", "Dr. Jart+", "Laneige", "Innisfree", "Some By Mi", "Sulwhasoo", "Klairs", "Purito"];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {isLeadModalOpen && <LeadCaptureModal onClose={() => setIsLeadModalOpen(false)} />}
      
      {/* LEFT COLUMN: VISUAL & BRANDING */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden flex-col justify-between p-12 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/90 to-slate-900"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 bg-secondary-500 rounded-lg flex items-center justify-center shadow-lg">
               <span className="text-white font-bold text-2xl">K</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">K-Beauty Farma</span>
          </div>
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Líderes en distribución <br/>
            <span className="text-secondary-400">cosmética coreana</span> <br/>
            para farmacias.
          </h1>
          <p className="text-xl text-slate-300 max-w-md leading-relaxed">
            Accede al catálogo B2B más completo de Europa con logística híbrida y márgenes garantizados.
          </p>
        </div>

        {/* VISUAL SNEAK PEEK (Platform Preview) */}
        <div className="relative z-10 mt-12 flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-md transform rotate-2 hover:rotate-0 transition-transform duration-700 ease-out perspective-1000 group">
                 {/* Glassmorphism Card Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary-500 to-purple-500 rounded-xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl overflow-hidden p-1">
                    <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
                         {/* Fake Browser Header */}
                        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                            <div className="ml-4 bg-slate-900 rounded px-2 py-0.5 text-[10px] text-slate-500 flex-1 text-center font-mono">kbeautyfarma.com/catalog</div>
                        </div>
                        {/* Fake Content Area */}
                        <div className="p-4 bg-slate-50 min-h-[200px] flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                                <div className="h-6 w-24 bg-slate-200 rounded animate-pulse"></div>
                                <div className="h-8 w-8 bg-secondary-100 rounded-full"></div>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {[1,2,3].map(i => (
                                    <div key={i} className="bg-white p-2 rounded border border-slate-200 shadow-sm">
                                        <div className="h-16 bg-slate-100 rounded mb-2"></div>
                                        <div className="h-2 w-16 bg-slate-200 rounded mb-1"></div>
                                        <div className="h-2 w-10 bg-slate-200 rounded"></div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-auto bg-green-100 text-green-800 text-[10px] font-bold p-2 rounded text-center">
                                Stock España: Envíos 24h
                            </div>
                        </div>
                    </div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -right-6 top-10 bg-white text-slate-900 px-4 py-2 rounded-lg shadow-xl font-bold text-sm transform rotate-6 animate-bounce">
                    +300 Referencias 🚀
                </div>
            </div>
        </div>

        {/* BRAND WALL MARQUEE */}
        <div className="relative z-10 mt-12 overflow-hidden border-t border-slate-800 pt-8">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Distribuidores oficiales de:</p>
            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex gap-8 items-center">
                    {[...BRANDS, ...BRANDS].map((brand, idx) => (
                        <span key={idx} className="text-lg font-bold text-slate-400 opacity-50 uppercase tracking-wide">
                            {brand}
                        </span>
                    ))}
                </div>
                <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-slate-900 to-transparent"></div>
            </div>
             <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    display: flex;
                    animation: marquee 20s linear infinite;
                }
            `}</style>
        </div>

        <div className="relative z-10 text-xs text-slate-500 mt-8">
          © 2025 K-Beauty Farma Distribution S.L. Todos los derechos reservados.
        </div>
      </div>

      {/* RIGHT COLUMN: LOGIN FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-white">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="mt-6 text-3xl font-extrabold text-slate-900 tracking-tight">
              Bienvenido de nuevo
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Introduce tus credenciales profesionales para acceder al portal.
            </p>
          </div>
          
          <div className="mt-8 space-y-6">
            <div className="rounded-md shadow-sm space-y-4">
              <div>
                <label htmlFor="email" className="sr-only">Email corporativo</label>
                <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <Users className="h-5 w-5 text-slate-400" />
                   </div>
                   <input id="email" name="email" type="email" readOnly className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-slate-300 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-secondary-500 focus:border-secondary-500 focus:z-10 sm:text-sm bg-slate-50" value="demo@farmacia.com" />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="sr-only">Contraseña</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <Lock className="h-5 w-5 text-slate-400" />
                   </div>
                  <input id="password" name="password" type="password" readOnly className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-3 border border-slate-300 placeholder-slate-400 text-slate-900 focus:outline-none focus:ring-secondary-500 focus:border-secondary-500 focus:z-10 sm:text-sm bg-slate-50" value="password" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-secondary-600 focus:ring-secondary-500 border-gray-300 rounded" />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                  Recordarme
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-secondary-600 hover:text-secondary-500">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            <div className="space-y-4 pt-4">
               <div className="relative">
                 <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white px-2 text-xs text-slate-400 font-bold uppercase tracking-wider">
                   Demo Access
                 </div>
                 <div className="border-t border-slate-200 mb-4"></div>
               </div>

              <button 
                onClick={() => login('PHARMACY')} 
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-secondary-600 hover:bg-secondary-700 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary-500 transition-all duration-200"
              >
                <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                  <ShoppingBag className="h-5 w-5 text-secondary-500 group-hover:text-secondary-400 transition-colors" />
                </span>
                Entrar como Farmacia
              </button>
              
               <button 
                onClick={() => login('ADMIN')} 
                className="group relative w-full flex justify-center py-3.5 px-4 border border-slate-200 text-sm font-bold rounded-lg text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-200"
              >
                Acceso Administrador
              </button>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
               <p className="text-sm text-slate-500 mb-3">¿Aún no tienes cuenta profesional?</p>
               <button 
                 onClick={() => setIsLeadModalOpen(true)}
                 className="inline-flex items-center justify-center gap-2 px-6 py-2 border-2 border-slate-900 rounded-full text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all text-sm group"
               >
                 Solicitar Alta de Farmacia <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
