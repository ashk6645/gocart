'use client'
import Counter from "@/components/Counter";
import OrderSummary from "@/components/OrderSummary";
import PageTitle from "@/components/PageTitle";
import { deleteItemFromCart } from "@/lib/features/cart/cartSlice";
import { Trash2Icon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useCart } from "@/hooks/useCart";
import { formatCurrency } from "@/lib/utils";

export default function Cart() {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';
    
    const { cartItems, deleteItem } = useCart();
    const products = useSelector(state => state.product.list);

    // Memoize cart calculations for better performance
    const cartData = useMemo(() => {
        let totalPrice = 0;
        const cartArray = [];
        
        for (const [productId, quantity] of Object.entries(cartItems)) {
            const product = products.find(p => p.id === productId);
            if (product) {
                cartArray.push({
                    ...product,
                    quantity,
                });
                totalPrice += product.price * quantity;
            }
        }
        
        return { cartArray, totalPrice };
    }, [cartItems, products]);

    const handleDeleteItemFromCart = useCallback((productId) => {
        deleteItem(productId);
    }, [deleteItem]);

    return cartData.cartArray.length > 0 ? (
        <div className="min-h-screen mx-6 text-slate-800 animate-fade-in">

            <div className="max-w-7xl mx-auto ">
                {/* Title */}
                <PageTitle heading="My Cart" text="items in your cart" linkText="Add more" />

                <div className="flex items-start justify-between gap-5 max-lg:flex-col">

                    <div className="w-full max-w-4xl overflow-x-auto">
                        <table className="w-full text-slate-600 table-auto">
                            <thead>
                                <tr className="max-sm:text-sm border-b border-slate-200">
                                    <th className="text-left py-3">Product</th>
                                    <th className="py-3">Quantity</th>
                                    <th className="py-3">Total Price</th>
                                    <th className="max-md:hidden py-3">Remove</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartData.cartArray.map((item, index) => (
                                    <tr 
                                        key={item.id} 
                                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200"
                                        style={{animationDelay: `${index * 0.1}s`}}
                                    >
                                        <td className="py-4">
                                            <div className="flex gap-3 items-center">
                                                <div className="flex-shrink-0 bg-gradient-to-br from-slate-100 to-slate-200 size-18 rounded-lg flex items-center justify-center overflow-hidden">
                                                    <Image 
                                                        src={item.images[0]} 
                                                        className="h-14 w-auto object-contain" 
                                                        alt={`${item.name} product image`}
                                                        width={45} 
                                                        height={45}
                                                        loading="lazy"
                                                    />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <h3 className="max-sm:text-sm font-medium text-slate-800 truncate">{item.name}</h3>
                                                    <p className="text-xs text-slate-500 capitalize">{item.category}</p>
                                                    <p className="text-sm font-semibold text-green-600">{formatCurrency(item.price, currency)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center py-4">
                                            <Counter productId={item.id} />
                                        </td>
                                        <td className="text-center py-4 font-semibold">
                                            {formatCurrency(item.price * item.quantity, currency)}
                                        </td>
                                        <td className="text-center max-md:hidden py-4">
                                            <button 
                                                onClick={() => handleDeleteItemFromCart(item.id)} 
                                                className="text-red-500 hover:bg-red-50 p-2.5 rounded-full active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                                                aria-label={`Remove ${item.name} from cart`}
                                            >
                                                <Trash2Icon size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <OrderSummary totalPrice={cartData.totalPrice} items={cartData.cartArray} />
                </div>
            </div>
        </div>
    ) : (
        <div className="min-h-[80vh] mx-6 flex items-center justify-center text-slate-400 animate-fade-in">
            <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                    <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
                    </svg>
                </div>
                <h1 className="text-2xl sm:text-4xl font-semibold mb-2">Your cart is empty</h1>
                <p className="text-slate-500 mb-6">Add some products to get started</p>
                <a 
                    href="/shop" 
                    className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                >
                    Continue Shopping
                </a>
            </div>
        </div>
    )
}