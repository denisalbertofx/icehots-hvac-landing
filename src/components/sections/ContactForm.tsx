"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "../ui/Button";

const formSchema = z.object({
    name: z.string().min(2, "Name is too short"),
    phone: z.string().min(10, "Phone number is invalid"),
    email: z.string().email("Invalid email address"),
    problem: z.string().min(5, "Please describe the problem"),
});

type FormData = z.infer<typeof formSchema>;

export const ContactForm = ({ onSuccess }: { onSuccess?: () => void }) => {
    const { t, language } = useLanguage(); // Get language from context
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);

        try {
            // Prepare data for GHL webhook
            const webhookData = {
                // Contact fields
                firstName: data.name,
                phone: data.phone,
                email: data.email,

                // Custom field for problem description
                customField: {
                    "AC - Problem Description": data.problem
                },

                // Source tracking for funnel segmentation
                source: "icehots-landing-hvac",
                page: "emergency-ac-repair-las-vegas",

                // Additional metadata - FIXED: now uses language from context
                timestamp: new Date().toISOString(),
                language: language // This will be exactly "en" or "es"
            };

            // Send to GHL Webhook
            const ghlWebhookUrl = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL ||
                'https://services.leadconnectorhq.com/hooks/SB1UQGV9x7wWzgJVwBW1/webhook-trigger/90da048b-fb70-4b2e-bc8c-df8eebb2a235';

            if (!ghlWebhookUrl) {
                console.warn('GHL Webhook URL not configured. Set NEXT_PUBLIC_GHL_WEBHOOK_URL in .env.local');
                // For development, just log the data
                console.log('Would send to GHL:', webhookData);
            } else {
                const response = await fetch(ghlWebhookUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(webhookData),
                });

                if (!response.ok) {
                    throw new Error('Webhook submission failed');
                }
            }

            setIsSuccess(true);
            reset();

            if (onSuccess) {
                setTimeout(onSuccess, 3000);
            }
        } catch (error) {
            console.error('Form submission error:', error);
            alert(t.form.error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {t.form.success}
                </h3>
                <p className="text-gray-600">
                    We will contact you at the number provided.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.form.name}
                </label>
                <input
                    {...register("name")}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                />
                {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.form.phone}
                </label>
                <input
                    {...register("phone")}
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="(725) 555-0123"
                />
                {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.form.email}
                </label>
                <input
                    {...register("email")}
                    type="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                />
                {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {t.form.problem}
                </label>
                <textarea
                    {...register("problem")}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    placeholder="AC is blowing warm air..."
                />
                {errors.problem && (
                    <p className="text-red-500 text-sm mt-1">{errors.problem.message}</p>
                )}
            </div>

            <Button
                type="submit"
                className="w-full"
                isLoading={isSubmitting}
            >
                {t.form.submit}
            </Button>
        </form>
    );
};
