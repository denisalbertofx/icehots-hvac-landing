"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Phone, Truck, Snowflake } from "lucide-react";
import { motion } from "framer-motion";

export const HowItWorks = () => {
    const { t } = useLanguage();

    const steps = [
        {
            icon: Phone,
            title: t.howItWorks.step1.title,
            desc: t.howItWorks.step1.desc,
            color: "bg-orange-100 text-orange-600",
        },
        {
            icon: Truck,
            title: t.howItWorks.step2.title,
            desc: t.howItWorks.step2.desc,
            color: "bg-blue-100 text-blue-600",
        },
        {
            icon: Snowflake,
            title: t.howItWorks.step3.title,
            desc: t.howItWorks.step3.desc,
            color: "bg-cyan-100 text-cyan-600",
        },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">
                        {t.howItWorks.title}
                    </h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow"
                        >
                            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${step.color}`}>
                                <step.icon size={40} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-600">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
