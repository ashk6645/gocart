'use client'
import { addToCart, removeFromCart } from "@/lib/features/cart/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { useCallback, useMemo } from "react";
import { MinusIcon, PlusIcon } from "lucide-react";

const Counter = ({ productId }) => {

    const cartItems = useSelector(state => state.cart.cartItems);
    const dispatch = useDispatch();

    const quantity = useMemo(() => cartItems[productId] || 0, [cartItems, productId]);

    const addToCartHandler = useCallback(() => {
        dispatch(addToCart({ productId }))
    }, [dispatch, productId]);

    const removeFromCartHandler = useCallback(() => {
        dispatch(removeFromCart({ productId }))
    }, [dispatch, productId]);

    return (
        <div className="inline-flex items-center gap-1 sm:gap-3 px-4 py-2 rounded-lg border-2 border-slate-200 max-sm:text-sm text-slate-600 bg-white hover:border-green-500 transition-all duration-200 shadow-sm">
            <button 
                onClick={removeFromCartHandler} 
                className="p-1 hover:bg-red-50 hover:text-red-600 rounded transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-red-500/20"
                disabled={quantity <= 0}
                aria-label="Decrease quantity"
            >
                <MinusIcon size={16} />
            </button>
            <span className="p-1 min-w-[2rem] text-center font-medium" aria-label={`Quantity: ${quantity}`}>
                {quantity}
            </span>
            <button 
                onClick={addToCartHandler} 
                className="p-1 hover:bg-green-50 hover:text-green-600 rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                aria-label="Increase quantity"
            >
                <PlusIcon size={16} />
            </button>
        </div>
    )
}

export default Counter