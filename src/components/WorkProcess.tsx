"use client";

import { motion } from "framer-motion";
import { MessageCircle, Search, FileCheck, Key } from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { processSteps } from "@/lib/data";

const iconMap = [MessageCircle, Search, FileCheck, Key];

export default function WorkProcess() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Как я работаю"
            subtitle="Прозрачный и эффективный процесс сотрудничества. Всего 4 шага к вашей успешной сделке."
          />
        </AnimatedSection>

        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-gold/20 via-gold to-gold/20 -translate-y-1/2" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {processSteps.map((step, index) => {
              const Icon = iconMap[index];
              return (
                <AnimatedSection key={step.step} delay={index * 0.15}>
                  <div className="relative flex flex-col items-center text-center group">
                    {/* Step number */}
                    <div className="relative mb-6">
                      <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center group-hover:bg-gold/10 transition-colors duration-300">
                        <Icon className="w-8 h-8 text-gold-dark group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      {/* Circle indicator */}
                      <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gold text-white text-sm font-bold flex items-center justify-center shadow-lg">
                        {step.step}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-dark mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}