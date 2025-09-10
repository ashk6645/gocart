'use client'
import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";

export default function PublicLayout({ children }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null; // Prevent hydration mismatch
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Banner />
            <header role="banner">
                <Navbar />
            </header>
            <main role="main" className="flex-1 animate-fade-in">
                {children}
            </main>
            <footer role="contentinfo">
                <Footer />
            </footer>
        </div>
    );
}
