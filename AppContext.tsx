
import React, { useState, createContext, useContext, useEffect } from 'react';
import { User, Product, CartItem, ProductSource, Order, Invoice, Coupon, Quote } from './types';
import { PRODUCTS, MOCK_CUSTOMERS, MOCK_INVOICES, MOCK_COUPONS, MOCK_ORDERS, MOCK_QUOTES } from './constants';
import { calculateVolumePrice } from './services/pricingService';

// --- TOAST TYPES ---
export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

// --- CONTEXT INTERFACE ---
interface AppContextType {
  user: User | null;
  login: (role: 'ADMIN' | 'PHARMACY') => void;
  logout: () => void;
  products: Product[];
  updateProductStock: (productId: string, newStock: number) => void;
  syncDropshipInventory: () => void;
  isSyncing: boolean;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean; 
  setIsCartOpen: (isOpen: boolean) => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  orders: Order[];
  placeOrder: () => void;
  updateOrderStatus: (orderId: string, status: Order['status'], tracking?: string) => void;
  reorder: (orderId: string) => void;
  customers: User[];
  toggleCustomerVerification: (customerId: string) => void;
  toasts: Toast[];
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  invoices: Invoice[];
  coupons: Coupon[];
  activeCoupon: Coupon | null;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  createCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;
  stockAlerts: string[];
  toggleStockAlert: (productId: string) => void;
  quotes: Quote[];
  saveQuote: (name: string) => void;
  restoreQuote: (quoteId: string) => void;
  deleteQuote: (quoteId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [customers, setCustomers] = useState<User[]>(MOCK_CUSTOMERS);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [coupons, setCoupons] = useState<Coupon[]>(MOCK_COUPONS);
  const [activeCoupon, setActiveCoupon] = useState<Coupon | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [stockAlerts, setStockAlerts] = useState<string[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>(MOCK_QUOTES);
  const [isSyncing, setIsSyncing] = useState(false);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };
  const removeToast = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  const login = (role: 'ADMIN' | 'PHARMACY') => {
    setUser({
      id: role === 'ADMIN' ? 'admin-01' : 'pharmacy-01',
      companyName: role === 'ADMIN' ? 'K-Beauty Farma Admin' : 'Farmacia Central Madrid',
      cif: 'B-12345678',
      licenseNumber: 'L-28001',
      email: 'demo@user.com',
      role: role,
      isVerified: true,
      creditLimit: 5000,
      creditUsed: 1240.50,
      stockAlerts: []
    });
    showToast(`Bienvenido ${role === 'ADMIN' ? 'Administrador' : 'Farmacia'}`, 'info');
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setActiveCoupon(null);
    showToast('Sesión cerrada correctamente', 'info');
  };

  const updateProductStock = (productId: string, newStock: number) => {
    setProducts(prev => prev.map(p => 
        p.id === productId ? { ...p, stock: newStock } : p
    ));
  };

  const syncDropshipInventory = () => {
      setIsSyncing(true);
      showToast('Iniciando conexión con servidor proveedor...', 'info');
      setTimeout(() => {
          setProducts(prev => prev.map(p => {
              if (p.source === ProductSource.DROPSHIP_ROTTERDAM) {
                  const fluctuation = Math.floor(Math.random() * 20) - 10;
                  const newStock = Math.max(0, p.stock + fluctuation);
                  return { ...p, stock: newStock > 9000 ? 9999 : newStock };
              }
              return p;
          }));
          setIsSyncing(false);
          showToast('Sincronización completada. Stock y precios actualizados.', 'success');
      }, 2000);
  };

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      const appliedPrice = calculateVolumePrice(product.basePrice, existing ? existing.quantity + quantity : quantity, product.tiers);
      
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity, appliedPrice } 
            : item
        );
      }
      return [...prev, { ...product, quantity, appliedPrice }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newPrice = calculateVolumePrice(item.basePrice, quantity, item.tiers);
        return { ...item, quantity, appliedPrice: newPrice };
      }
      return item;
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showToast('Producto eliminado del carrito', 'info');
  };

  const clearCart = () => {
      setCart([]);
      setActiveCoupon(null);
  }

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        showToast('Eliminado de favoritos', 'info');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Guardado en favoritos', 'success');
        return [...prev, productId];
      }
    });
  };

  const toggleStockAlert = (productId: string) => {
      setStockAlerts(prev => {
          if (prev.includes(productId)) {
              showToast('Aviso de stock desactivado', 'info');
              return prev.filter(id => id !== productId);
          } else {
              showToast('Te avisaremos cuando haya stock', 'success');
              return [...prev, productId];
          }
      });
  };

  const placeOrder = () => {
    const total = cart.reduce((sum, item) => sum + (item.appliedPrice * item.quantity), 0);
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerId: user?.id || 'unknown',
      customerName: user?.companyName || 'Unknown',
      date: new Date().toISOString(),
      status: 'PROCESSING',
      total: total,
      items: [...cart]
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    setIsCartOpen(false);
    showToast('¡Pedido realizado con éxito!', 'success');
  };

  const reorder = (orderId: string) => {
    const orderToRepeat = orders.find(o => o.id === orderId);
    if (orderToRepeat) {
      setCart(orderToRepeat.items.map(item => ({...item})));
      showToast('Cesta recuperada del pedido anterior', 'success');
      setIsCartOpen(true);
    }
  };

  const updateOrderStatus = (orderId: string, status: Order['status'], tracking?: string) => {
      setOrders(prev => prev.map(o => {
          if(o.id === orderId) return { ...o, status, trackingNumber: tracking };
          return o;
      }));
      showToast(`Pedido #${orderId} actualizado a ${status}`, 'success');
  };

  const toggleCustomerVerification = (customerId: string) => {
      setCustomers(prev => prev.map(c => {
          if(c.id === customerId) return { ...c, isVerified: !c.isVerified };
          return c;
      }));
      showToast('Estado del cliente actualizado', 'info');
  };

  const applyCoupon = (code: string) => {
      const coupon = coupons.find(c => c.code === code && c.active);
      if(coupon) {
          setActiveCoupon(coupon);
          showToast('Cupón aplicado correctamente', 'success');
      } else {
          showToast('Cupón inválido o expirado', 'error');
      }
  };

  const removeCoupon = () => {
      setActiveCoupon(null);
      showToast('Cupón eliminado', 'info');
  };

  const createCoupon = (coupon: Coupon) => {
      setCoupons(prev => [...prev, coupon]);
      showToast('Promoción creada', 'success');
  };

  const deleteCoupon = (id: string) => {
      setCoupons(prev => prev.filter(c => c.id !== id));
      showToast('Promoción eliminada', 'info');
  };

  const saveQuote = (name: string) => {
      const total = cart.reduce((sum, item) => sum + (item.appliedPrice * item.quantity), 0);
      const newQuote: Quote = {
          id: `QT-${Date.now().toString().slice(-6)}`,
          date: new Date().toISOString(),
          name,
          items: [...cart],
          total
      };
      setQuotes(prev => [newQuote, ...prev]);
      clearCart();
      showToast('Presupuesto guardado correctamente', 'success');
  };

  const restoreQuote = (quoteId: string) => {
      const quote = quotes.find(q => q.id === quoteId);
      if (quote) {
          setCart(quote.items.map(i => ({...i})));
          showToast('Presupuesto restaurado al carrito', 'success');
      }
  };

  const deleteQuote = (quoteId: string) => {
      setQuotes(prev => prev.filter(q => q.id !== quoteId));
      showToast('Presupuesto eliminado', 'info');
  };

  return (
    <AppContext.Provider value={{ 
        user, login, logout, products, updateProductStock, syncDropshipInventory, isSyncing, cart, addToCart, removeFromCart, updateQuantity, clearCart, 
        orders, placeOrder, reorder, updateOrderStatus, customers, toggleCustomerVerification, toasts, showToast, removeToast,
        invoices, coupons, activeCoupon, applyCoupon, removeCoupon, createCoupon, deleteCoupon,
        isCartOpen, setIsCartOpen, favorites, toggleFavorite, stockAlerts, toggleStockAlert,
        quotes, saveQuote, restoreQuote, deleteQuote
    }}>
      {children}
    </AppContext.Provider>
  );
};
