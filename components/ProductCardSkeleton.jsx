'use client'

const ProductCardSkeleton = () => {
    return (
        <div className="animate-pulse max-xl:mx-auto">
            <div className="bg-gray-200 h-40 sm:w-60 sm:h-68 rounded-lg skeleton"></div>
            <div className="flex justify-between gap-3 pt-3 max-w-60">
                <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded skeleton mb-2"></div>
                    <div className="flex gap-1">
                        {Array(5).fill('').map((_, index) => (
                            <div key={index} className="w-3 h-3 bg-gray-200 rounded skeleton"></div>
                        ))}
                    </div>
                </div>
                <div className="text-right">
                    <div className="h-6 w-16 bg-gray-200 rounded skeleton"></div>
                </div>
            </div>
        </div>
    )
}

export default ProductCardSkeleton
