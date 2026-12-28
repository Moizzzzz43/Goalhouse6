import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const ShopContext = createContext(null);
export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem('goalhouse-cart')) || []; } catch { return []; } });
  useEffect(() => { localStorage.setItem('goalhouse-cart', JSON.stringify(cart)); }, [cart]);
  const addToCart = (product, size) => setCart(current => {
    const found = current.find(item => item.id === product.id && item.size === size);
    return found ? current.map(item => item.id === product.id && item.size === size ? {...item, quantity:item.quantity+1} : item) : [...current,{...product,size,quantity:1}];
  });
  const changeQuantity = (id,size,delta) => setCart(current => current.map(item => item.id===id && item.size===size ? {...item,quantity:Math.max(1,item.quantity+delta)} : item));
  const removeFromCart = (id,size) => setCart(current => current.filter(item => !(item.id===id && item.size===size)));
  const clearCart = () => setCart([]);
  const itemCount = useMemo(() => cart.reduce((sum,item)=>sum+item.quantity,0),[cart]);
  const subtotal = useMemo(() => cart.reduce((sum,item)=>sum+item.price*item.quantity,0),[cart]);
  const delivery = subtotal === 0 || subtotal >= 10000 ? 0 : 250;
  return <ShopContext.Provider value={{cart,addToCart,changeQuantity,removeFromCart,clearCart,itemCount,subtotal,delivery,total:subtotal+delivery}}>{children}</ShopContext.Provider>;
}
export const useShop = () => useContext(ShopContext);
