"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ShieldCheck, Clock, ThumbsUp } from "lucide-react";

export const TrustBar = () => {
    const { t } = useLanguage();

    const items = [
        { icon: Clock, text: t.trust.available },
        { icon: ShieldCheck, text: t.trust.licensed },
        { icon: ThumbsUp, text: t.trust.guarantee },
    ];

    return (
        <div className="bg-white border-b border-gray-100 py-6 shadow-sm relative z-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center md:justify-around gap-6 md:gap-12">
                    {items.map((item, index) => (
                        <div key={index} className="flex items-center gap-3 text-gray-700 font-medium">
                            <div className="p-2 bg-blue-50 text-trust rounded-full">
                                <item.icon size={24} />
                            </div>
                            <span className="text-lg">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
