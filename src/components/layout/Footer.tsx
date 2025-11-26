"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";

export const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-gray-900 text-gray-400 py-8">
            <div className="container mx-auto px-4 text-center">
                {/* Subtle logo in footer */}
                <div className="flex justify-center mb-4">
                    <Image
                        src="/images/ice-hots-logo.png"
                        alt="Ice Hot's HVAC"
                        width={120}
                        height={40}
                        className="opacity-70"
                    />
                </div>
                <p className="mb-4">{t.footer.copyright}</p>
                <div className="flex justify-center gap-6 text-sm">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};
