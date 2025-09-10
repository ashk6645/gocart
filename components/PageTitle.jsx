'use client'
import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/useIntersectionObserver'

const PageTitle = ({ heading, text, path = "/", linkText, level = 1 }) => {
    const { ref, className } = useScrollAnimation('animate-slide-up')
    
    const HeadingTag = `h${level}`

    return (
        <div ref={ref} className={`my-6 transition-all duration-500 ${className}`}>
            <HeadingTag className="text-2xl font-semibold text-slate-800 mb-2">
                {heading}
            </HeadingTag>
            <div className="flex items-center gap-3 flex-wrap">
                <p className="text-slate-600">{text}</p>
                {linkText && (
                    <Link 
                        href={path} 
                        className="flex items-center gap-1 text-green-600 text-sm hover:text-green-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:rounded group"
                        aria-label={`${linkText} - Navigate to ${path}`}
                    >
                        {linkText} 
                        <ArrowRightIcon 
                            size={14} 
                            className="group-hover:translate-x-1 transition-transform duration-200" 
                        />
                    </Link>
                )}
            </div>
        </div>
    )
}

export default PageTitle