import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import StoreProvider from "@/app/StoreProvider";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
    title: "GoCart - Shop Smarter | Multi-vendor E-commerce Platform",
    description: "Discover the latest gadgets and products from trusted vendors on GoCart. Shop smartphones, electronics, and more with secure payments and fast shipping.",
    keywords: "e-commerce, gadgets, electronics, shopping, multi-vendor, online store",
    openGraph: {
        title: "GoCart - Shop Smarter",
        description: "Your ultimate destination for the latest gadgets and smart shopping",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "GoCart - Shop Smarter",
        description: "Your ultimate destination for the latest gadgets and smart shopping",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="theme-color" content="#10b981" />
            </head>
            <body className={`${outfit.className} antialiased`}>
                <a 
                    href="#main-content" 
                    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-green-600 text-white px-4 py-2 rounded z-50"
                >
                    Skip to main content
                </a>
                <StoreProvider>
                    <Toaster 
                        position="top-right"
                        toastOptions={{
                            duration: 4000,
                            style: {
                                background: '#363636',
                                color: '#fff',
                            },
                            success: {
                                style: {
                                    background: '#10b981',
                                },
                            },
                            error: {
                                style: {
                                    background: '#ef4444',
                                },
                            },
                        }}
                    />
                    <main id="main-content">
                        {children}
                    </main>
                </StoreProvider>
            </body>
        </html>
    );
}
