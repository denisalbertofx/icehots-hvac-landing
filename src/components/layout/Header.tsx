"use client";

import React, { useState, useEffect } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Phone } from "lucide-react";
import Image from "next/image";

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo removed - no distractions on emergency landing page */}

                <div className="flex items-center gap-4">
                    <a
                        href="tel:7257653360"
                        className={`hidden md:flex items-center gap-2 font-bold ${isScrolled ? "text-gray-800" : "text-white"
                            }`}
                    >
                        <Phone size={20} />
                        (725) 765-3360
                    </a>
                    <LanguageSwitcher />
                </div>
            </div>
        </header>
    );
};
