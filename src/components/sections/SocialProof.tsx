"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Star } from "lucide-react";

export const SocialProof = () => {
    const { t } = useLanguage();

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-12">
                    {t.socialProof.title}
                </h2>

                {/* Logos Grid */}
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Placeholders for logos - In production, replace with Image components */}
                    <div className="text-2xl font-bold text-gray-400 flex items-center gap-2">
                        <span className="text-red-500">Yelp</span>
                        <div className="flex text-red-500">
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                        </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-400 flex items-center gap-2">
                        <span className="text-blue-500">Google</span>
                        <div className="flex text-yellow-400">
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                            <Star size={16} fill="currentColor" />
                        </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-400">HomeAdvisor</div>
                </div>

                {/* Testimonials */}
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="bg-gray-50 p-6 rounded-xl text-left border border-gray-100">
                        <div className="flex text-yellow-400 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={20} fill="currentColor" />
                            ))}
                        </div>
                        <p className="text-gray-700 mb-4 italic">
                            &quot;Saved us in the middle of July! The tech was here in 45 minutes and fixed the capacitor immediately.&quot;
                        </p>
                        <p className="font-bold text-gray-900">- Sarah M., Las Vegas</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl text-left border border-gray-100">
                        <div className="flex text-yellow-400 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={20} fill="currentColor" />
                            ))}
                        </div>
                        <p className="text-gray-700 mb-4 italic">
                            &quot;Professional, fast, and fair pricing. Highly recommend Ice Hot&apos;s for any AC emergency.&quot;
                        </p>
                        <p className="font-bold text-gray-900">- David R., Henderson</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
