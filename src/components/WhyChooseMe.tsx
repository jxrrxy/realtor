"use client";

import {
  UserCheck,
  FileSearch,
  Star,
  Handshake,
  Clock,
  Receipt,
} from "lucide-react";
import AnimatedSection, { SectionHeader } from "@/components/AnimatedSection";
import { whyChooseMe } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  userCheck: UserCheck,
  fileSearch: FileSearch,
  star: Star,
  handshake: Handshake,
  clock: Clock,
  receipt: Receipt,
};

export default function WhyChooseMe() {
  return (
    <section id="why-me" className="section-padding bg-white">
      <div className="container-custom">
        <AnimatedSection>
          <SectionHeader
            title="Почему выбирают меня"
            subtitle="Я предлагаю не просто услуги риелтора — я обеспечиваю полную безопасность, комфорт и выгоду в каждой сделке."
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseMe.map((item, index) => {
            const Icon = iconMap[item.icon] || Star;
            return (
              <AnimatedSection key={item.title} delay={index * 0.1}>
                <div className="group relative h-full bg-secondary/50 rounded-2xl p-8 border border-border/30 hover:bg-white hover:border-gold/30 transition-all duration-300 hover:shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                    <Icon className="w-6 h-6 text-gold-dark" />
                  </div>
                  <h3 className="text-lg font-bold text-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}