
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from './AppContext';
import { ProductSource, Order } from './types';
import { 
  Package, 
  ArrowUpRight, 
  UserPlus, 
  Tag, 
  TrendingUp, 
  AlertTriangle, 
  ShoppingBag, 
  Calendar, 
  RefreshCw, 
  Truck, 
  Globe, 
  Search, 
  Check, 
  XCircle, 
  Edit2, 
  Cloud, 
  Server, 
  Filter, 
  Download, 
  List, 
  LayoutGrid, 
  FileText, 
  CheckCircle, 
  Clock, 
  Plus, 
  Trash2 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export const AdminDashboard = () => {
    const { orders, customers, products } = useAppContext();
    const navigate = useNavigate();
    const [dateRange, setDateRange] = useState('ALL');

    const recentOrders = useMemo(() => {
        return [...orders].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
    }, [orders]);

    const lowStockItems = useMemo(() => {
        return products.filter(p => p.stock < 100 && p.source === ProductSource.LOCAL_SPAIN).slice(0, 5);
    }, [products]);

    const statusData = useMemo(() => {
        const counts = { PENDING: 0, PROCESSING: 0, SHIPPED: 0, DELIVERED: 0 };
        orders.forEach(o => { counts[o.status] = (counts[o.status] || 0) + 1 });
        return Object.keys(counts).map(key => ({ name: key, value: counts[key as keyof typeof counts] }));
    }, [orders]);

    const topProducts = useMemo(() => {
        const itemSales: {[key: string]: number} = {};
        orders.forEach(o => {
            o.items.forEach(i => {
                itemSales[i.name] = (itemSales[i.name] || 0) + i.quantity;
            });
        });
        return Object.entries(itemSales)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3);
    }, [orders]);

    const COLORS = ['#94a3b8', '#f97316', '#3b82f6', '#22c55e'];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900">Dashboard de Control</h1>
                    <p className="text-slate-500 mt-1">Visión general en tiempo real de tu negocio B2B.</p>
                </div>
                
                <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
                    <Calendar className="w-4 h-4 text-slate-400 ml-2" />
                    <select 
                        value={dateRange} 
                        onChange={(e) => setDateRange(e.target.value)}
                        className="border-none text-sm font-bold text-slate-700 focus:ring-0 bg-transparent py-1 pr-8"
                    >
                        <option value="ALL">Todo el histórico</option>
                        <option value="MONTH">Este Mes</option>
                        <option value="YEAR">Este Año</option>
                    </select>
                </div>
            </div>

            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                <button onClick={() => navigate('/admin/orders')} className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-slate-700 shadow-sm hover:border-secondary-300 hover:text-secondary-600 transition-colors whitespace-nowrap">
                    <Package className="w-4 h-4" /> Gestionar Pedidos
                </button>
                 <button onClick={() => navigate('/admin/inventory')} className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-slate-700 shadow-sm hover:border-secondary-300 hover:text-secondary-600 transition-colors whitespace-nowrap">
                    <ArrowUpRight className="w-4 h-4" /> Actualizar Stock
                </button>
                 <button onClick={() => navigate('/admin/customers')} className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-slate-700 shadow-sm hover:border-secondary-300 hover:text-secondary-600 transition-colors whitespace-nowrap">
                    <UserPlus className="w-4 h-4" /> Verificar Clientes
                </button>
                 <button onClick={() => navigate('/admin/promotions')} className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-slate-700 shadow-sm hover:border-secondary-300 hover:text-secondary-600 transition-colors whitespace-nowrap">
                    <Tag className="w-4 h-4" /> Crear Cupón
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <TrendingUp className="w-16 h-16 text-slate-900" />
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Ventas Totales</p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-2">124.500€</p>
                    <p className="text-green-600 text-xs font-bold mt-2 flex items-center bg-green-50 w-fit px-2 py-1 rounded"><ArrowUpRight className="w-3 h-3 mr-1"/> +12.5%</p>
                </div>
                 <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Pedidos Activos</p>
                    <p className="text-3xl font-extrabold text-orange-500 mt-2">{orders.filter(o => o.status !== 'DELIVERED').length}</p>
                    <p className="text-slate-400 text-xs mt-2">Pendientes de entrega</p>
                </div>
                 <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Clientes Totales</p>
                    <p className="text-3xl font-extrabold text-blue-500 mt-2">{customers.length}</p>
                    <p className="text-green-600 text-xs font-bold mt-2">+3 esta semana</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Alertas Stock</p>
                    <p className="text-3xl font-extrabold text-red-500 mt-2">{lowStockItems.length}</p>
                    <p className="text-red-600 text-xs font-bold mt-2 bg-red-50 w-fit px-2 py-1 rounded">Atención requerida</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-96 flex flex-col">
                    <h3 className="font-bold text-slate-900 mb-6 flex-shrink-0">Evolución de Ventas</h3>
                    <div className="flex-1 min-h-0 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                {name: 'Ene', sales: 65000},
                                {name: 'Feb', sales: 72000},
                                {name: 'Mar', sales: 85000},
                                {name: 'Abr', sales: 124500},
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-96 flex flex-col">
                     <h3 className="font-bold text-slate-900 mb-2 flex-shrink-0">Estado de Pedidos</h3>
                     <div className="flex-1 min-h-0 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36}/>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
                            <div className="text-center">
                                <span className="block text-2xl font-bold text-slate-900">{orders.length}</span>
                                <span className="block text-xs text-slate-500 uppercase">Total</span>
                            </div>
                        </div>
                     </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 p-0 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-500" /> Stock Crítico
                        </h3>
                        <button onClick={() => navigate('/admin/inventory')} className="text-xs font-bold text-secondary-600 hover:underline">Ver todo</button>
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-80">
                        {lowStockItems.length === 0 ? (
                            <div className="p-8 text-center text-slate-400 text-sm">Todo el stock está correcto.</div>
                        ) : (
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                    <tr>
                                        <th className="px-6 py-2">SKU</th>
                                        <th className="px-6 py-2 text-right">Stock</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {lowStockItems.map(p => (
                                        <tr key={p.id}>
                                            <td className="px-6 py-3 font-medium text-slate-700 truncate max-w-[150px]">{p.sku}</td>
                                            <td className="px-6 py-3 text-right font-bold text-red-600">{p.stock}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>

                 <div className="bg-white rounded-xl border border-slate-200 p-0 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-100">
                        <h3 className="font-bold text-slate-900 flex items-center gap-2">
                             🏆 Top Ventas (Volumen)
                        </h3>
                    </div>
                    <div className="flex-1 p-6 space-y-4">
                        {topProducts.map(([name, qty], index) => (
                            <div key={name} className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-sm ${
                                    index === 0 ? 'bg-yellow-400' : index === 1 ? 'bg-slate-400' : 'bg-orange-400'
                                }`}>
                                    {index + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-900 truncate">{name}</p>
                                </div>
                                <div className="font-bold text-slate-700 text-sm">{qty} uds</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-0 shadow-sm overflow-hidden flex flex-col">
                     <div className="p-6 border-b border-slate-100">
                        <h3 className="font-bold text-slate-900">Actividad Reciente</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto max-h-80 p-6">
                        <div className="space-y-6">
                            {recentOrders.map((order, i) => (
                                <div key={order.id} className="flex gap-4 relative">
                                    {i !== recentOrders.length - 1 && (
                                        <div className="absolute left-4 top-8 bottom-[-24px] w-0.5 bg-slate-100"></div>
                                    )}
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border-2 border-white shadow-sm z-10">
                                        <ShoppingBag className="w-4 h-4 text-blue-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-900">
                                            <span className="font-bold">{order.customerName}</span> ha realizado el pedido <span className="font-mono text-xs bg-slate-100 px-1 rounded">{order.id}</span>
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1">{new Date(order.date).toLocaleString()}</p>
                                        <span className="inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded bg-green-50 text-green-700 border border-green-100">
                                            +{(order.total * 1.21).toFixed(2)}€
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const AdminInventory = () => {
    const { products, updateProductStock, showToast, syncDropshipInventory, isSyncing } = useAppContext();
    const [filterSource, setFilterSource] = useState<'ALL' | ProductSource>('ALL');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState<number>(0);

    const filteredProducts = products.filter(p => {
        const matchesSource = filterSource === 'ALL' || p.source === filterSource;
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSource && matchesSearch;
    });

    const startEditing = (p: any) => {
        if (p.source !== ProductSource.LOCAL_SPAIN) return;
        setEditingId(p.id);
        setEditValue(p.stock);
    };

    const saveStock = (id: string) => {
        updateProductStock(id, editValue);
        setEditingId(null);
        showToast('Inventario actualizado correctamente', 'success');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4">
                <h1 className="text-3xl font-extrabold text-slate-900">Inventario</h1>
                
                <button 
                    onClick={syncDropshipInventory}
                    disabled={isSyncing}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-white shadow-md transition-all ${isSyncing ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                    <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'Sincronizando...' : 'Forzar Sincronización API'}
                </button>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-end gap-4 mb-6">
                <div className="w-full sm:w-auto flex gap-2">
                     <button 
                        onClick={() => setFilterSource('ALL')}
                        className={`px-4 py-2 rounded-lg text-sm font-bold ${filterSource === 'ALL' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
                    >
                        Todo
                     </button>
                     <button 
                        onClick={() => setFilterSource(ProductSource.LOCAL_SPAIN)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${filterSource === ProductSource.LOCAL_SPAIN ? 'bg-green-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
                    >
                        <Truck className="w-4 h-4" /> Stock Propio (5)
                     </button>
                     <button 
                        onClick={() => setFilterSource(ProductSource.DROPSHIP_ROTTERDAM)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${filterSource === ProductSource.DROPSHIP_ROTTERDAM ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}
                    >
                        <Globe className="w-4 h-4" /> Dropshipping
                     </button>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                        type="text" 
                        placeholder="Buscar producto..." 
                        className="w-full pl-9 pr-4 py-2 rounded-lg border-slate-300 text-sm focus:ring-secondary-500 focus:border-secondary-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 min-w-[300px]">Producto</th>
                                <th className="px-6 py-3 min-w-[150px]">SKU</th>
                                <th className="px-6 py-3">Origen</th>
                                <th className="px-6 py-3">Stock Real</th>
                                <th className="px-6 py-3">Estado</th>
                                <th className="px-6 py-3">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredProducts.map(p => (
                                <tr key={p.id} className={`hover:bg-slate-50 ${p.source === ProductSource.LOCAL_SPAIN ? 'bg-green-50/30' : ''}`}>
                                    <td className="px-6 py-3 font-medium text-slate-900 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded bg-slate-100 overflow-hidden flex-shrink-0">
                                            <img src={p.image} className="w-full h-full object-cover" />
                                        </div>
                                        <span className="truncate max-w-[250px]">{p.name}</span>
                                    </td>
                                    <td className="px-6 py-3 font-mono text-xs">{p.sku}</td>
                                    <td className="px-6 py-3">
                                        {p.source === ProductSource.LOCAL_SPAIN ? (
                                            <span className="inline-flex items-center text-[10px] font-bold uppercase text-green-700 bg-green-100 px-2 py-0.5 rounded">
                                                ES (Propio)
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center text-[10px] font-bold uppercase text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                                                UE (Externo)
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-3">
                                        {editingId === p.id ? (
                                            <div className="flex items-center gap-2">
                                                <input 
                                                    type="number" 
                                                    className="w-20 border-slate-300 rounded p-1 text-sm font-bold"
                                                    value={editValue}
                                                    onChange={(e) => setEditValue(parseInt(e.target.value) || 0)}
                                                    autoFocus
                                                />
                                            </div>
                                        ) : (
                                            <span className={`font-bold flex items-center gap-2 ${p.stock < 50 ? 'text-red-500' : 'text-slate-700'}`}>
                                                {p.stock}
                                                {p.source !== ProductSource.LOCAL_SPAIN && (
                                                    <Cloud className="w-3 h-3 text-slate-400" />
                                                )}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-3">
                                        {p.stock > 0 ? (
                                            <span className="inline-flex px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">Activo</span>
                                        ) : (
                                            <span className="inline-flex px-2 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">Agotado</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-3">
                                        {p.source === ProductSource.LOCAL_SPAIN ? (
                                            editingId === p.id ? (
                                                <div className="flex gap-2">
                                                    <button onClick={() => saveStock(p.id)} className="p-1 text-green-600 hover:bg-green-50 rounded" title="Guardar"><Check className="w-4 h-4"/></button>
                                                    <button onClick={() => setEditingId(null)} className="p-1 text-red-600 hover:bg-red-50 rounded" title="Cancelar"><XCircle className="w-4 h-4"/></button>
                                                </div>
                                            ) : (
                                                <button onClick={() => startEditing(p)} className="flex items-center gap-1 text-slate-400 hover:text-secondary-600 text-xs font-bold transition-colors">
                                                    <Edit2 className="w-3 h-3" /> Editar
                                                </button>
                                            )
                                        ) : (
                                            <span className="flex items-center gap-1 text-xs text-slate-400 font-medium cursor-not-allowed" title="Gestionado por API Externa">
                                                <Server className="w-3 h-3" /> Auto
                                            </span>
                                        )}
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

export const AdminOrders = () => {
    const { orders, updateOrderStatus } = useAppContext();
    const [viewMode, setViewMode] = useState<'LIST' | 'BOARD'>('LIST');
    const [filterDateStart, setFilterDateStart] = useState('');
    const [filterDateEnd, setFilterDateEnd] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const statuses: Order['status'][] = ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED'];
    
    const getStatusLabel = (s: string) => {
        switch(s) {
            case 'PENDING': return 'Recibido';
            case 'PROCESSING': return 'Preparando';
            case 'SHIPPED': return 'Enviado';
            case 'DELIVERED': return 'Entregado';
            default: return s;
        }
    };

    const filteredOrders = orders.filter(o => {
        const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
        let matchesDate = true;
        if(filterDateStart) matchesDate = matchesDate && new Date(o.date) >= new Date(filterDateStart);
        if(filterDateEnd) matchesDate = matchesDate && new Date(o.date) <= new Date(filterDateEnd);
        return matchesStatus && matchesDate;
    });

    const handleExport = () => {
        const headers = ["Order ID", "Date", "Customer", "Total", "Status", "Tracking"];
        const rows = filteredOrders.map(o => [
            o.id, 
            new Date(o.date).toLocaleDateString(), 
            o.customerName, 
            (o.total * 1.21).toFixed(2), 
            o.status, 
            o.trackingNumber || ''
        ]);
        
        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n" 
            + rows.map(e => e.join(",")).join("\n");
            
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `pedidos_export_${new Date().toISOString().slice(0,10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-8 gap-6">
                <h1 className="text-3xl font-extrabold text-slate-900">Gestión de Pedidos</h1>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
                    <div className="flex flex-1 gap-2 items-center bg-white p-2 rounded-lg border border-slate-200 shadow-sm overflow-x-auto">
                        <Calendar className="w-4 h-4 text-slate-400 ml-2" />
                        <input 
                            type="date" 
                            value={filterDateStart}
                            onChange={(e) => setFilterDateStart(e.target.value)}
                            className="text-xs border-none focus:ring-0 text-slate-600 bg-transparent p-1"
                        />
                        <span className="text-slate-300">-</span>
                        <input 
                            type="date" 
                            value={filterDateEnd}
                            onChange={(e) => setFilterDateEnd(e.target.value)}
                            className="text-xs border-none focus:ring-0 text-slate-600 bg-transparent p-1"
                        />
                        <div className="w-px h-4 bg-slate-200 mx-1"></div>
                        <Filter className="w-4 h-4 text-slate-400" />
                        <select 
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="text-xs border-none focus:ring-0 text-slate-600 bg-transparent font-medium"
                        >
                            <option value="ALL">Todos los estados</option>
                            <option value="PENDING">Recibido</option>
                            <option value="PROCESSING">Preparando</option>
                            <option value="SHIPPED">Enviado</option>
                            <option value="DELIVERED">Entregado</option>
                        </select>
                    </div>

                    <button 
                        onClick={handleExport}
                        className="flex items-center justify-center px-4 py-2 bg-slate-800 text-white rounded-lg font-bold text-sm hover:bg-slate-700 shadow-md whitespace-nowrap"
                    >
                        <Download className="w-4 h-4 mr-2" /> Exportar CSV
                    </button>

                    <div className="flex bg-white rounded-lg border border-slate-200 p-1 shadow-sm">
                        <button 
                            onClick={() => setViewMode('LIST')}
                            className={`flex items-center px-4 py-2 rounded-md text-sm font-bold transition-all ${viewMode === 'LIST' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <List className="w-4 h-4 mr-2" /> Lista
                        </button>
                        <button 
                            onClick={() => setViewMode('BOARD')}
                            className={`flex items-center px-4 py-2 rounded-md text-sm font-bold transition-all ${viewMode === 'BOARD' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <LayoutGrid className="w-4 h-4 mr-2" /> Tablero
                        </button>
                    </div>
                </div>
            </div>

            {viewMode === 'LIST' ? (
                <div className="space-y-4">
                    {filteredOrders.length === 0 ? (
                        <div className="text-center py-12 text-slate-400 italic bg-white rounded-lg border border-slate-200">No hay pedidos que coincidan con los filtros</div>
                    ) : filteredOrders.map(order => (
                        <div key={order.id} className="bg-white rounded-lg border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                             <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="font-bold text-lg">{order.id}</span>
                                    <span className="text-xs text-slate-500 font-mono">{new Date(order.date).toLocaleDateString()}</span>
                                </div>
                                <p className="text-sm font-medium text-slate-900">{order.customerName}</p>
                                <p className="text-xs text-slate-500">{order.items.length} items • Total: {(order.total * 1.21).toFixed(2)}€</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <select 
                                    value={order.status}
                                    onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                                    className="block rounded-md border-gray-300 shadow-sm focus:border-secondary-500 focus:ring-secondary-500 sm:text-sm"
                                >
                                    <option value="PENDING">Recibido</option>
                                    <option value="PROCESSING">Preparando</option>
                                    <option value="SHIPPED">Enviado</option>
                                    <option value="DELIVERED">Entregado</option>
                                </select>
                                <button className="text-slate-400 hover:text-secondary-600">
                                    <FileText className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex overflow-x-auto pb-6 gap-6">
                    {statuses.map(status => {
                        const statusOrders = filteredOrders.filter(o => o.status === status);
                        return (
                            <div key={status} className="min-w-[300px] w-[300px] flex-shrink-0 flex flex-col">
                                <div className={`flex items-center justify-between p-3 rounded-t-lg border-b-2 font-bold text-sm uppercase ${
                                    status === 'PENDING' ? 'bg-slate-100 border-slate-300 text-slate-600' :
                                    status === 'PROCESSING' ? 'bg-orange-50 border-orange-300 text-orange-600' :
                                    status === 'SHIPPED' ? 'bg-blue-50 border-blue-300 text-blue-600' :
                                    'bg-green-50 border-green-300 text-green-600'
                                }`}>
                                    {getStatusLabel(status)}
                                    <span className="bg-white px-2 py-0.5 rounded-full text-xs shadow-sm">{statusOrders.length}</span>
                                </div>
                                <div className="bg-slate-50/50 p-3 rounded-b-lg border border-slate-200 border-t-0 min-h-[500px] space-y-3">
                                    {statusOrders.map(order => (
                                        <div key={order.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-pointer relative group">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="font-bold text-sm">{order.id}</span>
                                                <span className="text-[10px] text-slate-400">{new Date(order.date).toLocaleDateString(undefined, {month:'short', day:'numeric'})}</span>
                                            </div>
                                            <p className="text-xs font-medium text-slate-800 line-clamp-1 mb-1">{order.customerName}</p>
                                            <div className="flex justify-between items-end">
                                                <span className="text-xs text-slate-500">{order.items.length} items</span>
                                                <span className="font-bold text-sm">{(order.total * 1.21).toFixed(2)}€</span>
                                            </div>
                                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                 <select 
                                                    value={order.status}
                                                    onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                                                    className="block w-full py-0 pl-1 pr-6 text-[10px] border-gray-200 rounded shadow-sm focus:ring-0 focus:border-secondary-500"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <option value="PENDING">Recibido</option>
                                                    <option value="PROCESSING">Prep.</option>
                                                    <option value="SHIPPED">Env.</option>
                                                    <option value="DELIVERED">Entr.</option>
                                                </select>
                                            </div>
                                        </div>
                                    ))}
                                    {statusOrders.length === 0 && (
                                        <div className="text-center py-8 text-slate-400 text-xs italic">
                                            Sin pedidos
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export const AdminCustomers = () => {
    const { customers, toggleCustomerVerification } = useAppContext();
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Clientes (Farmacias)</h1>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 min-w-[200px]">Farmacia</th>
                                <th className="px-6 py-3">Licencia / CIF</th>
                                <th className="px-6 py-3">Email</th>
                                <th className="px-6 py-3">Estado</th>
                                <th className="px-6 py-3">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {customers.filter(c => c.role === 'PHARMACY').map(customer => (
                                 <tr key={customer.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-bold text-slate-900">{customer.companyName}</td>
                                    <td className="px-6 py-4 text-xs font-mono">{customer.licenseNumber}<br/>{customer.cif}</td>
                                    <td className="px-6 py-4">{customer.email}</td>
                                    <td className="px-6 py-4">
                                         {customer.isVerified ? (
                                             <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700"><CheckCircle className="w-3 h-3 mr-1"/> Verificado</span>
                                         ) : (
                                             <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700"><Clock className="w-3 h-3 mr-1"/> Pendiente</span>
                                         )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button 
                                            onClick={() => toggleCustomerVerification(customer.id)}
                                            className="text-secondary-600 hover:underline font-medium text-xs"
                                        >
                                            {customer.isVerified ? 'Revocar' : 'Verificar'}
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

export const AdminPromotions = () => {
    const { coupons, deleteCoupon } = useAppContext();
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-extrabold text-slate-900">Promociones</h1>
                <button className="bg-secondary-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-secondary-700 flex items-center">
                    <Plus className="w-4 h-4 mr-2" /> Crear Cupón
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coupons.map(coupon => (
                    <div key={coupon.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                             <button onClick={() => deleteCoupon(coupon.id)} className="text-red-500 hover:bg-red-50 p-1 rounded">
                                 <Trash2 className="w-4 h-4" />
                             </button>
                        </div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                                <Tag className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900">{coupon.code}</h3>
                                <p className="text-xs text-slate-500">{coupon.type === 'PERCENTAGE' ? `${coupon.value}% descuento` : `${coupon.value}€ descuento directo`}</p>
                            </div>
                        </div>
                        <div className="space-y-2 text-sm text-slate-600">
                            <div className="flex justify-between">
                                <span>Gasto mínimo:</span>
                                <span className="font-bold">{coupon.minSpend}€</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Usos:</span>
                                <span className="font-bold">{coupon.usageCount}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span>Estado:</span>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${coupon.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                                    {coupon.active ? 'Activo' : 'Inactivo'}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
