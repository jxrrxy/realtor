"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Services from "@/components/Services";
import WhyChooseMe from "@/components/WhyChooseMe";

import SuccessStories from "@/components/SuccessStories";
import Testimonials from "@/components/Testimonials";
import WorkProcess from "@/components/WorkProcess";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/data";

export default function Home() {
  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.style.setProperty(
        "--scroll-y",
        `${window.scrollY}`
      );
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="relative overflow-hidden">
      <Header />
      <Hero />
      <AboutMe />
      <Services />
      <WhyChooseMe />

      <SuccessStories />
      <Testimonials />
      <WorkProcess />
      <FAQ />
      <Footer />

      {/* Fixed WhatsApp button */}
      <motion.a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300"
        aria-label="Написать в WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </motion.a>
    </main>
  );
}
