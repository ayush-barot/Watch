import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Heart, Plus } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { series } from '../data/collection';
import './maison.css';

export function HomePage(){
 const {products}=useProducts();
 const {toggleWishlist,isInWishlist}=useWishlist();
 const {addToCart}=useCart();
 const [index,set]=useState(0);
 const slides=[8,10,11,12,9].map(i=>products[i]).filter(Boolean);
 const watch=slides[index]||products[0];
 if(!watch)return <Link to="/shop">Collection</Link>;
 const name=watch.name.replace('AURELIS ','');
 const url='/product/'+watch.slug;
 return <div className="maison">
 <section className="showcase"><div className="stage">
 <div className="intro"><small>Collection N° 0{index+1}　/　05</small>
 <h1>The <em>{name}</em></h1>
 <p>{watch.description}</p>
 <Link className="discover" to={url}>Discover watch <ArrowRight size={17}/></Link>
 </div>
 <Link className="piece" to={url}><img key={watch.id} src={watch.images[0]} alt={watch.name}/></Link>
 <aside><div><small>01　/　Case</small><h3>{watch.materials[0]}</h3><p>{watch.specifications.caseDiameter} · Sapphire crystal</p></div>
 <Link className="round" to={url} aria-label="Watch details"><ArrowRight/></Link>
 <div><small>02　/　Movement</small><h3>{watch.specifications.movement}</h3><p>{watch.specifications.powerReserve} power reserve</p></div></aside>
 <div className="pager"><button aria-label="Previous watch" onClick={()=>set((index+4)%5)}><ArrowLeft size={16}/></button>{slides.map((s,i)=><button key={s.id} aria-label={s.name} aria-pressed={i===index} onClick={()=>set(i)}><i/></button>)}<button aria-label="Next watch" onClick={()=>set((index+1)%5)}><ArrowRight size={16}/></button></div>
 </div></section>
 <div className="ribbon">{['Automatic movements','Sapphire crystal','Five collections','Bespoke studio'].map(x=><span key={x}>✦　{x}</span>)}</div>
 <section className="families"><h2>Shop by category</h2><div>{[...series,'All'].map((s,i)=>{
 const p=products[i===5?6:i+8]||watch;
 return <Link key={s} to={s==='All'?'/shop':'/shop?category='+s}><img alt="" src={p.images[0]}/>{s==='All'?'All watches':s}</Link>})}</div></section>
 <section className="edit"><div className="titlebar"><h2>Recommended for you</h2><Link to="/shop">View all {products.length} ↗</Link></div>
 <div className="picks">{[14,2,12,18].map(i=>products[i]).filter(Boolean).map(p=><article key={p.id}>
 <button className="save" aria-label={'Save '+p.name} aria-pressed={isInWishlist(p.id)} onClick={()=>toggleWishlist(p)}><Heart size={18} fill={isInWishlist(p.id)?'currentColor':'none'}/></button>
 <Link to={'/product/'+p.slug}><img src={p.images[0]} alt={p.name}/><small>{p.category}</small><h3>{p.name.replace('AURELIS ','')}</h3></Link>
 <button className="buy" onClick={()=>addToCart(p,1)}>Add to bag <Plus size={14}/> ${p.price.toLocaleString('en-US')}</button></article>)}</div></section>
 <section className="edit"><h2>The collector’s edit</h2><div className="features">{[9,11,15].map(i=>products[i]).filter(Boolean).map(p=><Link key={p.id} to={'/product/'+p.slug}><img src={p.images[0]} alt=""/><h3>{p.name.replace('AURELIS ','')} ↗</h3></Link>)}</div></section>
 </div>
}