import { createContext, useState } from "react";

// create context for share data
export const CartContext = createContext();

export const CartProvider = ({children})=>{
    const [cart,setCart] = useState([]);
    
    const addToCart = (product)=>{
        setCart(()=>[...cart,product])
    }
    return (
        <CartContext.Provider value={{cart,addToCart}}>
            {children}
        </CartContext.Provider>
    )
}