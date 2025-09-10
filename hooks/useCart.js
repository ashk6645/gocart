'use client'
import { useSelector, useDispatch } from 'react-redux'
import { useCallback, useMemo } from 'react'
import { addToCart, removeFromCart, deleteItemFromCart } from '@/lib/features/cart/cartSlice'

export const useCart = () => {
    const cartItems = useSelector(state => state.cart.cartItems)
    const total = useSelector(state => state.cart.total)
    const dispatch = useDispatch()

    const addItem = useCallback((productId) => {
        dispatch(addToCart({ productId }))
    }, [dispatch])

    const removeItem = useCallback((productId) => {
        dispatch(removeFromCart({ productId }))
    }, [dispatch])

    const deleteItem = useCallback((productId) => {
        dispatch(deleteItemFromCart({ productId }))
    }, [dispatch])

    const getItemQuantity = useCallback((productId) => {
        return cartItems[productId] || 0
    }, [cartItems])

    const isItemInCart = useCallback((productId) => {
        return Boolean(cartItems[productId])
    }, [cartItems])

    const cartItemsArray = useMemo(() => {
        return Object.entries(cartItems).map(([productId, quantity]) => ({
            productId,
            quantity
        }))
    }, [cartItems])

    const isEmpty = useMemo(() => total === 0, [total])

    return {
        cartItems,
        total,
        addItem,
        removeItem,
        deleteItem,
        getItemQuantity,
        isItemInCart,
        cartItemsArray,
        isEmpty
    }
}
