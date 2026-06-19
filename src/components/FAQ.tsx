"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { faqItems } from "@/lib/data";

function AccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border/50 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-6 text-left group"
      >
        <span className="text-base font-semibold text-dark group-hover:text-gold-dark transition-colors pr-4">
          {question}
        </span>
        <span className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-gold/10 transition-colors">
          {isOpen ? (
            <Minus className="w-4 h-4 text-gold-dark" />
          ) : (
            <Plus className="w-4 h-4 text-gold-dark" />
          )}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted-foreground leading-relaxed pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-secondary/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left */}
          <AnimatedSection>
            <SectionHeader
              title="Часто задаваемые вопросы"
              subtitle="Ответы на самые популярные вопросы о сотрудничестве и сделках с недвижимостью."
              centered={false}
            />
            <div className="hidden lg:block mt-8">
              <div className="w-full aspect-[4/3] rounded-2xl image-placeholder flex items-center justify-center">
                <div className="text-center text-white/80">
                  <div className="w-20 h-20 rounded-full bg-white/20 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl">?</span>
                  </div>
                  <p className="font-medium">Остались вопросы?</p>
                  <p className="text-sm text-white/60 mt-1">
                    Свяжитесь со мной — я отвечу на всё
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Accordion */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-border/30">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}