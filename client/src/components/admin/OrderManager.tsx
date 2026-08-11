import React, { useEffect, useState } from 'react';
import { Package, Clock, CheckCircle2, Truck } from 'lucide-react';

export const OrderManager: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/orders');
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        // Mock fallback orders
        setOrders([
          {
            _id: 'ord_98241',
            customer: { name: 'Julian Vance', email: 'j.vance@horology.com', city: 'Geneva', country: 'Switzerland' },
            items: [{ name: 'AURELIS X1', quantity: 1, price: 1899 }],
            total: 1899,
            status: 'Processing',
            createdAt: new Date().toISOString()
          },
          {
            _id: 'ord_98242',
            customer: { name: 'Elena Rostova', email: 'elena@design.io', city: 'London', country: 'United Kingdom' },
            items: [{ name: 'AURELIS Titan Skeleton', quantity: 1, price: 4850 }],
            total: 4850,
            status: 'Shipped',
            createdAt: new Date(Date.now() - 86400000).toISOString()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-light uppercase tracking-wider text-white">
          CUSTOMER ORDERS ({orders.length})
        </h2>
        <p className="text-xs text-gray-400 font-light">
          Monitor customer transactions, order custom builds, and track shipment status.
        </p>
      </div>

      <div className="bg-zinc-900/60 rounded-2xl border border-white/10 overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950/80 text-gray-400 uppercase tracking-widest border-b border-white/10 font-mono">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300 font-light">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 font-mono text-amber-400 font-medium">#{order._id.substring(0, 8)}</td>
                  <td className="p-4">
                    <span className="font-medium text-white block">{order.customer.name}</span>
                    <span className="text-[10px] text-gray-500">{order.customer.city}, {order.customer.country}</span>
                  </td>
                  <td className="p-4">
                    {order.items?.map((item: any, i: number) => (
                      <div key={i} className="text-xs">
                        {item.name} <span className="text-gray-500 font-mono">x{item.quantity}</span>
                      </div>
                    ))}
                  </td>
                  <td className="p-4 font-medium text-white">${order.total?.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] uppercase font-mono ${
                      order.status === 'Shipped'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {order.status === 'Shipped' ? <Truck className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      <span>{order.status}</span>
                    </span>
                  </td>
                  <td className="p-4 font-mono text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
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
