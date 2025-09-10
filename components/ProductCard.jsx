'use client'
import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ProductCard = ({ product }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    // calculate the average rating of the product
    const rating = Math.round(product.rating.reduce((acc, curr) => acc + curr.rating, 0) / product.rating.length);

    return (
        <Link 
            href={`/product/${product.id}`} 
            className="group max-xl:mx-auto animate-fade-in hover:scale-105 transition-all duration-300 hover:shadow-lg rounded-lg"
            aria-label={`View details for ${product.name}, rated ${rating} stars, priced at ${currency}${product.price}`}
        >
            <div className='bg-gradient-to-br from-gray-50 to-gray-100 h-40 sm:w-60 sm:h-68 rounded-lg flex items-center justify-center overflow-hidden group-hover:shadow-md transition-all duration-300'>
                <Image 
                    width={500} 
                    height={500} 
                    className='max-h-30 sm:max-h-40 w-auto group-hover:scale-110 transition-transform duration-500 ease-out' 
                    src={product.images[0]} 
                    alt={`${product.name} product image`}
                    loading="lazy"
                />
            </div>
            <div className='flex justify-between gap-3 text-sm text-slate-800 pt-3 max-w-60'>
                <div className="flex-1">
                    <h3 className="font-medium group-hover:text-green-600 transition-colors duration-200 line-clamp-1">
                        {product.name}
                    </h3>
                    <div className='flex items-center gap-1 mt-1'>
                        <div className="flex" role="img" aria-label={`Rating: ${rating} out of 5 stars`}>
                            {Array(5).fill('').map((_, index) => (
                                <StarIcon 
                                    key={index} 
                                    size={14} 
                                    className='text-transparent transition-colors duration-200' 
                                    fill={rating >= index + 1 ? "#10b981" : "#D1D5DB"} 
                                />
                            ))}
                        </div>
                        <span className="text-xs text-gray-500 ml-1">({product.rating.length})</span>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-semibold text-lg group-hover:text-green-600 transition-colors duration-200">
                        {currency}{product.price}
                    </p>
                </div>
            </div>
        </Link>
    )
}

export default ProductCard