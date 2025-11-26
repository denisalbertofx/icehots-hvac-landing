"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "../ui/Button";
import { motion } from "framer-motion";
import { Phone, Clock, ShieldCheck } from "lucide-react";
import { CoolAirBackground } from "../decorative/CoolAirBackground";

interface HeroProps {
    onOpenModal: () => void;
}

export const Hero = ({ onOpenModal }: HeroProps) => {
    const { t } = useLanguage();

    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden text-white">
            {/* Animated Cool Air Background */}
            <CoolAirBackground />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-hover px-4 py-2 rounded-full mb-6 border border-primary/30 backdrop-blur-sm">
                        <Clock size={18} />
                        <span className="font-semibold uppercase tracking-wide text-sm">{t.hero.urgent}</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading mb-6 leading-tight">
                        {t.hero.title}
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        {t.hero.subtitle}
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <Button
                            size="lg"
                            onClick={onOpenModal}
                            className="w-full md:w-auto text-xl px-10 py-5 shadow-orange-500/20"
                        >
                            {t.hero.cta}
                        </Button>

                        <a
                            href="tel:7257653360"
                            className="flex items-center gap-3 text-white hover:text-primary transition-colors px-6 py-4 rounded-full border border-white/20 hover:bg-white/5 w-full md:w-auto justify-center"
                        >
                            <div className="bg-white/10 p-2 rounded-full">
                                <Phone size={24} />
                            </div>
                            <span className="text-xl font-semibold">(725) 765-3360</span>
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm md:text-base text-gray-400">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="text-trust" />
                            <span>{t.trust.licensed}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="text-primary" />
                            <span>{t.trust.available}</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
