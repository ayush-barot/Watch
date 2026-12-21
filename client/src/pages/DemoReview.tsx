import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function DemoReview() {
  const { cart, total, shipping, openCart } = useCart();
  return (
    <section className="mx-auto max-w-2xl px-6 pt-36 pb-24">
      <p className="text-xs tracking-[.3em] text-amber-300">AURELIS / DEMO</p>
      <h1 className="my-6 text-4xl font-light">{cart.length ? 'Review your selection' : 'Your bag is empty'}</h1>
      <p className="text-stone-400">This is a portfolio preview. No order will be placed and no payment is required.</p>
      {cart.map(({ product, quantity, unitPrice, customization }, i) => (
        <div key={i} className="flex justify-between gap-4 border-b border-white/15 py-6">
          <div>{quantity} × {product.name}
            {customization && <p className="text-sm text-stone-400">{[customization.caseMaterial, customization.dialColor, customization.strap].join(' · ')}</p>}
          </div>
          <span>{usd.format(quantity * unitPrice)}</span>
        </div>
      ))}
      {cart.length > 0 && <>
        <p className="mt-6">Shipping · {usd.format(shipping)}</p>
        <p className="my-3 text-xl text-amber-200">Total · {usd.format(total)}</p>
        <button className="underline" onClick={openCart}>Edit bag</button>
      </>}
      <Link className="block mt-8 bg-amber-200 text-black text-center rounded-full p-4" to="/shop">Explore the collection</Link>
    </section>
  );
}
