import { Link } from 'react-router-dom';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import JerseyArt from './JerseyArt';
import { money } from '../data/products';
export default function ProductCard({ product }) { return <article className="product-card">
 <Link to={`/product/${product.id}`} className="product-visual"><span className="product-tag">{product.tag}</span><JerseyArt product={product}/><span className="quick-view">Quick view <ArrowUpRight size={15}/></span></Link>
 <div className="product-info"><div><p className="eyebrow">{product.club}</p><Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link><p className="player-line">{product.player} · #{product.number}</p></div><strong>{money(product.price)}</strong></div>
 </article>; }