'use client'

const Loading = () => {

    return (
        <div className='flex flex-col items-center justify-center min-h-[60vh] space-y-4 animate-fade-in'>
            <div className='relative'>
                <div className='w-12 h-12 rounded-full border-4 border-gray-200 border-t-green-500 animate-spin'></div>
                <div className='absolute inset-0 w-12 h-12 rounded-full border-4 border-transparent border-t-green-300 animate-spin animate-delay-300 opacity-60'></div>
            </div>
            <div className='text-center'>
                <p className='text-slate-600 font-medium animate-pulse'>Loading...</p>
                <p className='text-sm text-slate-400 mt-1'>Please wait while we fetch your data</p>
            </div>
        </div>
    )
}

export default Loading