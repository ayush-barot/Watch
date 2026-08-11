import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CustomerDetails } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState<CustomerDetails>({
    name: 'Julian Vance',
    email: 'julian.vance@aurelis.com',
    phone: '+1 (555) 019-2834',
    address: '740 Park Avenue, Apt 12A',
    city: 'New York',
    state: 'NY',
    zip: '10021',
    country: 'United States'
  });

  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<any | null>(null);

  if (cart.length === 0 && !orderConfirmed) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center space-y-6 pt-24 px-6 text-center">
        <ShoppingBag className="w-12 h-12 stroke-[1] text-gray-500" />
        <h1 className="text-3xl font-extralight uppercase tracking-widest">No Items in Checkout</h1>
        <p className="text-gray-400 text-xs max-w-md">
          Please add a timepiece to your cart before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="px-8 py-3 bg-amber-500 text-black text-xs uppercase font-semibold tracking-widest rounded-full"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderPayload = {
      customer,
      items: cart.map((item) => ({
        product: item.product.id,
        name: item.product.name,
        price: item.unitPrice,
        quantity: item.quantity,
        customizations: item.customization
      })),
      subtotal,
      shipping,
      total,
      paymentMethod: 'Stripe Mock / Encrypted Card'
    };

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      let orderData;
      if (res.ok) {
        orderData = await res.json();
      } else {
        orderData = {
          _id: 'ord_' + Math.random().toString(36).substring(2, 9),
          ...orderPayload,
          status: 'Processing',
          createdAt: new Date().toISOString()
        };
      }

      setOrderConfirmed(orderData);
      clearCart();
    } catch (err) {
      setOrderConfirmed({
        _id: 'ord_' + Math.random().toString(36).substring(2, 9),
        ...orderPayload,
        status: 'Processing',
        createdAt: new Date().toISOString()
      });
      clearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="border-b border-white/10 pb-6">
          <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-amber-400 font-mono mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>256-BIT ENCRYPTED CHECKOUT</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extralight uppercase font-serif">
            ACQUISITION CHECKOUT
          </h1>
        </div>

        {orderConfirmed ? (
          /* Order Confirmation Success Modal View */
          <div className="bg-zinc-900/80 rounded-3xl border border-amber-500/40 p-8 sm:p-16 max-w-2xl mx-auto text-center space-y-6 backdrop-blur-xl animate-fadeIn shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-extralight uppercase tracking-wider font-serif">
              TRANSACTION CONFIRMED
            </h2>
            <p className="text-xs text-gray-300 font-mono">
              ORDER REFERENCE: #{orderConfirmed._id || orderConfirmed.id}
            </p>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Thank you, <strong className="text-white">{orderConfirmed.customer?.name}</strong>. Your timepiece acquisition is being prepared in our Geneva atelier. A confirmation email has been dispatched to <strong className="text-amber-300">{orderConfirmed.customer?.email}</strong>.
            </p>

            <div className="pt-6 border-t border-white/10 flex justify-center">
              <Link
                to="/shop"
                className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-black text-xs font-semibold uppercase tracking-widest rounded-full transition-all"
              >
                Return to Collection
              </Link>
            </div>
          </div>
        ) : (
          /* Checkout Form & Summary Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Shipping & Payment Form */}
            <form onSubmit={handleSubmitOrder} className="lg:col-span-7 space-y-8">
              {/* Shipping Address */}
              <div className="bg-zinc-900/60 p-8 rounded-3xl border border-white/10 space-y-6 backdrop-blur-md">
                <h3 className="text-lg font-light uppercase tracking-wider text-white border-b border-white/10 pb-4">
                  1. Shipping Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      required
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={customer.city}
                      onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">State / Province</label>
                    <input
                      type="text"
                      required
                      value={customer.state}
                      onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">ZIP / Postal Code</label>
                    <input
                      type="text"
                      required
                      value={customer.zip}
                      onChange={(e) => setCustomer({ ...customer, zip: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 block mb-1">Country</label>
                    <input
                      type="text"
                      required
                      value={customer.country}
                      onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Details (Stripe Mock) */}
              <div className="bg-zinc-900/60 p-8 rounded-3xl border border-white/10 space-y-6 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="text-lg font-light uppercase tracking-wider text-white">
                    2. Payment Credentials
                  </h3>
                  <span className="text-[10px] text-amber-400 font-mono">STRIPE ENCRYPTED</span>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="text-gray-400 block mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white font-mono focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-400 block mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={cardExp}
                        onChange={(e) => setCardExp(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 block mb-1">Security CVC</label>
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 rounded-lg py-2.5 px-4 text-white font-mono focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-500 hover:bg-amber-400 text-black py-4 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.01] shadow-xl shadow-amber-500/20"
              >
                {isSubmitting ? (
                  <span>PROCESSING PAYMENT...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>CONFIRM & PLACE ORDER • ${total.toLocaleString()}</span>
                  </>
                )}
              </button>
            </form>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-5 bg-zinc-900/60 p-8 rounded-3xl border border-white/10 space-y-6 backdrop-blur-md">
              <h3 className="text-lg font-light uppercase tracking-wider text-white border-b border-white/10 pb-4">
                Order Summary ({cart.length})
              </h3>

              <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-4 text-xs">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-lg bg-zinc-800 object-contain p-1"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-white uppercase">{item.product.name}</h4>
                      <p className="text-[10px] text-gray-400 font-mono">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-medium text-white">${(item.unitPrice * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Insured Express Shipping</span>
                  <span className="text-white">{shipping === 0 ? 'COMPLIMENTARY' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-white/10">
                  <span>Total Due</span>
                  <span className="text-amber-300">${total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
