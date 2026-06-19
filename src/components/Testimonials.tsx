"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  const testimonial = testimonials[current];

  return (
    <section className="section-padding bg-gradient-to-br from-dark to-dark-light text-white overflow-hidden">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Отзывы клиентов"
            subtitle="Что говорят те, кто уже доверил мне сделку с недвижимостью"
            goldAccent={false}
          />
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          {/* Testimonials carousel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative"
            >
              {/* Quote icon */}
              <div className="absolute -top-6 -left-2 text-gold/20">
                <Quote className="w-16 h-16" />
              </div>

              <div className="flex flex-col items-center text-center px-4 py-8">
                {/* Avatar placeholder */}
                <div className="w-20 h-20 rounded-full bg-gold/20 border-2 border-gold/30 flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-gold">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-gold text-gold"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mb-8">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author */}
                <h4 className="text-lg font-bold text-white">
                  {testimonial.name}
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors text-white/60 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-gold w-8"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors text-white/60 hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}