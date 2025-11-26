"use client";

import React, { useState } from "react";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SocialProof } from "@/components/sections/SocialProof";
import { Modal } from "@/components/ui/Modal";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { Phone } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const LandingPageContent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />

      <main className="flex-grow">
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <TrustBar />
        <HowItWorks />
        <SocialProof />
      </main>

      <Footer />

      {/* Sticky Mobile CTA */}
      <AnimatePresence>
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 md:hidden z-30 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]"
        >
          <Button
            className="flex-1 shadow-none"
            onClick={() => setIsModalOpen(true)}
          >
            {t.hero.cta}
          </Button>
          <a
            href="tel:7257653360"
            className="flex items-center justify-center w-14 bg-green-500 text-white rounded-full shadow-lg"
          >
            <Phone size={24} />
          </a>
        </motion.div>
      </AnimatePresence>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={t.form.title}
      >
        <ContactForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default function Home() {
  return (
    <LanguageProvider>
      <LandingPageContent />
    </LanguageProvider>
  );
}
