import React, { useEffect, useState, useMemo } from 'react';
import { Package, Clock, CheckCircle2, Truck, AlertCircle, Eye, Search, Filter, RefreshCw } from 'lucide-react';
import { orderService } from '../../services/api';

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  image?: string;
  customization?: {
    caseMaterial?: string;
    strapType?: string;
    dialColor?: string;
  };
}

export interface CustomerDetails {
  name: string;
  email: string;
  city: string;
  country: string;
  address?: string;
  postalCode?: string;
}

export interface OrderRecord {
  _id: string;
  customer: CustomerDetails;
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
}

export const OrderManager: React.FC = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderService.getAll();
      if (Array.isArray(response.data) && response.data.length > 0) {
        setOrders(response.data);
      } else {
        throw new Error('No remote orders found');
      }
    } catch (err) {
      // Mock fallback orders for initial development/testing
      setOrders([
        {
          _id: 'ord_98241a7',
          customer: {
            name: 'Julian Vance',
            email: 'j.vance@horology.com',
            city: 'Geneva',
            country: 'Switzerland',
            address: 'Rue du Rhône 42',
            postalCode: '1204',
          },
          items: [
            {
              name: 'AURELIS Grand Complication',
              quantity: 1,
              price: 3450,
              customization: { caseMaterial: '18K Rose Gold', dialColor: 'Champagne' },
            },
          ],
          total: 3450,
          status: 'Processing',
          createdAt: new Date().toISOString(),
        },
        {
          _id: 'ord_98242b9',
          customer: {
            name: 'Elena Rostova',
            email: 'elena@design.io',
            city: 'London',
            country: 'United Kingdom',
            address: 'Mayfair Square 14',
            postalCode: 'W1J 8AJ',
          },
          items: [{ name: 'AURELIS Titan Skeleton', quantity: 1, price: 4850 }],
          total: 4850,
          status: 'Shipped',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
        {
          _id: 'ord_98243c3',
          customer: {
            name: 'Marcus Chen',
            email: 'm.chen@apex.sg',
            city: 'Singapore',
            country: 'Singapore',
            address: 'Marina Bay Sands 1',
            postalCode: '018971',
          },
          items: [{ name: 'AURELIS Chrono Sport', quantity: 2, price: 1890 }],
          total: 3780,
          status: 'Delivered',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      await orderService.updateStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus as any } : o))
      );
    } catch (err) {
      // Optimistic local update
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus as any } : o))
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesSearch =
        o._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Shipped':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'Processing':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'Cancelled':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      default:
        return 'bg-zinc-800 text-gray-400 border-white/10';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-light uppercase tracking-wider text-white">
            CUSTOMER ORDERS ({filteredOrders.length})
          </h2>
          <p className="text-xs text-gray-400 font-light">
            Track luxury timepiece fulfillments, shipping statuses, and customer orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Search & Status Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/40 p-4 rounded-2xl border border-white/10">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search Order ID, name, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto">
          {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs tracking-wider transition-all whitespace-nowrap ${
                statusFilter === st
                  ? 'bg-amber-500 text-black font-semibold'
                  : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-zinc-900/60 rounded-2xl border border-white/10 overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 text-gray-400 uppercase tracking-widest border-b border-white/10 font-mono">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items Summary</th>
                <th className="p-4">Total</th>
                <th className="p-4">Fulfillment Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300 font-light">
              {filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 font-mono text-amber-400 font-medium">#{order._id.substring(0, 8)}</td>
                  <td className="p-4">
                    <span className="font-medium text-white block">{order.customer.name}</span>
                    <span className="text-[10px] text-gray-500 font-mono">
                      {order.customer.city}, {order.customer.country}
                    </span>
                  </td>
                  <td className="p-4 space-y-1">
                    {order.items?.map((item, i) => (
                      <div key={i} className="text-xs">
                        {item.name} <span className="text-gray-500 font-mono">x{item.quantity}</span>
                      </div>
                    ))}
                  </td>
                  <td className="p-4 font-medium text-white">${order.total?.toLocaleString()}</td>
                  <td className="p-4">
                    <select
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-[10px] uppercase font-mono border focus:outline-none cursor-pointer ${getStatusBadge(
                        order.status
                      )}`}
                    >
                      <option value="Pending" className="bg-zinc-900 text-white">Pending</option>
                      <option value="Processing" className="bg-zinc-900 text-white">Processing</option>
                      <option value="Shipped" className="bg-zinc-900 text-white">Shipped</option>
                      <option value="Delivered" className="bg-zinc-900 text-white">Delivered</option>
                      <option value="Cancelled" className="bg-zinc-900 text-white">Cancelled</option>
                    </select>
                  </td>
                  <td className="p-4 font-mono text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                      title="View Order Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/15 rounded-3xl w-full max-w-lg p-8 relative shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-light text-white uppercase tracking-wider">
                  Order Summary #{selectedOrder._id}
                </h3>
                <span className="text-xs text-gray-400 font-mono">
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </span>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-zinc-950/60 p-4 rounded-2xl border border-white/5 space-y-2">
                <span className="text-amber-400 uppercase tracking-widest text-[10px] font-mono block">
                  Customer & Shipping Address
                </span>
                <p className="text-white font-medium">{selectedOrder.customer.name}</p>
                <p className="text-gray-400">{selectedOrder.customer.email}</p>
                <p className="text-gray-400">
                  {selectedOrder.customer.address}, {selectedOrder.customer.city},{' '}
                  {selectedOrder.customer.postalCode}, {selectedOrder.customer.country}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-gray-400 uppercase tracking-widest text-[10px] font-mono block">
                  Purchased Items
                </span>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                    <div>
                      <p className="text-white font-medium">{item.name}</p>
                      {item.customization && (
                        <p className="text-[10px] text-amber-400">
                          {item.customization.caseMaterial} • {item.customization.dialColor}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-white font-mono">${item.price.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-500 font-mono">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center text-sm font-medium">
                <span className="text-gray-300">Total Order Amount:</span>
                <span className="text-amber-400 font-mono text-base">${selectedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-6 py-2 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
